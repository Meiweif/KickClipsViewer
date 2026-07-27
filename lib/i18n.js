const LOCALE_MAP = {
  en: 'en-US',
  ru: 'ru-RU',
  tr: 'tr-TR'
};

const STORAGE_KEY = 'language';
const SUPPORTED_LANGS = ['en', 'ru', 'tr'];

const STRINGS_EN = {
  popupTitle: 'Kick Clips Viewer',
  popupSubtitle: 'Browse all clips from a Kick channel',
  channelLabel: 'Channel name',
  channelPlaceholder: 'e.g. Meiweif',
  openClips: 'Open clips',
  channelRequired: 'Enter a channel name',
  channelNotFound: 'Channel "{channel}" was not found on Kick',
  channelValidating: 'Checking channel...',
  popupHint: 'Opens an extension page with the full clip list, search, sorting, and player.',
  pageClips: 'Channel clips',
  pageClipsNamed: 'Clips: {channel}',
  pageTitleNamed: 'Clips {channel} — Kick Clips Viewer',
  changeChannel: 'Change channel',
  refresh: 'Refresh',
  settings: 'Settings',
  language: 'Language',
  loadingClips: 'Loading clips...',
  loadingClipsChannel: 'Loading clips for {channel}...',
  loadingClipsHint: 'First clips will appear in a few seconds',
  loadingRest: 'Loading remaining clips...',
  cancel: 'Cancel',
  back: 'Back',
  forward: 'Next',
  pageInfo: 'Page {page} of {total} ({count} {clips})',
  pageInfoProgress: 'Page {page} of {total} ({loaded} of {expected} {clips})',
  pageSizeLabel: 'Per page',
  pageSizeAria: 'Clips per page',
  channelTotalProgress: '@{login} · loaded {loaded} of {expected} {clips}',
  loadingRestProgress: 'Loaded {loaded} of {expected} clips...',
  searchPlaceholder: 'Search clips...',
  sortOldest: 'Oldest first',
  sortNewest: 'Newest first',
  sortPopular: 'Most popular',
  sortUnpopular: 'Least views',
  colNum: '#',
  colCreator: 'Username',
  colClip: 'Clip',
  colDate: 'Created',
  colViews: 'Views',
  colDuration: 'Duration',
  creatorFilterLabel: 'Filter by username',
  creatorFilterPlaceholder: 'e.g. Meiweif',
  creatorFilterApply: 'Apply',
  creatorFilterClear: 'Clear',
  creatorFilterAria: 'Filter by username',
  emptyClips: 'No clips found',
  openKick: 'Open Kick.com',
  changeChannelTitle: 'Change channel',
  channelModalPlaceholder: 'e.g. Meiweif',
  open: 'Open',
  confirmTitle: 'Confirm',
  confirmStop: 'Stop',
  clipUntitled: 'Untitled',
  quality: 'Quality',
  download: 'Download',
  downloading: 'Downloading...',
  loadingClip: 'Loading clip...',
  openOnKick: 'Open on Kick',
  watchClip: 'Watch clip',
  close: 'Close',
  trackingSince: 'Tracking since {date}',
  clipCount: 'Clips created:',
  topClip: 'Most popular clip',
  lastClip: 'Latest clip',
  viewsOnClip: '{count} views · {date}',
  channelTotal: '@{login} · {count} {clips} total',
  cancelLoadConfirm: 'Stop loading the remaining clips?',
  resumeLoadClips: 'Resume loading clips from platform',
  loadPaused: 'Loading paused · {loaded} clips loaded',
  leavePageConfirm: 'Leave site? Changes you made may not be saved.',
  noChannelInUrl: 'Add channel to the URL: ?channel=channel_name',
  loadError: 'Something went wrong while loading',
  loadCancelled: 'Loading cancelled',
  hlsUnsupported: 'HLS is not supported in this browser',
  playError: 'Could not play clip',
  loadClipError: 'Could not load clip',
  clipWord1: 'clip',
  clipWord2: 'clips',
  clipWord5: 'clips',
  minSec: '{mins} min {secs} sec',
  secOnly: '{secs} sec',
  dragPopover: 'Drag to move',
  onboardingWelcome: 'Welcome to Kick Clips Viewer',
  onboardingSubtitle: 'Thanks for installing. Let\'s set up a couple of things.',
  onboardingSave: 'Save and continue',
  onboardingContinue: 'Continue',
  onboardingChannelStep: 'Enter a Kick channel to browse all clips',
  analyticsLabel: 'Share anonymous analytics',
  analyticsHint: 'Helps us understand which features are used and what to improve next.',
  analyticsLearnMore: 'Learn what we collect',
  analyticsEnabled: 'Anonymous analytics enabled',
  analyticsDisabled: 'Anonymous analytics disabled',
  notificationsLabel: 'Update and product notifications',
  notificationsHint: 'Short notices about updates and important changes. You can turn this off anytime.',
  onboardingNotificationsLabel: 'Notifications about updates and more',
  privacyPolicy: 'Privacy Policy',
  transparencyReport: 'Transparency report',
  langEnglish: 'English',
  langRussian: 'Russian',
  langTurkish: 'Turkish',
  onboardingAnalyticsNote: 'This is a small indie project. Anonymous usage counters are the main feedback we have for fixing bugs and prioritizing features.',
  analyticsAnonymous: 'Anonymous',
  analyticsCountersOnly: 'Counters only',
  analyticsByConsent: 'Opt-in',
  analyticsCanDisable: 'Disable anytime',
  githubAria: 'Open GitHub repository',
  emailAria: 'Copy email address',
  emailCopied: 'Email copied'
};

