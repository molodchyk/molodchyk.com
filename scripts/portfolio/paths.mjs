// Each page is rendered as complete HTML. Shared project names and literal German examples stay intact.
export const languages = { en: 'English', de: 'Deutsch', uk: 'Українська', vi: 'Tiếng Việt' };
export const paths = { software: '', documents: 'documents/', it: 'it/', hiring: 'hiring/' };
export const route = (page, lang) => '/' + (lang === 'en' ? '' : lang + '/') + paths[page];
export const directory = lang => '/extensions/' + (lang === 'en' ? '' : lang + '/');
export const archive = lang => lang === 'vi' ? '/mail-archive/vi/' : '/mail-archive/';
export const clock = 'https://clock.molodchyk.com/';

export function wording(lang) {
  function tr(...values) {
    if (values.length !== 4 || !values.every(s => typeof s === 'string' && s.trim())) throw Error('Missing translation');
    return values[Object.keys(languages).indexOf(lang)];
  }
  return {
    tabs: {
      software: tr('Software', 'Software', 'Програми', 'Phần mềm'),
      documents: tr('Document help', 'Dokumente', 'Документи', 'Giấy tờ'),
      it: tr('IT & websites', 'IT & Websites', 'ІТ та сайти', 'CNTT và web'),
      hiring: tr('Hiring', 'Für Arbeitgeber', 'Роботодавцям', 'Tuyển dụng')
    },
    fullClock: tr('Open focus timer', 'Fokus-Timer öffnen', 'Відкрити таймер', 'Mở bộ hẹn giờ'),
    home: tr('Start here next time', 'Beim nächsten Besuch hier starten', 'Наступного разу починати тут', 'Lần sau mở trang này trước'),
    homeError: tr('This browser could not save your choice.', 'Der Browser konnte die Auswahl nicht speichern.', 'Браузер не зміг зберегти вибір.', 'Trình duyệt không lưu được lựa chọn này.'),
    feedback: tr('Page feedback', 'Feedback zur Seite', 'Відгук про сторінку', 'Góp ý cho trang'),
    feedbackHelp: tr('Email me a suggestion or report a broken link. Leave out personal documents and passwords.', 'Schreib mir einen Vorschlag oder melde einen defekten Link. Lass persönliche Dokumente und Passwörter weg.', 'Запропонуйте зміну або повідомте про неробоче посилання. Не надсилайте особистих документів і паролів.', 'Gửi góp ý hoặc báo liên kết hỏng qua email. Đừng gửi giấy tờ cá nhân hay mật khẩu.'),
    allGuides: tr('All guides', 'Alle Anleitungen', 'Усі інструкції', 'Tất cả hướng dẫn'),
    documents: {
      art: 'letter',
      first: tr('Help with', 'Hilfe mit', 'Допомога з', 'Hỗ trợ'),
      second: tr('paperwork.', 'Formularen.', 'документами.', 'giấy tờ.'),
      intro: tr('I can help you read a German letter, understand a form or prepare a reply in German or Ukrainian.',
        'Ich helfe dir, einen Brief zu verstehen, ein Formular auszufüllen oder eine Antwort auf Deutsch oder Ukrainisch zu schreiben.',
        'Допоможу розібратися з листом німецькою, заповнити формуляр або підготувати відповідь німецькою чи українською.',
        'Tôi có thể giúp bạn hiểu thư tiếng Đức, điền biểu mẫu hoặc soạn thư trả lời bằng tiếng Đức hay tiếng Ukraina.'),
      cta: tr('See an example', 'Beispiel ansehen', 'Переглянути приклад', 'Xem ví dụ'),
      contact: tr('Ask about a document', 'Frage zum Dokument', 'Запитати про документ', 'Hỏi về giấy tờ'),
      example: tr('A letter, explained', 'Ein Brief, kurz erklärt', 'Що означає цей лист', 'Hiểu nội dung thư'),
      quote: '„Bitte reichen Sie den Nachweis bis zum 15. Mai nach.“',
      meaning: tr('Please send the missing document by 15 May.', 'Es fehlt noch ein Beleg. Schick ihn bis zum 15. Mai.', 'Будь ласка, надішліть документ, якого бракує, до 15 травня.', 'Vui lòng gửi bổ sung giấy tờ chứng minh chậm nhất vào ngày 15 tháng 5.'),
      context: tr('Check which document the sender wants and how to send it.', 'Prüfe, welcher Beleg gemeint ist und wie du ihn einreichen kannst.', 'Перевірте, який саме документ потрібен і як його надіслати.', 'Hãy kiểm tra xem bên gửi cần giấy tờ nào và yêu cầu gửi bằng cách nào.'),
      reveal: tr('How to ask for clarification', 'So kannst du nachfragen', 'Як уточнити німецькою', 'Cách hỏi lại bằng tiếng Đức'),
      reply: 'Könnten Sie mir bitte mitteilen, welchen Nachweis Sie benötigen und wie ich ihn einreichen kann?',
      replyMeaning: tr('Could you tell me which document you need and how I can send it?', 'Damit fragst du nach dem genauen Dokument und dem Übermittlungsweg.', 'Підкажіть, будь ласка, який саме документ вам потрібен і як я можу його надіслати?', 'Xin cho tôi biết cần nộp giấy tờ nào và nộp bằng cách nào?'),
      about: tr('How I can help', 'Was ich anbiete', 'Чим я допоможу', 'Tôi có thể giúp gì'),
      notes: tr('We can go through the wording together, translate the key lines and draft a reply. This is language support. For a certified translation or legal advice, please contact a qualified professional.',
        'Wir können den Wortlaut gemeinsam durchgehen, wichtige Stellen übersetzen und eine Antwort formulieren. Für beglaubigte Übersetzungen oder Rechtsberatung wende dich bitte an eine Fachperson.',
        'Разом розберемо текст, перекладемо важливі речення та складемо відповідь. Якщо потрібен засвідчений переклад або юридична консультація, зверніться до відповідного фахівця.',
        'Chúng ta có thể cùng đọc văn bản, dịch những câu quan trọng và soạn thư trả lời. Nếu cần bản dịch có chứng thực hoặc tư vấn pháp lý, hãy liên hệ chuyên gia có chuyên môn phù hợp.'),
      invitation: tr('Tell me the type of letter, the language and any deadline. For in-person help, include your town. Leave out names, reference numbers, scans and attachments.',
        'Nenne zuerst nur die Art des Schreibens, die Sprache und eine mögliche Frist. Wenn du Hilfe vor Ort brauchst, genügt der Ortsname. Bitte keine Namen, Aktenzeichen, Scans oder Anhänge.',
        'Для початку вкажіть тип листа, мову й кінцевий термін, якщо він є. Для особистої зустрічі вкажіть населений пункт. Не додавайте імен, номерів справ, сканів чи вкладень.',
        'Trước tiên, chỉ cần nêu loại thư, ngôn ngữ và hạn trả lời nếu có. Nếu cần gặp trực tiếp, hãy cho biết bạn ở thành phố nào. Vui lòng không gửi tên, mã hồ sơ, bản quét hay tệp đính kèm.')
    },
    it: {
      art: 'devices',
      first: tr('Local IT help', 'IT-Hilfe', 'ІТ-допомога', 'Hỗ trợ IT'),
      second: tr('and websites.', 'und Websites.', 'та сайти.', 'và làm web.'),
      intro: tr('I help people and small businesses in Bavaria fix computer problems, build websites and simplify repetitive tasks.',
        'Ich löse Computerprobleme, entwickle Websites und vereinfache wiederkehrende Aufgaben für Privatleute und kleine Betriebe in Bayern.',
        'Допомагаю людям і малому бізнесу в Баварії вирішувати проблеми з комп’ютерами, створювати сайти й автоматизувати рутинні завдання.',
        'Tôi giúp cá nhân và doanh nghiệp nhỏ ở Bayern xử lý sự cố máy tính, xây dựng trang web và đơn giản hóa công việc lặp lại.'),
      cta: tr('See what I can do', 'Angebot ansehen', 'Переглянути послуги', 'Xem dịch vụ'),
      contact: tr('Ask about a project', 'Projekt anfragen', 'Обговорити проєкт', 'Hỏi về dự án'),
      example: tr('What do you need?', 'Was brauchst du?', 'Що вам потрібно?', 'Bạn cần gì?'),
      items: [
        [tr('A website on mobile', 'Website auf dem Handy', 'Сайт на телефоні', 'Trang web trên điện thoại'),
         tr('Does a button disappear or become hard to tap? Try the same page on a computer. Tell me the device, browser and step that fails.', 'Verschwindet ein Button oder lässt er sich schlecht antippen? Öffne dieselbe Seite am PC. Nenne mir Gerät, Browser und den Schritt, an dem es hakt.', 'Кнопка зникає чи на неї важко натиснути? Відкрийте сторінку на комп’ютері. Вкажіть пристрій, браузер і крок, на якому виникає проблема.', 'Nút bị mất hoặc khó chạm? Hãy thử cùng trang đó trên máy tính. Cho tôi biết thiết bị, trình duyệt và bước gặp lỗi.')],
        [tr('A new website', 'Eine neue Website', 'Новий сайт', 'Trang web mới'),
         tr('What should a visitor be able to do first? For a repair shop, that might mean seeing opening hours and calling with one tap. Tell me the most important action and which languages you need.',
           'Was sollen Besucher zuerst tun können? Bei einer Werkstatt kann das heißen, die Öffnungszeiten zu sehen und mit einem Tipp anzurufen. Nenne mir die wichtigste Aktion und die gewünschten Sprachen.',
           'Що відвідувач має змогти зробити насамперед? Наприклад, на сайті майстерні варто одразу бачити години роботи й мати змогу зателефонувати одним натисканням. Розкажіть про головну дію та потрібні мови.',
           'Bạn muốn khách truy cập làm gì trước tiên? Ví dụ, khách của tiệm sửa xe cần xem giờ mở cửa và chạm để gọi. Hãy cho tôi biết thao tác chính và những ngôn ngữ bạn cần.')],
        [tr('A Windows PC', 'Windows-PC', 'Комп’ютер з Windows', 'Máy tính Windows'),
         tr('Does it affect one app or the whole computer? Note when it started and the wording of the error. Remove names and file paths from any example.', 'Betrifft es ein Programm oder den ganzen PC? Notiere, seit wann es passiert und was die Fehlermeldung sagt. Lass Namen und Dateipfade weg.', 'Проблема виникає в одній програмі чи на всьому комп’ютері? Занотуйте, коли це почалося, і текст помилки без імен і шляхів до файлів.', 'Lỗi xảy ra trong một ứng dụng hay trên cả máy? Ghi lại thời điểm bắt đầu và nội dung lỗi. Hãy bỏ tên riêng và đường dẫn tệp.')],
        [tr('A repetitive task', 'Wiederkehrende Aufgabe', 'Повторювана робота', 'Việc lặp lại'),
         tr('Which step do you repeat most often? Use a made-up example to show what you start with and what you need, like turning a folder of receipts into a searchable list.', 'Zeig mir anhand erfundener Daten, was du am Anfang hast und am Ende brauchst. Welchen Schritt wiederholst du besonders oft? Ein Beispiel wäre eine durchsuchbare Liste aus einem Ordner mit Belegen.', 'На вигаданих даних покажіть, що є спочатку та який результат потрібен. Який крок ви повторюєте найчастіше? Наприклад, створюєте список із пошуком для папки з чеками.', 'Dùng dữ liệu giả để minh họa đầu vào và kết quả bạn cần. Bước nào thường xuyên lặp lại? Ví dụ, bạn cần biến một thư mục hóa đơn thành danh sách có thể tìm kiếm.')]
      ],
      about: tr('A working example', 'Ein Beispiel zum Testen', 'Приклад у дії', 'Ví dụ thực tế'),
      notes: tr('Try the extension directory on a phone. Search by task, switch browsers and see which tools match. The whole list is still readable with scripts turned off.', 'Teste die Erweiterungsliste am Handy. Such nach einer Aufgabe und filtere nach Browser. Auch ohne JavaScript bleibt die ganze Liste lesbar.', 'Відкрийте каталог розширень на телефоні. Знайдіть потрібну дію та виберіть браузер. Повний список можна прочитати й без JavaScript.', 'Mở danh sách tiện ích trên điện thoại. Tìm theo nhu cầu rồi lọc theo trình duyệt. Bạn vẫn đọc được toàn bộ danh sách khi tắt JavaScript.'),
      invitation: tr('Tell me what you want to do, what happens instead and your town if you need an on-site visit. Leave out passwords, access codes and private files.',
        'Was möchtest du tun und was passiert stattdessen? Nenne für einen Vor-Ort-Termin bitte den Ort. Schicke keine Passwörter, Zugangscodes oder privaten Dateien.',
        'Опишіть бажаний результат і що відбувається натомість. Якщо потрібен виїзд, вкажіть населений пункт. Не надсилайте паролів, кодів доступу чи приватних файлів.',
        'Hãy cho biết bạn muốn làm gì, điều gì xảy ra và tên thị trấn nếu cần hỗ trợ tận nơi. Đừng gửi mật khẩu, mã truy cập hoặc tệp riêng tư.')
    },
    hiring: {
      art: 'portfolio',
      first: tr('Hiring a', 'Entwickler', 'Шукаєте', 'Bạn cần'),
      second: tr('developer?', 'gesucht?', 'розробника?', 'lập trình viên?'),
      intro: tr('I’m Oleksandr Molodchyk. I build browser extensions, multilingual websites and Windows tools. Here’s how I solve problems in each one.',
        'Ich bin Oleksandr Molodchyk und entwickle Browser-Erweiterungen, mehrsprachige Websites und Windows-Tools. Drei Beispiele zeigen meine Arbeitsweise.',
        'Я Олександр Молодчик. Розробляю розширення для браузерів, багатомовні сайти й програми для Windows. Ось три приклади моєї роботи.',
        'Tôi là Oleksandr Molodchyk. Tôi xây dựng tiện ích trình duyệt, trang web đa ngôn ngữ và công cụ Windows. Ba ví dụ dưới đây cho thấy cách tôi giải quyết vấn đề.'),
      cta: tr('See my work', 'Projekte ansehen', 'Приклади роботи', 'Xem dự án'),
      contact: tr('Discuss a role', 'Stelle besprechen', 'Обговорити вакансію', 'Trao đổi về vị trí'),
      example: tr('Work samples', 'Arbeitsproben', 'Приклади роботи', 'Dự án tiêu biểu'),
      compare: tr('See what changes in the link', 'Was ändert sich am Link?', 'Що змінюється в посиланні', 'Xem phần thay đổi trong liên kết'),
      before: tr('With the Mix', 'Mit Mix', 'З міксом', 'Có danh sách Mix'),
      after: tr('Just this video, starting at 0:20', 'Nur dieses Video, ab 0:20', 'Лише це відео з 0:20', 'Chỉ video này, bắt đầu từ 0:20'),
      items: [
        ['YouTube Mix Blocker', tr('A search result can open an entire playlist. The extension removes the Mix parameters and keeps the selected video and its start time.',
          'Ein Suchtreffer kann eine ganze Playlist starten. Die Erweiterung entfernt die Mix-Parameter und behält Video und Startzeit bei.',
          'Натискання на результат пошуку може відкрити цілий список відтворення. Розширення прибирає параметри міксу, зберігаючи відео й час початку.',
          'Một kết quả tìm kiếm có thể mở cả danh sách phát. Tiện ích loại bỏ tham số Mix, giữ nguyên video và thời điểm bắt đầu.')],
        ['molodchyk.com', tr('One catalog supplies the store links in four languages. The release checks compare translations and test contact forms with outgoing requests intercepted.',
          'Ein gemeinsamer Katalog liefert die Store-Links für vier Sprachen. Vor der Veröffentlichung prüfe ich die Übersetzungen und teste Formulare mit abgefangenen Anfragen.',
          'Спільний каталог надає посилання на магазини для чотирьох мов. Перед випуском тести звіряють переклади й перевіряють форми, перехоплюючи вихідні запити.',
          'Một danh mục cung cấp liên kết cửa hàng cho bốn ngôn ngữ. Trước khi phát hành, các bài kiểm thử đối chiếu bản dịch và chặn yêu cầu gửi đi khi kiểm tra biểu mẫu.')],
        ['Molodchyk Mail Archive', tr('An offline archive is only useful if you can find the original. The Windows app keeps messages and attachments together and makes them searchable on the PC.',
          'In einem Offline-Archiv muss sich das Original wiederfinden lassen. Die Windows-App bewahrt E-Mails und Anhänge zusammen auf und macht sie lokal durchsuchbar.',
          'В архіві важливо знаходити оригінал. Програма для Windows зберігає листи разом із вкладеннями й дає змогу шукати їх на комп’ютері без інтернету.',
          'Kho lưu trữ chỉ hữu ích khi bạn tìm lại được bản gốc. Ứng dụng Windows giữ thư và tệp đính kèm cùng nhau để bạn tìm kiếm ngay trên máy.')],
      ],
      about: tr('How I work', 'Wie ich arbeite', 'Як я працюю', 'Cách tôi làm việc'),
      notes: tr('I start with a problem I can reproduce, make the smallest useful change and check it in the browser or on the device. You can inspect the code and tests in my public repositories.',
        'Ich stelle das Problem zuerst nach, setze eine gezielte Änderung um und teste sie im Browser oder auf dem Gerät. Code und Tests stehen in meinen öffentlichen Repositories.',
        'Спершу відтворюю проблему, вношу цілеспрямовану зміну й перевіряю її у браузері або на пристрої. Код і тести можна переглянути в моїх відкритих репозиторіях.',
        'Tôi bắt đầu bằng cách tái hiện vấn đề, thực hiện thay đổi cần thiết và kiểm tra trên trình duyệt hoặc thiết bị. Bạn có thể xem mã nguồn và bài kiểm thử trong các kho công khai của tôi.'),
      invitation: tr('What would you like the person in this role to build or improve first? Include the team, location and working arrangement. You can also ask for my CV.',
        'Was soll ich in der Stelle zuerst entwickeln oder verbessern? Schreib mir kurz zum Team, Arbeitsort und Arbeitsmodell. Meinen Lebenslauf schicke ich auf Anfrage.',
        'Що потрібно розробити чи покращити насамперед? Розкажіть про команду, місце та формат роботи. Також можете запросити моє резюме.',
        'Người đảm nhận vị trí này cần xây dựng hoặc cải thiện điều gì trước tiên? Hãy cho tôi biết về nhóm, địa điểm và hình thức làm việc. Bạn cũng có thể yêu cầu CV của tôi.')
    }
  };
}
