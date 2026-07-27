import { getClipStorageKey, CLIPS_PAGE_LIMIT } from './kick-api.js';

export class LoadCancelledError extends Error {
  constructor() {
    super('LOAD_CANCELLED');
    this.name = 'LoadCancelledError';
  }
}

function checkAbort(signal) {
  if (signal?.aborted) {
    throw new LoadCancelledError();
  }
}

/** API often returns page size (50/100), not the channel total. */
export function isReliableClipsTotal(total, loaded) {
  if (total == null || total <= 0) {
    return false;
  }

  if (!loaded || total > loaded + CLIPS_PAGE_LIMIT) {
    return total > CLIPS_PAGE_LIMIT + 10;
  }

  return false;
}

/**
 * Kick clips pagination uses opaque JSON cursors, e.g.
 * {"view":0,"id":"clip_01..."}. Numeric offsets are NOT valid — Kick
 * treats them like the start of the list and returns near-duplicate pages.
 */
export function buildKickClipsCursor(clip) {
  if (!clip?.id) {
    return null;
  }

  return JSON.stringify({
    view: Number(clip.view_count) || 0,
    id: String(clip.id)
  });
}

export function isKickClipsCursor(value) {
  if (value == null || value === '') {
    return false;
  }

  if (typeof value === 'number') {
    return value === 0;
  }

  const text = String(value).trim();
  if (text === '0') {
    return true;
  }

  if (!text.startsWith('{')) {
    return false;
  }

  try {
    const parsed = JSON.parse(text);
    return Boolean(parsed && typeof parsed === 'object' && parsed.id);
  } catch {
    return false;
  }
}

function normalizeCursorValue(value) {
  if (value == null || value === '') {
    return null;
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return null;
    }
  }

  const text = String(value);
  return text === '[object Object]' ? null : text;
}

function normalizeTotalCount(rawTotal, loaded) {
  if (rawTotal == null || rawTotal <= 0) {
    return null;
  }

  if (!isReliableClipsTotal(rawTotal, loaded)) {
    return null;
  }

  return rawTotal;
}

function getLastMapClip(clipMap) {
  let last = null;
  for (const clip of clipMap.values()) {
    last = clip;
  }
  return last;
}

function resolveApiNextCursor(page, requestCursor) {
  const apiNext = normalizeCursorValue(page.nextCursor ?? page.next_cursor ?? null);
  if (!apiNext) {
    return null;
  }

  const requestStr = String(requestCursor ?? 0);
  if (apiNext === requestStr) {
    return null;
  }

  return apiNext;
}

function resolveSynthesizedCursor(page, requestCursor) {
  if (!page.clips?.length) {
    return null;
  }

  const synthesized = buildKickClipsCursor(page.clips[page.clips.length - 1]);
  if (!synthesized || synthesized === String(requestCursor ?? 0)) {
    return null;
  }

  return synthesized;
}

async function loadClipsPass({
  channelSlug,
  fetchPage,
  onProgress,
  signal,
  clipMap,
  pageOptions = {},
  knownTotalCount = null,
  emitPartial = true,
  startCursor = 0
}) {
  let cursor = startCursor;
  if (!isKickClipsCursor(cursor)) {
    cursor = buildKickClipsCursor(getLastMapClip(clipMap)) || 0;
  }
  let shownPartial = clipMap.size > 0;
  let stagnantPages = 0;
  let emptyPages = 0;
  let prefetchPromise = null;
  let pendingNextCursor = null;
  let lastResumeCursor = buildKickClipsCursor(getLastMapClip(clipMap));
  let localKnownTotal = knownTotalCount;
  let gainedThisPass = 0;

  const readPage = async (pageCursor) => {
    if (prefetchPromise) {
      const pending = prefetchPromise;
      prefetchPromise = null;
      if (String(pageCursor) === String(pending.cursor)) {
        return pending.promise;
      }
    }

    return fetchPage(channelSlug, pageCursor, pageOptions);
  };

  const schedulePrefetch = (nextCursor) => {
    if (nextCursor == null || signal?.aborted) {
      prefetchPromise = null;
      return;
    }

    prefetchPromise = {
      cursor: nextCursor,
      promise: fetchPage(channelSlug, nextCursor, pageOptions)
    };
  };

  while (true) {
    checkAbort(signal);

    const page = await readPage(cursor);
    checkAbort(signal);
    const sizeBefore = clipMap.size;

    for (const clip of page.clips || []) {
      clipMap.set(getClipStorageKey(clip), clip);
    }

    const loaded = clipMap.size;
    const gained = loaded - sizeBefore;
    gainedThisPass += gained;
    const pageTotal = normalizeTotalCount(page.totalCount, loaded);

    if (pageTotal != null && (localKnownTotal == null || pageTotal > localKnownTotal)) {
      localKnownTotal = pageTotal;
    }

    if (!page.clips?.length) {
      emptyPages += 1;
    } else {
      emptyPages = 0;
    }

    if (gained === 0) {
      stagnantPages += 1;
    } else {
      stagnantPages = 0;
    }

    // Extra passes that add nothing on the first pages can stop early.
    // Require a few pages so a single overlapping page doesn't abort the feed.
    if (!emitPartial && stagnantPages >= 3 && gainedThisPass === 0) {
      break;
    }

    const apiNext = resolveApiNextCursor(page, cursor);
    const synthesized = resolveSynthesizedCursor(page, cursor);
    const nextCursor = apiNext || synthesized;

    let hasMore = false;
    if (emptyPages >= 2) {
      hasMore = false;
    } else if (apiNext) {
      // Kick can return near-duplicate windows near the end of large feeds;
      // allow a longer plateau before giving up.
      hasMore = stagnantPages < 25;
    } else if (synthesized) {
      hasMore = page.clips?.length > 0 && stagnantPages < 2;
    }

    if (nextCursor) {
      lastResumeCursor = nextCursor;
    } else {
      lastResumeCursor = buildKickClipsCursor(getLastMapClip(clipMap)) || lastResumeCursor;
    }

    if (!hasMore) {
      prefetchPromise = null;
      pendingNextCursor = lastResumeCursor;
    } else {
      pendingNextCursor = nextCursor;
      schedulePrefetch(nextCursor);
    }

    const progressMeta = {
      loaded,
      hasMore,
      totalCount: localKnownTotal,
      pageSize: page.pageSize || page.clips?.length || 0,
      nextCursor: pendingNextCursor,
      message: ''
    };

    if (emitPartial && !shownPartial && loaded) {
      shownPartial = true;
      onProgress({
        phase: 'partial',
        ...progressMeta,
        clips: Array.from(clipMap.values())
      });
    } else if (hasMore || (emitPartial && !shownPartial)) {
      onProgress({ phase: 'full', ...progressMeta, newClips: page.clips || [] });
    } else if (gained > 0) {
      onProgress({ phase: 'full', ...progressMeta, newClips: page.clips || [] });
    }

    if (!hasMore) {
      break;
    }

    cursor = nextCursor;
  }

  return {
    knownTotalCount: localKnownTotal,
    lastResumeCursor,
    pendingNextCursor,
    gainedThisPass
  };
}

