import { BASE_COPY } from '../../motionblock/uninstall/copy/base.js';
import { catalog } from '../../motionblock/uninstall/translations.js';

export const loadFeedbackLocale = catalog.load;

const SHARED_FORM_COPY = {
  en: {
    reasonExpectations: 'It did not work as I expected',
    privacy: 'If you send feedback, it includes the extension name, browser, extension version, and browser language.',
    unavailable: 'Open the feedback link from your browser after uninstalling the extension.'
  },
  de: {
    reasonExpectations: 'Die Erweiterung hat anders funktioniert als erwartet',
    privacy: 'Wenn Sie Feedback senden, werden der Name und die Version der Erweiterung sowie der Browser und seine Sprache übermittelt.',
    unavailable: 'Öffnen Sie nach der Deinstallation den Feedback-Link in Ihrem Browser.'
  },
  uk: {
    reasonExpectations: 'Розширення працювало не так, як я очікував(-ла)',
    privacy: 'Якщо ви надішлете відгук, до нього буде додано назву й версію розширення, а також назву й мову браузера.',
    unavailable: 'Відкрийте посилання для відгуку в браузері після видалення розширення.'
  },
  vi: {
    reasonExpectations: 'Tiện ích không hoạt động như tôi mong đợi',
    privacy: 'Khi gửi phản hồi, bạn sẽ gửi kèm tên và phiên bản tiện ích, tên trình duyệt và ngôn ngữ của trình duyệt.',
    unavailable: 'Hãy mở liên kết phản hồi trong trình duyệt sau khi gỡ cài đặt tiện ích.'
  }
};

export function getFeedbackCopy(locale, productName) {
  const copy = { ...BASE_COPY, ...catalog.copy[locale], ...(SHARED_FORM_COPY[locale] ?? SHARED_FORM_COPY.en) };
  return { ...copy, intro: copy.intro.replaceAll('MotionBlock', () => productName) };
}