const STRINGS_RU = {
  popupTitle: 'Kick Clips Viewer',
  popupSubtitle: 'Просматривайте все клипы канала Kick',
  channelLabel: 'Имя канала',
  channelPlaceholder: 'например, Meiweif',
  openClips: 'Открыть клипы',
  channelRequired: 'Введите имя канала',
  channelNotFound: 'Канал «{channel}» не найден на Kick',
  channelValidating: 'Проверка канала...',
  popupHint: 'Открывает страницу расширения со списком клипов, поиском, сортировкой и плеером.',
  pageClips: 'Клипы канала',
  pageClipsNamed: 'Клипы: {channel}',
  pageTitleNamed: 'Клипы {channel} — Kick Clips Viewer',
  changeChannel: 'Сменить канал',
  refresh: 'Обновить',
  settings: 'Настройки',
  language: 'Язык',
  loadingClips: 'Загрузка клипов...',
  loadingClipsChannel: 'Загрузка клипов канала {channel}...',
  loadingClipsHint: 'Первые клипы появятся через несколько секунд',
  loadingRest: 'Загрузка остальных клипов...',
  cancel: 'Отмена',
  back: 'Назад',
  forward: 'Далее',
  pageInfo: 'Страница {page} из {total} ({count} {clips})',
  pageInfoProgress: 'Страница {page} из {total} ({loaded} из {expected} {clips})',
  pageSizeLabel: 'На странице',
  pageSizeAria: 'Клипов на странице',
  channelTotalProgress: '@{login} · загружено {loaded} из {expected} {clips}',
  loadingRestProgress: 'Загружено {loaded} из {expected} клипов...',
  searchPlaceholder: 'Поиск клипов...',
  sortOldest: 'Сначала старые',
  sortNewest: 'Сначала новые',
  sortPopular: 'Самые популярные',
  sortUnpopular: 'Меньше всего просмотров',
  colNum: '#',
  colCreator: 'Имя пользователя',
  colClip: 'Клип',
  colDate: 'Создан',
  colViews: 'Просмотры',
  colDuration: 'Длительность',
  creatorFilterLabel: 'Фильтр по нику',
  creatorFilterPlaceholder: 'например, Meiweif',
  creatorFilterApply: 'Применить',
  creatorFilterClear: 'Сбросить',
  creatorFilterAria: 'Фильтр по имени пользователя',
  emptyClips: 'Клипы не найдены',
  openKick: 'Открыть Kick.com',
  changeChannelTitle: 'Сменить канал',
  channelModalPlaceholder: 'например, Meiweif',
  open: 'Открыть',
  confirmTitle: 'Подтверждение',
  confirmStop: 'Остановить',
  clipUntitled: 'Без названия',
  quality: 'Качество',
  download: 'Скачать',
  downloading: 'Скачивание...',
  loadingClip: 'Загрузка клипа...',
  openOnKick: 'Открыть на Kick',
  watchClip: 'Смотреть клип',
  close: 'Закрыть',
  trackingSince: 'Отслеживается с {date}',
  clipCount: 'Клипов создано:',
  topClip: 'Самый популярный клип',
  lastClip: 'Последний клип',
  viewsOnClip: '{count} просмотров · {date}',
  channelTotal: '@{login} · всего {count} {clips}',
  cancelLoadConfirm: 'Остановить загрузку остальных клипов?',
  resumeLoadClips: 'Продолжить загрузку клипов с платформы',
  loadPaused: 'Загрузка приостановлена · загружено {loaded} клипов',
  leavePageConfirm: 'Покинуть страницу? Изменения могут не сохраниться.',
  noChannelInUrl: 'Добавьте канал в URL: ?channel=имя_канала',
  loadError: 'Что-то пошло не так при загрузке',
  loadCancelled: 'Загрузка отменена',
  hlsUnsupported: 'HLS не поддерживается в этом браузере',
  playError: 'Не удалось воспроизвести клип',
  loadClipError: 'Не удалось загрузить клип',
  clipWord1: 'клип',
  clipWord2: 'клипа',
  clipWord5: 'клипов',
  minSec: '{mins} мин {secs} сек',
  secOnly: '{secs} сек',
  dragPopover: 'Перетащите, чтобы переместить',
  onboardingWelcome: 'Добро пожаловать в Kick Clips Viewer',
  onboardingSubtitle: 'Спасибо за установку. Давайте настроим несколько параметров.',
  onboardingSave: 'Сохранить и продолжить',
  onboardingContinue: 'Продолжить',
  onboardingChannelStep: 'Введите канал Kick для просмотра всех клипов',
  analyticsLabel: 'Делиться анонимной аналитикой',
  analyticsHint: 'Помогает понять, какие функции используют, и что улучшать дальше.',
  analyticsLearnMore: 'Узнать, что именно мы собираем',
  analyticsEnabled: 'Анонимная аналитика включена',
  analyticsDisabled: 'Анонимная аналитика выключена',
  notificationsLabel: 'Уведомления об обновлениях',
  notificationsHint: 'Короткие сообщения об обновлениях и важных изменениях. Можно отключить в любой момент.',
  onboardingNotificationsLabel: 'Уведомления об обновлениях и не только',
  privacyPolicy: 'Политика конфиденциальности',
  transparencyReport: 'Отчёт о прозрачности',
  langEnglish: 'Английский',
  langRussian: 'Русский',
  langTurkish: 'Турецкий',
  onboardingAnalyticsNote: 'Это небольшой инди-проект. Анонимные счётчики использования — основная обратная связь для исправления ошибок и приоритизации функций.',
  analyticsAnonymous: 'Анонимно',
  analyticsCountersOnly: 'Только счётчики',
  analyticsByConsent: 'По согласию',
  analyticsCanDisable: 'Можно отключить в любой момент',
  githubAria: 'Открыть репозиторий на GitHub',
  emailAria: 'Скопировать email',
  emailCopied: 'Email скопирован'
};

