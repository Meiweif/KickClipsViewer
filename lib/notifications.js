import { ANALYTICS_BASE } from './analytics.js';
import { getLanguage } from './i18n.js';

const ENABLED_KEY = 'notificationsEnabled';
const DISMISSED_KEY = 'dismissedNotificationIds';
const BASELINE_KEY = 'notificationsBaselineId';
const AUTO_HIDE_MS = 3 * 60 * 1000;
const POLL_MS = 45 * 1000;
/** Ignore server notices older than this, even if still "active". */
const MAX_NOTIFICATION_AGE_MS = 7 * 24 * 60 * 60 * 1000;

let pollTimer = null;
let hideTimer = null;
let toastEl = null;
let currentNotificationId = null;
let checkInFlight = null;
const shownThisSession = new Set();

export async function isNotificationsEnabled() {
  const data = await chrome.storage.local.get([ENABLED_KEY]);
  return data[ENABLED_KEY] === true;
}

export async function setNotificationsEnabled(enabled) {
  await chrome.storage.local.set({ [ENABLED_KEY]: enabled === true });

  // Opting in should never dump the existing server backlog (e.g. old Test notices).
  if (enabled === true) {
    try {
      const notifications = await fetchNotifications();
      const maxId = notifications.reduce((max, item) => {
        const id = Number(item?.id) || 0;
        return id > max ? id : max;
      }, 0);
      await chrome.storage.local.set({ [BASELINE_KEY]: maxId });
    } catch {
      // Keep previous baseline if the server is unreachable.
    }
  }
}

async function getDismissedIds() {
  const data = await chrome.storage.local.get([DISMISSED_KEY]);
  const list = data[DISMISSED_KEY];
  return Array.isArray(list) ? list.map(Number).filter(Boolean) : [];
}

async function dismissNotification(id) {
  if (!id) {
    return;
  }

  const numericId = Number(id);
  if (!numericId) {
    return;
  }

  const dismissed = await getDismissedIds();
  if (!dismissed.includes(numericId)) {
    dismissed.push(numericId);
    await chrome.storage.local.set({ [DISMISSED_KEY]: dismissed.slice(-100) });
  }
}

/**
 * On first poll after install/opt-in, snapshot the newest server id so old
 * test/admin notices (already on the server) never appear for this install.
 */
async function getOrCreateBaseline(notifications) {
  const data = await chrome.storage.local.get([BASELINE_KEY]);
  if (typeof data[BASELINE_KEY] === 'number' && Number.isFinite(data[BASELINE_KEY])) {
    return data[BASELINE_KEY];
  }

  const maxId = notifications.reduce((max, item) => {
    const id = Number(item?.id) || 0;
    return id > max ? id : max;
  }, 0);

  await chrome.storage.local.set({ [BASELINE_KEY]: maxId });
  return maxId;
}

function ensureToast() {
  if (toastEl) {
    return toastEl;
  }

  toastEl = document.createElement('div');
  toastEl.id = 'kickclips-notification-toast';
  toastEl.className = 'kickclips-notification-toast hidden';
  toastEl.innerHTML = `
    <div class="kickclips-notification-body">
      <p class="kickclips-notification-text"></p>
      <button type="button" class="kickclips-notification-close" aria-label="Close">×</button>
    </div>
  `;
  document.body.appendChild(toastEl);

  toastEl.querySelector('.kickclips-notification-close').addEventListener('click', () => {
    hideToast(true);
  });

  return toastEl;
}

function hideToast(markDismissed = false) {
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }

  if (toastEl) {
    toastEl.classList.add('hidden');
  }

  if (markDismissed && currentNotificationId) {
    dismissNotification(currentNotificationId).catch(() => {});
  }

  currentNotificationId = null;
}

function showToast(notification) {
  const toast = ensureToast();
  const lang = getLanguage();
  const text = lang === 'ru'
    ? (notification.ru || notification.en || notification.tr || '')
    : lang === 'tr'
      ? (notification.tr || notification.en || notification.ru || '')
      : (notification.en || notification.ru || notification.tr || '');

  if (!text) {
    return;
  }

  const id = Number(notification.id);
  shownThisSession.add(id);
  // Persist immediately so refresh / second open cannot show the same notice again.
  dismissNotification(id).catch(() => {});

  currentNotificationId = id;
  toast.querySelector('.kickclips-notification-text').textContent = text;
  toast.classList.remove('hidden');

  if (hideTimer) {
    clearTimeout(hideTimer);
  }

  hideTimer = setTimeout(() => {
    hideToast(false);
  }, AUTO_HIDE_MS);
}

async function fetchNotifications() {
  const response = await fetch(`${ANALYTICS_BASE}/api/notifications?since=0`, {
    method: 'GET',
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`notifications HTTP ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data?.notifications) ? data.notifications : [];
}

function isFreshEnough(notification) {
  const createdAt = Number(notification?.t) || 0;
  if (!createdAt) {
    return false;
  }

  const ageMs = Date.now() - createdAt;
  // Reject far-future timestamps (bad server clock) and stale notices.
  if (ageMs < -60 * 60 * 1000) {
    return false;
  }

  return ageMs <= MAX_NOTIFICATION_AGE_MS;
}

export async function checkAndShowNotifications() {
  if (checkInFlight) {
    return checkInFlight;
  }

  checkInFlight = (async () => {
    try {
      if (!(await isNotificationsEnabled())) {
        return;
      }

      const [notifications, dismissed] = await Promise.all([
        fetchNotifications(),
        getDismissedIds()
      ]);

      const baseline = await getOrCreateBaseline(notifications);
      const pending = notifications.filter((item) => {
        const id = Number(item?.id) || 0;
        if (!id || id <= baseline) {
          return false;
        }
        if (dismissed.includes(id) || shownThisSession.has(id)) {
          return false;
        }
        return isFreshEnough(item);
      });

      if (!pending.length) {
        return;
      }

      const newest = pending[pending.length - 1];
      if (currentNotificationId === Number(newest.id) && toastEl && !toastEl.classList.contains('hidden')) {
        return;
      }

      showToast(newest);
    } catch {
      // Ignore network errors — extension should keep working
    }
  })().finally(() => {
    checkInFlight = null;
  });

  return checkInFlight;
}

export function startNotificationPolling() {
  stopNotificationPolling();
  checkAndShowNotifications().catch(() => {});
  pollTimer = setInterval(() => {
    checkAndShowNotifications().catch(() => {});
  }, POLL_MS);
}

export function stopNotificationPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}
