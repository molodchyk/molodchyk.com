export function setPressedState(selector, activeValue, getValue) {
  document.querySelectorAll(selector).forEach(element => {
    element.setAttribute('aria-pressed', String(getValue(element) === activeValue));
  });
}

export function setLocalizedContent(translations, fallbackTranslations) {
  const targets = [
    ['data-i18n', null],
    ['data-i18n-label', 'aria-label'],
    ['data-i18n-title', 'title'],
    ['data-i18n-content', 'content']
  ];

  for (const [marker, attribute] of targets) {
    document.querySelectorAll('[' + marker + ']').forEach(element => {
      const key = element.getAttribute(marker);
      const value = translations[key] || fallbackTranslations[key];
      if (value && attribute) {
        element.setAttribute(attribute, value);
      } else if (value) {
        element.textContent = value;
      }
    });
  }
}
