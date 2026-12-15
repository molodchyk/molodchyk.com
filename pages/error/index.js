import { createLanguageController } from '../../scripts/app/language.js';
import { applyThemeMode, getSavedThemeMode } from '../../scripts/app/theme.js';

const translations = {
  en: {
    languages: 'Language', heading: 'Page not found',
    intro: 'The link may be out of date. Try one of these pages or let me know which link you followed.',
    home: 'Home', guides: 'Extension guides', contact: 'Contact me'
  },
  de: {
    languages: 'Sprache', heading: 'Seite nicht gefunden',
    intro: 'Der Link ist vielleicht veraltet. Schau auf einer dieser Seiten nach oder schreib mir, welchem Link du gefolgt bist.',
    home: 'Startseite', guides: 'Anleitungen für Erweiterungen', contact: 'Kontakt'
  },
  uk: {
    languages: 'Мова', heading: 'Сторінку не знайдено',
    intro: 'Можливо, посилання застаріло. Спробуйте відкрити одну з цих сторінок або напишіть мені, за яким посиланням ви перейшли.',
    home: 'Головна', guides: 'Інструкції до розширень', contact: 'Написати мені'
  },
  vi: {
    languages: 'Ngôn ngữ', heading: 'Không tìm thấy trang',
    intro: 'Có thể liên kết đã cũ. Hãy thử mở một trong các trang dưới đây hoặc cho tôi biết bạn đã nhấp vào liên kết nào.',
    home: 'Trang chủ', guides: 'Hướng dẫn dùng tiện ích', contact: 'Liên hệ với tôi'
  }
};
for (const copy of Object.values(translations)) copy.pageTitle = copy.heading + ' · Oleksandr Molodchyk';

applyThemeMode(getSavedThemeMode());
const language = createLanguageController(translations);
const requested = new URLSearchParams(location.search).get('lang');
const pathLanguage = location.pathname.match(/^\/(?:extensions|mail-archive)\/(de|uk|vi)\//)?.[1];
const selected = language.applyLanguage(language.normalizeLanguage(requested) || pathLanguage || language.getInitialLanguage());
document.querySelector('[hreflang="' + selected + '"]').setAttribute('aria-current', 'page');
for (const link of document.querySelectorAll('[data-home]')) link.search = '?lang=' + selected;
if (selected !== 'en') document.querySelector('[data-i18n="guides"]').href = '/extensions/' + selected + '/';