/**
 * Kick's default date feed hard-caps huge channels (xqc ≈ 334). sort=view&time=all
 * paginates much deeper. Smaller channels work with either feed; we lead with
 * view+all, then merge alternate windows for gaps.
 */
const PRIMARY_PAGE_OPTIONS = { sort: 'view', time: 'all' };

const EXTRA_PASSES = [
  // Default/date feed — fills newest clips that view-rank may surface late.
  {},
  { sort: 'date' },
  { sort: 'view', time: 'month' },
  { sort: 'view', time: 'year' },
  { sort: 'view', time: 'week' }
];

export async function loadAllClips(channelSlug, fetchPage, onProgress, signal, options = {}) {
  const clipMap = new Map();

  if (options.initialClips?.length) {
    for (const clip of options.initialClips) {
      clipMap.set(getClipStorageKey(clip), clip);
    }
  }

  let knownTotalCount = options.knownTotalCount ?? null;
  if (knownTotalCount != null && clipMap.size >= knownTotalCount) {
    knownTotalCount = null;
  }

  onProgress({
    phase: 'quick',
    loaded: clipMap.size,
    hasMore: true,
    totalCount: knownTotalCount,
    message: ''
  });

  let lastResumeCursor = buildKickClipsCursor(getLastMapClip(clipMap));
  let pendingNextCursor = lastResumeCursor;

  try {
    const primaryOptions = {
      ...PRIMARY_PAGE_OPTIONS,
      ...(options.pageOptions || {})
    };

    const primary = await loadClipsPass({
      channelSlug,
      fetchPage,
      onProgress,
      signal,
      clipMap,
      pageOptions: primaryOptions,
      knownTotalCount,
      emitPartial: true,
      startCursor: options.startCursor ?? 0
    });

    knownTotalCount = primary.knownTotalCount;
    lastResumeCursor = primary.lastResumeCursor || lastResumeCursor;
    pendingNextCursor = primary.pendingNextCursor || pendingNextCursor;

    // Resume path: only continue the interrupted feed, don't run extra passes.
    const isResume = options.startCursor != null
      && options.startCursor !== 0
      && options.startCursor !== '0';

    if (!isResume) {
      for (const pageOptions of EXTRA_PASSES) {
        checkAbort(signal);

        const before = clipMap.size;
        const pass = await loadClipsPass({
          channelSlug,
          fetchPage,
          onProgress,
          signal,
          clipMap,
          pageOptions,
          knownTotalCount,
          emitPartial: false
        });

        knownTotalCount = pass.knownTotalCount ?? knownTotalCount;
        if (pass.lastResumeCursor) {
          lastResumeCursor = pass.lastResumeCursor;
        }

        if (clipMap.size > before) {
          onProgress({
            phase: 'full',
            loaded: clipMap.size,
            hasMore: true,
            totalCount: knownTotalCount,
            pageSize: 0,
            nextCursor: lastResumeCursor,
            message: '',
            newClips: []
          });
        }
      }
    }
  } catch (error) {
    if (error instanceof LoadCancelledError) {
      const clips = Array.from(clipMap.values());
      const resumeCursor = pendingNextCursor || lastResumeCursor || buildKickClipsCursor(getLastMapClip(clipMap));
      const canResume = Boolean(resumeCursor) && isKickClipsCursor(resumeCursor);
      onProgress({
        phase: 'cancelled',
        loaded: clips.length,
        clips,
        hasMore: canResume,
        nextCursor: canResume ? resumeCursor : null,
        totalCount: knownTotalCount ?? clips.length,
        message: ''
      });
      return clips;
    }
    throw error;
  }

  const clips = Array.from(clipMap.values());

  onProgress({
    phase: 'done',
    loaded: clips.length,
    clips,
    hasMore: false,
    nextCursor: lastResumeCursor,
    totalCount: knownTotalCount ?? clips.length,
    message: ''
  });

  return clips;
}
