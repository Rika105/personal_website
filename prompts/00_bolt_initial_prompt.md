# Exchange 1 — Initial implementation prompt (Bolt.new)

Paste everything between the two lines into a NEW Bolt.new project.
Save Bolt's full answer (copy + screenshots) and export the first usable output (ZIP or GitHub) into `evidence/`.

---
Build a static trilingual personal website. Read ALL constraints before generating.

TECH CONSTRAINTS (strict)
- Plain HTML5, CSS3 and vanilla JavaScript only. NO React, Vite, Node, npm, Tailwind, CDN scripts or build step. Files must work uploaded as-is to an Apache shared host (InfinityFree) and via `python3 -m http.server`.
- No cookies, analytics, trackers, external fonts or embeds. Fonts: system stacks only.
- Do NOT invent facts, numbers, skills or testimonials. Use ONLY the CONTENT below, word for word. If something is missing write [FILL].

FILES
index.html, education.html, activities.html, projects.html, plans.html, contact.html, 404.html, .htaccess, css/style.css, js/i18n.js, js/main.js, js/lang/en.js, js/lang/ru.js, js/lang/kk.js. Photo: assets/img/didar.webp (480×480, I will upload it; use width/height attributes and alt from content).

I18N
- Dictionaries: `window.I18N = window.I18N || {}; window.I18N.en = { "nav.home": "Home", ... }`; same keys in all three files, filled with the EN/RU/KK texts below.
- Elements use `data-i18n="key"`; attributes use `data-i18n-attr="alt:key;placeholder:key"`. HTML keeps English text as no-JS fallback.
- i18n.js: language = `?lang=` → localStorage "lang" (try/catch) → navigator.language starts with kk/ru → "en". Apply with textContent only (never innerHTML). Set <html lang>, document.title, meta description. Missing key → English + console.warn. Append ?lang=xx to internal links. Switcher = three <button lang="kk|ru|en" aria-pressed> labelled ҚАЗ / РУС / ENG in the header of EVERY page; switching keeps the same page, no reload.

LAYOUT & BEHAVIOUR
- Header: logo text `didar@kbtu:~$` (monospace, links to Home), nav (Home, Education, Hobbies & achievements, Projects, Plans, Contact), language switcher. Footer: e-mail, GitHub + LinkedIn links, privacy one-liner, © 2026. `aria-current="page"` on active link. Skip link first → main#main. Exactly one h1 per page.
- Home: photo, h1 name, tagline, intro, then cards linking to the 5 other pages (card title = nav label, one line text from content).
- Contact form: name (max 100), email (max 100), message (max 1000), all required. main.js validates on submit, shows localized error under each field (aria-describedby, aria-invalid), focuses first invalid field. If valid: open `mailto:` (recipient from content) with encodeURIComponent subject "Message from website — <name>" and body = message + sender e-mail, then show the localized "mail app" notice. Store nothing.
- External links: target="_blank" rel="noopener noreferrer".
- 404.html localized with link home.
- .htaccess: HTTPS redirect, `ErrorDocument 404 /404.html`, `AddDefaultCharset UTF-8`, headers X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY.