const STRINGS_TR = {
  popupTitle: 'Kick Clips Viewer',
  popupSubtitle: 'Bir Kick kanalındaki tüm klipleri görüntüleyin',
  channelLabel: 'Kanal adı',
  channelPlaceholder: 'örn. Meiweif',
  openClips: 'Klipleri aç',
  channelRequired: 'Bir kanal adı girin',
  channelNotFound: '"{channel}" kanalı Kick\'te bulunamadı',
  channelValidating: 'Kanal kontrol ediliyor...',
  popupHint: 'Arama, sıralama ve oynatıcı içeren klip listesi sayfasını açar.',
  pageClips: 'Kanal klipleri',
  pageClipsNamed: 'Klipler: {channel}',
  pageTitleNamed: 'Klipler {channel} — Kick Clips Viewer',
  changeChannel: 'Kanalı değiştir',
  refresh: 'Yenile',
  settings: 'Ayarlar',
  language: 'Dil',
  loadingClips: 'Klipler yükleniyor...',
  loadingClipsChannel: '{channel} kanalının klipleri yükleniyor...',
  loadingClipsHint: 'İlk klipler birkaç saniye içinde görünecek',
  loadingRest: 'Kalan klipler yükleniyor...',
  cancel: 'İptal',
  back: 'Geri',
  forward: 'İleri',
  pageInfo: 'Sayfa {page} / {total} ({count} {clips})',
  pageInfoProgress: 'Sayfa {page} / {total} ({loaded} / {expected} {clips})',
  pageSizeLabel: 'Sayfa başına',
  pageSizeAria: 'Sayfa başına klip',
  channelTotalProgress: '@{login} · {loaded} / {expected} {clips} yüklendi',
  loadingRestProgress: '{loaded} / {expected} klip yüklendi...',
  searchPlaceholder: 'Klip ara...',
  sortOldest: 'Önce eskiler',
  sortNewest: 'Önce yeniler',
  sortPopular: 'En popüler',
  sortUnpopular: 'En az izlenen',
  colNum: '#',
  colCreator: 'Kullanıcı adı',
  colClip: 'Klip',
  colDate: 'Oluşturulma',
  colViews: 'İzlenme',
  colDuration: 'Süre',
  creatorFilterLabel: 'Kullanıcı adına göre filtrele',
  creatorFilterPlaceholder: 'örn. Meiweif',
  creatorFilterApply: 'Uygula',
  creatorFilterClear: 'Temizle',
  creatorFilterAria: 'Kullanıcı adına göre filtrele',
  emptyClips: 'Klip bulunamadı',
  openKick: 'Kick.com\'u aç',
  changeChannelTitle: 'Kanalı değiştir',
  channelModalPlaceholder: 'örn. Meiweif',
  open: 'Aç',
  confirmTitle: 'Onay',
  confirmStop: 'Durdur',
  clipUntitled: 'Başlıksız',
  quality: 'Kalite',
  download: 'İndir',
  downloading: 'İndiriliyor...',
  loadingClip: 'Klip yükleniyor...',
  openOnKick: 'Kick\'te aç',
  watchClip: 'Klipi izle',
  close: 'Kapat',
  trackingSince: '{date} tarihinden beri izleniyor',
  clipCount: 'Oluşturulan klipler:',
  topClip: 'En popüler klip',
  lastClip: 'Son klip',
  viewsOnClip: '{count} izlenme · {date}',
  channelTotal: '@{login} · toplam {count} {clips}',
  cancelLoadConfirm: 'Kalan kliplerin yüklenmesi durdurulsun mu?',
  resumeLoadClips: 'Platformdan klip yüklemeye devam et',
  loadPaused: 'Yükleme duraklatıldı · {loaded} klip yüklendi',
  leavePageConfirm: 'Sayfadan çıkılsın mı? Yaptığınız değişiklikler kaybolabilir.',
  noChannelInUrl: 'URL\'ye kanal ekleyin: ?channel=kanal_adi',
  loadError: 'Yükleme sırasında bir sorun oluştu',
  loadCancelled: 'Yükleme iptal edildi',
  hlsUnsupported: 'Bu tarayıcıda HLS desteklenmiyor',
  playError: 'Klip oynatılamadı',
  loadClipError: 'Klip yüklenemedi',
  clipWord1: 'klip',
  clipWord2: 'klip',
  clipWord5: 'klip',
  minSec: '{mins} dk {secs} sn',
  secOnly: '{secs} sn',
  dragPopover: 'Taşımak için sürükleyin',
  onboardingWelcome: 'Kick Clips Viewer\'a hoş geldiniz',
  onboardingSubtitle: 'Yüklediğiniz için teşekkürler. Birkaç ayarı yapalım.',
  onboardingSave: 'Kaydet ve devam et',
  onboardingContinue: 'Devam et',
  onboardingChannelStep: 'Tüm klipleri görmek için bir Kick kanalı girin',
  analyticsLabel: 'Anonim analitiği paylaş',
  analyticsHint: 'Hangi özelliklerin kullanıldığını anlamamıza ve iyileştirmemize yardımcı olur.',
  analyticsLearnMore: 'Neleri topladığımızı öğrenin',
  analyticsEnabled: 'Anonim analitik açık',
  analyticsDisabled: 'Anonim analitik kapalı',
  notificationsLabel: 'Güncelleme ve ürün bildirimleri',
  notificationsHint: 'Güncellemeler ve önemli değişiklikler hakkında kısa bildirimler. İstediğiniz zaman kapatabilirsiniz.',
  onboardingNotificationsLabel: 'Güncellemeler ve daha fazlası hakkında bildirimler',
  privacyPolicy: 'Gizlilik Politikası',
  transparencyReport: 'Şeffaflık raporu',
  langEnglish: 'İngilizce',
  langRussian: 'Rusça',
  langTurkish: 'Türkçe',
  onboardingAnalyticsNote: 'Bu küçük bir indie proje. Anonim kullanım sayaçları, hataları düzeltmek ve özellikleri önceliklendirmek için ana geri bildirimimiz.',
  analyticsAnonymous: 'Anonim',
  analyticsCountersOnly: 'Yalnızca sayaçlar',
  analyticsByConsent: 'İsteğe bağlı',
  analyticsCanDisable: 'İstediğiniz zaman kapatın',
  githubAria: 'GitHub deposunu aç',
  emailAria: 'E-posta adresini kopyala',
  emailCopied: 'E-posta kopyalandı'
};

