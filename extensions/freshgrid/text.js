// The site has four permanent language routes. The sample also speaks Spanish,
// French and Brazilian Portuguese, matching the packaged extension.
export const languages = {
  en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français',
  'pt-BR': 'Português (Brasil)', uk: 'Українська', vi: 'Tiếng Việt'
};
export const routes = {
  en: '/extensions/freshgrid/', de: '/extensions/de/freshgrid/',
  uk: '/extensions/uk/freshgrid/', vi: '/extensions/vi/freshgrid/',
  es: '/extensions/freshgrid/?lang=es', fr: '/extensions/freshgrid/?lang=fr',
  'pt-BR': '/extensions/freshgrid/?lang=pt-BR'
};
export const product = 'https://github.com/molodchyk/FreshGrid/releases/latest';
export const expand = {
  en: ['More filters', 'Fewer filters'], de: ['Mehr Filter', 'Weniger Filter'],
  es: ['Más filtros', 'Menos filtros'], fr: ['Plus de filtres', 'Moins de filtres'],
  'pt-BR': ['Mais filtros', 'Menos filtros'], uk: ['Більше фільтрів', 'Менше фільтрів'],
  vi: ['Thêm bộ lọc', 'Thu gọn']
};
export const copy = {
  en: {
    link: 'Try the Pinterest feed filters', language: 'Language', get: 'Get FreshGrid',
    title: 'Try FreshGrid, a free ad blocker for Pinterest',
    description: 'Hide sponsored Pins, skip repeated pictures and see why a Pin disappeared. Try the filters on a sample feed without installing anything.',
    guide: 'Start with Repeat Pins. Three more pictures disappear. Choose Show to see why.',
    local: 'This sample uses fictional Pins. Your choices stay in this browser and never change Pinterest.',
    tools: 'All extensions', sample: 'Sample Pinterest feed', board: 'See the feed', filters: 'Back to filters'
  },
  de: {
    link: 'Filter für den Pinterest-Feed ausprobieren', language: 'Sprache', get: 'FreshGrid holen',
    title: 'FreshGrid testen, den kostenlosen Werbeblocker für Pinterest',
    description: 'Gesponserte Pins und doppelte Bilder ausblenden und sehen, warum ein Pin fehlt. Teste die Filter ohne Installation in einem Beispiel-Feed.',
    guide: 'Aktiviere „Doppelte Pins“. Drei weitere Bilder verschwinden. Unter „Anzeigen“ siehst du, warum.',
    local: 'Die Pins sind erfunden. Deine Auswahl bleibt in diesem Browser und ändert nichts auf Pinterest.',
    tools: 'Alle Erweiterungen', sample: 'Pinterest-Beispiel-Feed', board: 'Zum Feed', filters: 'Zu den Filtern'
  },
  es: {
    link: 'Probar los filtros para Pinterest', language: 'Idioma', get: 'Obtener FreshGrid',
    title: 'Prueba FreshGrid, un bloqueador de anuncios gratuito para Pinterest',
    description: 'Oculta Pines patrocinados e imágenes repetidas y descubre por qué desapareció un Pin. Prueba los filtros sin instalar nada.',
    guide: 'Activa «Pines repetidos». Desaparecerán tres imágenes más. Pulsa «Mostrar» para ver por qué.',
    local: 'Estos Pines son ficticios. Tus preferencias se quedan en este navegador y no afectan a Pinterest.',
    tools: 'Todas las extensiones', sample: 'Feed de ejemplo de Pinterest', board: 'Ver el feed', filters: 'Volver a los filtros'
  },
  fr: {
    link: 'Essayer les filtres pour Pinterest', language: 'Langue', get: 'Obtenir FreshGrid',
    title: 'Essayez FreshGrid, un bloqueur de publicités gratuit pour Pinterest',
    description: 'Masquez les épingles sponsorisées et les images en double. Découvrez pourquoi une épingle a disparu en essayant les filtres sans rien installer.',
    guide: 'Activez « Doublons ». Trois autres images disparaissent. Choisissez « Afficher » pour voir pourquoi.',
    local: 'Ces épingles sont fictives. Vos choix restent dans ce navigateur et ne modifient rien sur Pinterest.',
    tools: 'Toutes les extensions', sample: 'Exemple de fil Pinterest', board: 'Voir le fil', filters: 'Retour aux filtres'
  },
  'pt-BR': {
    link: 'Testar os filtros para o Pinterest', language: 'Idioma', get: 'Baixar FreshGrid',
    title: 'Teste o FreshGrid, um bloqueador de anúncios gratuito para o Pinterest',
    description: 'Oculte Pins patrocinados e imagens repetidas e descubra por que um Pin desapareceu. Experimente os filtros sem instalar nada.',
    guide: 'Ative “Pins repetidos”. Mais três imagens vão desaparecer. Escolha “Mostrar” para ver o motivo.',
    local: 'Os Pins são fictícios. Suas escolhas ficam neste navegador e não alteram o Pinterest.',
    tools: 'Todas as extensões', sample: 'Exemplo de feed do Pinterest', board: 'Ver o feed', filters: 'Voltar aos filtros'
  },
  uk: {
    link: 'Спробувати фільтри для Pinterest', language: 'Мова', get: 'Завантажити',
    title: 'Спробуйте FreshGrid, безкоштовний блокувальник реклами для Pinterest',
    description: 'Приховуйте рекламні піни й повтори зображень та дізнавайтеся, чому зник пін. Перевірте фільтри на прикладі стрічки без встановлення.',
    guide: 'Увімкніть «Повторні піни». Зникнуть іще три зображення. Натисніть «Показати», щоб дізнатися чому.',
    local: 'Ці піни вигадані. Ваші налаштування залишаються в цьому браузері й не впливають на Pinterest.',
    tools: 'Усі розширення', sample: 'Приклад стрічки Pinterest', board: 'До стрічки', filters: 'До фільтрів'
  },
  vi: {
    link: 'Thử bộ lọc bảng tin Pinterest', language: 'Ngôn ngữ', get: 'Tải FreshGrid',
    title: 'Dùng thử FreshGrid, tiện ích chặn quảng cáo miễn phí trên Pinterest',
    description: 'Ẩn Ghim quảng cáo và ảnh trùng lặp, rồi xem lý do từng Ghim bị ẩn. Thử bộ lọc trên bảng tin mẫu mà không cần cài đặt.',
    guide: 'Bật “Ghim trùng lặp” để ẩn thêm ba ảnh. Chọn “Hiện” để xem lý do.',
    local: 'Các Ghim này chỉ là ví dụ. Lựa chọn của bạn được lưu trong trình duyệt này và không ảnh hưởng đến Pinterest.',
    tools: 'Tất cả tiện ích', sample: 'Bảng tin Pinterest mẫu', board: 'Xem bảng tin', filters: 'Về bộ lọc'
  }
};