DESIGN — "server terminal" dark theme (original, restrained; inspired by karpathy.ai simplicity, not copied)
- :root colours: --bg #0b1210; --surface #12201b; --border #1f3a30; --text #e3efe8; --muted #9db5aa; --accent #4ade80 (terminal green); --accent-2 #f5c451 (amber, for tags). Contrast ≥ 4.5:1.
- Headings and logo in `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`; body in `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. h1 prefixed with a green `> ` via CSS ::before.
- Mobile-first; breakpoints 600px and 1024px; max width 960px; cards grid 1/2/3 columns; subject list as cards; skills as amber tags.
- Under 768px nav collapses into ☰ <button aria-expanded aria-controls>; Esc closes; menu closes after language switch.
- Visible :focus-visible outline in accent colour. Subtle fade-in on scroll and blinking cursor after logo, both disabled under prefers-reduced-motion.

CONTENT (key: EN | RU | KK)

Common
- site.name: Didar Amanbayev | Дидар Аманбаев | Дидар Аманбаев
- nav.home: Home | Главная | Басты бет
- nav.education: Education | Образование | Білім
- nav.activities: Hobbies & achievements | Хобби и достижения | Хобби және жетістіктер
- nav.projects: Projects | Проекты | Жобалар
- nav.plans: Plans | Планы | Жоспарлар
- nav.contact: Contact | Контакты | Байланыс
- ui.skip: Skip to content | Перейти к содержанию | Мазмұнға өту
- ui.menu: Menu | Меню | Мәзір
- ui.github: View on GitHub | Смотреть на GitHub | GitHub-та қарау
- footer.privacy: No cookies, no trackers. | Без cookie и трекеров. | Cookie мен трекерлер жоқ.
- Page titles: "<nav label> — <site.name>"; Home title = site.name.

Home
- home.photoAlt: Portrait of Didar Amanbayev | Портрет Дидара Аманбаева | Дидар Аманбаевтың портреті
- home.tagline: Information Systems student at KBTU · future system administrator | Студент КБТУ, «Информационные системы» · будущий системный администратор | ҚБТУ студенті, «Ақпараттық жүйелер» · болашақ жүйелік әкімші
- home.intro: I'm a third-year Information Systems student at Kazakh-British Technical University in Almaty. I finished school in Baikonur. I like to understand how systems work — from code and databases to the servers they run on. Here you can find my studies, projects and plans. | Я студент третьего курса специальности «Информационные системы» в Казахстанско-Британском техническом университете (Алматы). Школу окончил в Байконуре. Мне интересно разбираться, как устроены системы — от кода и баз данных до серверов, на которых они работают. Здесь собраны моя учёба, проекты и планы. | Мен Алматыдағы Қазақстан-Британ техникалық университетінде «Ақпараттық жүйелер» мамандығы бойынша оқитын үшінші курс студентімін. Мектепті Байқоңырда бітірдім. Маған жүйелердің қалай жұмыс істейтінін түсіну қызық — кодтан және деректер қорынан бастап, олар жұмыс істейтін серверлерге дейін. Мұнда менің оқуым, жобаларым және жоспарларым жинақталған.
- home.meta: Personal website of Didar Amanbayev, Information Systems student at KBTU. | Личный сайт Дидара Аманбаева, студента КБТУ по специальности «Информационные системы». | ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті Дидар Аманбаевтың жеке сайты.
- card.education: KBTU, school and completed subjects | КБТУ, школа и пройденные дисциплины | ҚБТУ, мектеп және аяқталған пәндер
- card.activities: What I enjoy and what I took part in | Чем увлекаюсь и в чём участвовал | Немен айналысамын және неге қатыстым
- card.projects: Study projects with code on GitHub | Учебные проекты с кодом на GitHub | GitHub-тағы коды бар оқу жобалары
- card.plans: Master's degree and system administration | Магистратура и системное администрирование | Магистратура және жүйелік әкімшілік
- card.contact: LinkedIn, GitHub and a contact form | LinkedIn, GitHub и форма связи | LinkedIn, GitHub және байланыс формасы

Education
- edu.meta: Education and completed subjects of Didar Amanbayev. | Образование и пройденные дисциплины Дидара Аманбаева. | Дидар Аманбаевтың білімі және аяқталған пәндері.
- edu.universityTitle: University | Университет | Университет
- edu.kbtu: Kazakh-British Technical University (KBTU), Almaty — Bachelor's in Information Systems, 2024–2028 (expected), 3rd year | Казахстанско-Британский технический университет (КБТУ), Алматы — бакалавриат, «Информационные системы», 2024–2028 (ожидаемый выпуск), 3 курс | Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы — бакалавриат, «Ақпараттық жүйелер», 2024–2028 (күтілетін бітіру), 3-курс
- edu.schoolTitle: School | Школа | Мектеп
- edu.school: School-Lyceum No. 277, Baikonur — secondary education, graduated in 2024 | Школа-лицей №277, Байконур — среднее образование, выпуск 2024 года | №277 мектеп-лицей, Байқоңыр — орта білім, 2024 жылғы түлек
- edu.completedTitle: Completed subjects | Пройденные дисциплины | Аяқталған пәндер
- sub.pp1: Programming Principles 1 (C++) — basic algorithms and problem solving with loops, arrays, strings and functions. | Основы программирования 1 (C++) — базовые алгоритмы и решение задач: циклы, массивы, строки и функции. | Бағдарламалау негіздері 1 (C++) — негізгі алгоритмдер және есеп шығару: циклдар, массивтер, жолдар және функциялар.
- sub.pp2: Programming Principles 2 (Python) — files, JSON, regular expressions, generators, PostgreSQL with psycopg2 and games with Pygame. | Основы программирования 2 (Python) — работа с файлами, JSON, регулярные выражения, генераторы, PostgreSQL через psycopg2 и игры на Pygame. | Бағдарламалау негіздері 2 (Python) — файлдармен жұмыс, JSON, тұрақты өрнектер, генераторлар, psycopg2 арқылы PostgreSQL және Pygame-дегі ойындар.
- sub.oop: Object-Oriented Programming (Java) — classes, inheritance, interfaces, abstract classes and sorting with Comparable and Comparator. | Объектно-ориентированное программирование (Java) — классы, наследование, интерфейсы, абстрактные классы и сортировка с Comparable и Comparator. | Объектіге бағытталған бағдарламалау (Java) — кластар, мұрагерлік, интерфейстер, абстрактілі кластар және Comparable мен Comparator арқылы сұрыптау.
- sub.web: Web Development — HTML, CSS and JavaScript, a front end in Angular and a REST API in Django. | Веб-разработка — HTML, CSS и JavaScript, фронтенд на Angular и REST API на Django. | Веб-әзірлеу — HTML, CSS және JavaScript, Angular-дағы фронтенд және Django-дағы REST API.
- sub.ads: Algorithms and Data Structures — complexity analysis, sorting and searching, stacks, queues, trees, hash tables and graphs. | Алгоритмы и структуры данных — анализ сложности, сортировка и поиск, стеки, очереди, деревья, хеш-таблицы и графы. | Алгоритмдер және деректер құрылымдары — күрделілікті талдау, сұрыптау және іздеу, стектер, кезектер, ағаштар, хеш-кестелер және графтар.
- sub.discrete: Discrete Mathematics — logic, sets, relations, combinatorics and graph theory. | Дискретная математика — логика, множества, отношения, комбинаторика и теория графов. | Дискретті математика — логика, жиындар, қатынастар, комбинаторика және графтар теориясы.
- sub.networks: Computer Networks — the OSI and TCP/IP models, IP addressing and subnetting, routing and core network protocols. | Компьютерные сети — модели OSI и TCP/IP, IP-адресация и подсети, маршрутизация и основные сетевые протоколы. | Компьютерлік желілер — OSI және TCP/IP модельдері, IP-адрестеу және ішкі желілер, маршруттау және негізгі желілік хаттамалар.
- sub.infotheory: Information Theory — measuring information and entropy, data coding and compression, error detection and correction. | Теория информации — измерение информации и энтропия, кодирование и сжатие данных, обнаружение и исправление ошибок. | Ақпарат теориясы — ақпаратты өлшеу және энтропия, деректерді кодтау және сығу, қателерді анықтау және түзету.
- sub.sociology: Sociology — society, social groups and institutions, and basic methods of social research. | Социология — общество, социальные группы и институты, основы социологических исследований. | Әлеуметтану — қоғам, әлеуметтік топтар мен институттар, әлеуметтік зерттеудің негізгі әдістері.
- edu.currentTitle: Currently studying | Изучаю сейчас | Қазір оқып жүрмін
- cur.se: AI-Driven Software Engineering — requirements, UML, testing and code review with AI tools; this website is one of its projects. | Разработка ПО с применением ИИ — требования, UML, тестирование и ревью кода с помощью ИИ-инструментов; этот сайт — один из проектов курса. | ЖИ көмегімен бағдарламалық қамтамасыз етуді әзірлеу — талаптар, UML, тестілеу және ЖИ құралдарымен кодты тексеру; бұл сайт — курстың жобаларының бірі.
- cur.mis: Management Information Systems — how organisations use information systems for operations and decision-making. | Управленческие информационные системы — как организации используют информационные системы для работы и принятия решений. | Басқарушылық ақпараттық жүйелер — ұйымдар ақпараттық жүйелерді күнделікті жұмыс пен шешім қабылдау үшін қалай пайдаланады.

Hobbies & achievements
- act.meta: Hobbies, achievements and activities of Didar Amanbayev. | Хобби, достижения и активности Дидара Аманбаева. | Дидар Аманбаевтың хоббиі, жетістіктері және белсенділігі.
- act.hobbiesTitle: Hobbies | Хобби | Хобби
- act.hobbies: I enjoy anime, TV series and films — most of all horror and detective stories. | Люблю аниме, сериалы и фильмы — больше всего ужасы и детективы. | Аниме, телехикаялар мен фильмдерді ұнатамын — әсіресе қорқынышты және детективтік жанрларды.
- act.achievementsTitle: Achievements | Достижения | Жетістіктер
- act.achievements: At school I took part in subject olympiads in Russian language, chemistry and informatics. | В школе участвовал в предметных олимпиадах по русскому языку, химии и информатике. | Мектепте орыс тілі, химия және информатика пәндері бойынша олимпиадаларға қатыстым.
- act.extraTitle: Outside the classroom | Вне учёбы | Сабақтан тыс
- act.extra: In my free time I study computer networks on my own and practise SQL by solving query problems. | В свободное время самостоятельно изучаю компьютерные сети и тренирую SQL, решая задачи на запросы. | Бос уақытымда компьютерлік желілерді өз бетімше оқимын және сұраныс есептерін шығару арқылы SQL-ді жаттықтырамын.

Projects
- proj.meta: Study projects of Didar Amanbayev with source code on GitHub. | Учебные проекты Дидара Аманбаева с исходным кодом на GitHub. | Дидар Аманбаевтың GitHub-тағы бастапқы коды бар оқу жобалары.
- proj.intro: Selected study projects. All code is on GitHub. | Избранные учебные проекты. Весь код — на GitHub. | Таңдаулы оқу жобалары. Барлық код GitHub-та.
- p1.title: Snake, Racer and Paint | «Змейка», гонки и Paint | «Жылан», жарыс және Paint
- p1.text: Three Python programs with Pygame: Snake with levels, walls and timed food; a racing game with coins, enemies and sound; a paint app with colour picker, shapes, eraser and fill. | Три программы на Python и Pygame: «Змейка» с уровнями, стенами и едой с таймером; гонки с монетами, соперниками и звуком; графический редактор с палитрой, фигурами, ластиком и заливкой. | Python мен Pygame-де жазылған үш бағдарлама: деңгейлері, қабырғалары және таймерлі тағамы бар «Жылан»; тиындары, қарсыластары және дыбысы бар жарыс ойыны; түс таңдағышы, фигуралары, өшіргіші және бояу құралы бар сурет салу бағдарламасы.
  link: https://github.com/Rika105/pp2-Amanbaev-Didar/tree/main/lab_9 · tags: Python, Pygame
- p2.title: PhoneBook on PostgreSQL | Телефонный справочник на PostgreSQL | PostgreSQL-дегі телефон анықтамалығы
- p2.text: A console phone book in Python with PostgreSQL (psycopg2): imports contacts from CSV and supports adding, updating, searching and deleting records. | Консольный телефонный справочник на Python и PostgreSQL (psycopg2): импорт контактов из CSV, добавление, изменение, поиск и удаление записей. | Python және PostgreSQL (psycopg2) негізіндегі консольдік телефон анықтамалығы: контактілерді CSV-ден импорттау, жазбаларды қосу, өзгерту, іздеу және жою.
  link: https://github.com/Rika105/pp2-Amanbaev-Didar/tree/main/lab10 · tags: Python, PostgreSQL
- p3.title: Online store | Интернет-магазин | Интернет-дүкен
- p3.text: An Angular front end with a product list, product cards and a star-rating component, plus a Django REST back end with Category and Product models. | Фронтенд на Angular со списком товаров, карточками и компонентом рейтинга-звёзд, а также бэкенд на Django REST с моделями Category и Product. | Тауарлар тізімі, карточкалар және жұлдызды рейтинг компоненті бар Angular фронтенді, сондай-ақ Category және Product модельдері бар Django REST бэкенді.
  link: https://github.com/Rika105/Web-Dev · tags: Angular, Django, TypeScript
- p4.title: Java OOP labs | Лабораторные по ООП на Java | Java тіліндегі ООП зертханалық жұмыстары
- p4.text: Modelling animals, employees and vehicles in Java with inheritance and interfaces, plus custom comparators and sorting. | Моделирование животных, сотрудников и транспорта на Java с наследованием и интерфейсами, собственные компараторы и сортировка. | Java-да мұрагерлік пен интерфейстер арқылы жануарларды, қызметкерлерді және көліктерді модельдеу, өз компараторлары мен сұрыптау.
  link: https://github.com/Rika105/oop · tags: Java, OOP
- p5.title: C++ problem solving | Решение задач на C++ | C++ тілінде есептер шығару
- p5.text: 40 solved informatics problems from the Programming Principles 1 bonus sets. | 40 решённых задач по информатике из бонусных сборников курса «Основы программирования 1». | «Бағдарламалау негіздері 1» курсының бонустық жинақтарынан шығарылған 40 информатика есебі.
  link: https://github.com/Rika105/bonus · tags: C++, Algorithms
- proj.skillsTitle: Skills | Навыки | Дағдылар
- skills (same in all languages): C++, Python, Java, SQL, HTML, CSS, JavaScript, Angular, Django, PostgreSQL, Git, Networking basics

Plans
- plans.meta: Study and career plans of Didar Amanbayev. | Учебные и карьерные планы Дидара Аманбаева. | Дидар Аманбаевтың оқу және мансап жоспарлары.
- plans.studyTitle: Study | Учёба | Оқу
- plans.study: After KBTU I plan to continue my studies in a Master's programme in Kazakhstan. | После КБТУ планирую продолжить обучение в магистратуре в Казахстане. | ҚБТУ-дан кейін Қазақстанда магистратурада оқуымды жалғастыруды жоспарлаймын.
- plans.careerTitle: Career | Карьера | Мансап
- plans.career: I want to become a system administrator: keeping servers, networks and user accounts running, secure and available. My next steps are Linux administration, deeper networking and hands-on practice — this site is already deployed and secured with HTTPS on an Apache server. | Хочу стать системным администратором: поддерживать серверы, сети и учётные записи пользователей в рабочем, защищённом и доступном состоянии. Следующие шаги — администрирование Linux, углублённое изучение сетей и практика: этот сайт уже развёрнут на сервере Apache и защищён HTTPS. | Жүйелік әкімші болғым келеді: серверлердің, желілердің және пайдаланушы тіркелгілерінің жұмысын, қауіпсіздігін және қолжетімділігін қамтамасыз ету. Келесі қадамдарым — Linux әкімшілігі, желілерді тереңірек оқу және тәжірибе: бұл сайт Apache серверіне орналастырылып, HTTPS арқылы қорғалған.

Contact
- contact.meta: How to contact Didar Amanbayev. | Как связаться с Дидаром Аманбаевым. | Дидар Аманбаевпен қалай байланысуға болады.
- contact.intro: You can reach me by university e-mail, on LinkedIn or with the form below. | Со мной можно связаться по университетской почте, в LinkedIn или через форму ниже. | Менімен университеттік пошта, LinkedIn немесе төмендегі форма арқылы байланысуға болады.
- links: LinkedIn https://www.linkedin.com/in/%D0%B4%D0%B8%D0%B4%D0%B0%D1%80-%D0%B0%D0%BC%D0%B0%D0%BD%D0%B1%D0%B0%D0%B5%D0%B2-15681b37a · GitHub https://github.com/Rika105
- form recipient e-mail: d_amanbayev@kbtu.kz (also show it as a mailto link next to LinkedIn and GitHub)
- form.name: Name | Имя | Атыңыз
- form.email: E-mail | E-mail | Электрондық пошта
- form.message: Message | Сообщение | Хабарлама
- form.send: Send | Отправить | Жіберу
- err.name: Please enter your name. | Пожалуйста, введите имя. | Атыңызды енгізіңіз.
- err.email: Please enter a valid e-mail address. | Введите корректный адрес e-mail. | Дұрыс электрондық пошта мекенжайын енгізіңіз.
- err.message: Please write a message. | Напишите сообщение. | Хабарлама жазыңыз.
- form.opened: Your e-mail app should open now. If it doesn't, write to me on LinkedIn. | Сейчас откроется почтовое приложение. Если этого не произошло, напишите мне в LinkedIn. | Қазір пошта қосымшасы ашылады. Егер ашылмаса, маған LinkedIn арқылы жазыңыз.
- privacy.title: Privacy | Конфиденциальность | Құпиялылық
- privacy.text: This site uses no cookies, analytics or trackers. The contact form stores nothing — it only opens your e-mail app. Your language choice is saved only in your browser. | Сайт не использует cookie, аналитику и трекеры. Форма ничего не сохраняет — она только открывает ваше почтовое приложение. Выбранный язык хранится только в вашем браузере. | Сайт cookie файлдарын, аналитиканы және трекерлерді пайдаланбайды. Форма ештеңе сақтамайды — ол тек сіздің пошта қосымшаңызды ашады. Таңдалған тіл тек сіздің браузеріңізде сақталады.

404
- e404.title: Page not found | Страница не найдена | Бет табылмады
- e404.text: This page does not exist or has moved. | Такой страницы нет или она была перемещена. | Мұндай бет жоқ немесе басқа жерге көшірілген.
- e404.home: Back to home | На главную | Басты бетке оралу
---