const STRINGS_BY_LANG = {
  en: STRINGS_EN,
  ru: STRINGS_RU,
  tr: STRINGS_TR
};

let currentLang = 'en';

export function getLanguage() {
  return currentLang;
}

export function getLocale() {
  return LOCALE_MAP[currentLang] || LOCALE_MAP.en;
}

/** @deprecated Use getLocale() — kept for existing imports */
export let LOCALE = LOCALE_MAP.en;

export function normalizeLang(lang) {
  return SUPPORTED_LANGS.includes(lang) ? lang : 'en';
}

function applyLang(lang) {
  currentLang = normalizeLang(lang);
  LOCALE = LOCALE_MAP[currentLang];
  return currentLang;
}

export async function loadLanguage() {
  const data = await chrome.storage.local.get([STORAGE_KEY]);
  return applyLang(data[STORAGE_KEY]);
}

export async function setLanguage(lang) {
  const next = applyLang(lang);
  await chrome.storage.local.set({ [STORAGE_KEY]: next });
  return next;
}

export function t(key, vars = {}) {
  const strings = STRINGS_BY_LANG[currentLang] || STRINGS_EN;
  const template = strings[key] ?? STRINGS_EN[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => (vars[name] != null ? String(vars[name]) : ''));
}

export function pluralizeClips(count) {
  if (currentLang === 'ru') {
    const n = Math.abs(Number(count)) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) {
      return t('clipWord5');
    }
    if (n1 === 1) {
      return t('clipWord1');
    }
    if (n1 >= 2 && n1 <= 4) {
      return t('clipWord2');
    }
    return t('clipWord5');
  }

  if (currentLang === 'tr') {
    return t('clipWord5');
  }

  return Number(count) === 1 ? t('clipWord1') : t('clipWord5');
}
