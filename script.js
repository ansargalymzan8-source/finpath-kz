document.addEventListener('DOMContentLoaded', () => {
  const appShell = document.querySelector('.app-shell');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const assistantTabs = Array.from(document.querySelectorAll('[data-assistant-tab]'));
  const assistantTabsContainer = document.querySelector('#assistant-tabs');
  const pageViews = Array.from(document.querySelectorAll('.page-view'));
  const signupDialog = document.querySelector('#signup-dialog');
  const signupForm = document.querySelector('#signup-form');
  const signupOpenButton = document.querySelector('#signup-open');
  const accountLogoutButton = document.querySelector('#account-logout');
  const signupStatus = document.querySelector('#account-status');
  const signupError = document.querySelector('#signup-error');
  const welcomeScreen = document.querySelector('#welcome-screen');
  const welcomeError = document.querySelector('#welcome-error');
  const registrationForm = document.querySelector('#registration-form');
  const registrationError = document.querySelector('#registration-error');
  const localAccountsKey = 'finpath-local-accounts-v1';
  const localSessionKey = 'finpath-local-session-v1';
  const loginGuardKey = 'finpath-login-guard-v1';
  const PASSWORD_ITERATIONS = 600000;
  const LEGACY_PASSWORD_ITERATIONS = 150000;
  const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000;
  const LOGIN_FREE_ATTEMPTS = 5;
  const uiPreferencesKey = 'finpath-ui-preferences-v1';
  const siteLanguageSelect = document.querySelector('#site-language');
  const welcomeLanguageSelect = document.querySelector('#welcome-language');
  const themeToggle = document.querySelector('#theme-toggle');
  const preferenceStatus = document.querySelector('#preference-status');
  const translations = {
    kk: {
      'language.label': 'Тіл',
      'theme.dark': 'Қараңғы тақырыпты қосу',
      'theme.light': 'Ашық тақырыпты қосу',
      'nav.academy': 'Академия',
      'nav.assistant': 'Ассистент',
      'nav.ai': 'FinPath AI',
      'nav.profile': 'Профиль',
      'account.login': 'Аккаунтқа кіру',
      'account.logout': 'Шығу',
      'tab.home': 'Жалпы шолу',
      'tab.goals': 'Менің мақсаттарым',
      'tab.news': 'Қаржылық жаңалықтар',
      'tab.research': 'Активті зерттеу',
      'tab.broker': 'Портфель',
      'page.portfolio': 'Менің портфелім',
      'page.goals': 'Мақсаттар навигаторы',
      'page.news': 'Нарық жаңалықтары',
      'page.broker': 'Брокер',
      'page.research': 'Активті зерттеу',
      'page.ai': 'FinPath AI',
      'page.profile': 'Профиль',
      'portfolio.newPosition': 'Жаңа позиция',
      'portfolio.myAssets': 'Менің активтерім',
      'news.readClearly': 'Нарықты қысқа әрі түсінікті оқыңыз',
      'news.lead': 'Компанияға қатысты ақпаратты, дереккөзді және инвестор үшін ықтимал маңызын тексеріңіз.',
      'academy.heroFirst': 'Қаржы әлемін',
      'academy.heroSecond': 'үйренуден баста',
      'ai.localAssistant': 'ЖЕРГІЛІКТІ ОҚУ КӨМЕКШІСІ',
      'ai.ask': 'Сұрағыңызды жазыңыз',
      'ai.localNote': 'Жауаптар осы браузерде дайындалады; нақты нарық дерегі қолданылмайды.',
      'ai.explainerTitle': 'Қаржы білімін қарапайым түсіндіру',
      'profile.accountInfo': 'Аккаунт ақпараты',
      'profile.name': 'Атыңыз',
      'profile.username': 'Логин',
      'profile.saveName': 'Атын сақтау',
      'profile.financePath': 'Сіздің қаржы бағытыңыз',
      'profile.subtitle': 'Осы браузердегі аккаунтыңыз бен бастапқы таңдауларыңыз.',
      'profile.personalDetails': 'ЖЕКЕ МӘЛІМЕТТЕР',
      'profile.preferences': 'БАСТАПҚЫ ТАҢДАУЛАР',
      'ai.placeholder': 'Мысалы: күрделі пайыз деген не?',
      'ai.prompt.compound': 'Күрделі пайыз деген не?',
      'ai.prompt.inflation': 'Инфляцияны түсіндір',
      'ai.prompt.var': '95% VaR нені білдіреді?',
      'ai.prompt.savings': 'Жинақ мысалы',
      'ai.explainerBody': 'Көмекші негізгі ұғымдарды түсіндіреді және енгізген сандарыңыз бойынша оқу сценарийін есептейді.',
      'ai.privacyNote': 'Бұл чат сыртқы AI қызметіне қосылмайды. Нақты баға, жаңалық немесе жеке қаржылық шешім туралы мәліметті ресми дереккөзден тексеріңіз.',
      'ai.welcome': 'Сәлем! Қаржы тақырыбындағы сұрағыңызды жазыңыз. Бұл — осы браузерде жұмыс істейтін оқу көмекшісі.',
      'ai.you': 'Сіз',
      'ai.assumption': 'Болжамдар: бастапқы сома 0 ₸, жарна ай соңында қосылады.',
      'ai.method': 'Әдіс: ай сайын капиталдандыру. 8% және 12% — тек мысал сценарийлері, кепілдік емес.',
      'ai.noMarketData': 'Нарық дерегі қолданылған жоқ.'
    },
    ru: {
      'language.label': 'Язык',
      'theme.dark': 'Включить тёмную тему',
      'theme.light': 'Включить светлую тему',
      'nav.academy': 'Академия',
      'nav.assistant': 'Ассистент',
      'nav.ai': 'FinPath AI',
      'nav.profile': 'Профиль',
      'account.login': 'Войти в аккаунт',
      'account.logout': 'Выйти',
      'tab.home': 'Обзор',
      'tab.goals': 'Мои цели',
      'tab.news': 'Финансовые новости',
      'tab.research': 'Изучение активов',
      'tab.broker': 'Портфель',
      'page.portfolio': 'Мой портфель',
      'page.goals': 'Навигатор целей',
      'page.news': 'Новости рынка',
      'page.broker': 'Брокер',
      'page.research': 'Изучение активов',
      'page.ai': 'FinPath AI',
      'page.profile': 'Профиль',
      'portfolio.newPosition': 'Новая позиция',
      'portfolio.myAssets': 'Мои активы',
      'news.readClearly': 'Читайте новости рынка понятно и кратко',
      'news.lead': 'Проверяйте информацию о компании, источник и возможное значение для инвестора.',
      'academy.heroFirst': 'Изучайте мир',
      'academy.heroSecond': 'финансов',
      'ai.localAssistant': 'ЛОКАЛЬНЫЙ УЧЕБНЫЙ ПОМОЩНИК',
      'ai.ask': 'Напишите свой вопрос',
      'ai.localNote': 'Ответы формируются в этом браузере; данные реального рынка не используются.',
      'ai.explainerTitle': 'Простые объяснения финансовых тем',
      'profile.accountInfo': 'Данные аккаунта',
      'profile.name': 'Имя',
      'profile.username': 'Логин',
      'profile.saveName': 'Сохранить имя',
      'profile.financePath': 'Ваш финансовый путь',
      'profile.subtitle': 'Аккаунт и ваши начальные предпочтения в этом браузере.',
      'profile.personalDetails': 'ЛИЧНЫЕ ДАННЫЕ',
      'profile.preferences': 'НАЧАЛЬНЫЕ ПРЕДПОЧТЕНИЯ',
      'ai.placeholder': 'Например: что такое сложный процент?',
      'ai.prompt.compound': 'Что такое сложный процент?',
      'ai.prompt.inflation': 'Объясните инфляцию',
      'ai.prompt.var': 'Что означает VaR 95%?',
      'ai.prompt.savings': 'Пример накоплений',
      'ai.explainerBody': 'Помощник объясняет основные понятия и рассчитывает учебные сценарии по введённым вами числам.',
      'ai.privacyNote': 'Этот чат не подключён к внешнему AI-сервису. Проверяйте актуальные цены и новости по официальным источникам.',
      'ai.welcome': 'Здравствуйте! Задайте вопрос о финансах. Это учебный помощник, работающий в браузере.',
      'ai.you': 'Вы',
      'ai.assumption': 'Допущения: начальная сумма — 0 ₸, взнос вносится в конце месяца.',
      'ai.method': 'Метод: ежемесячная капитализация. 8% и 12% — примеры сценариев, а не гарантия.',
      'ai.noMarketData': 'Рыночные данные не использовались.'
    },
    en: {
      'language.label': 'Language',
      'theme.dark': 'Enable dark theme',
      'theme.light': 'Enable light theme',
      'nav.academy': 'Academy',
      'nav.assistant': 'Assistant',
      'nav.ai': 'FinPath AI',
      'nav.profile': 'Profile',
      'account.login': 'Sign in',
      'account.logout': 'Sign out',
      'tab.home': 'Overview',
      'tab.goals': 'My goals',
      'tab.news': 'Financial news',
      'tab.research': 'Asset research',
      'tab.broker': 'Portfolio',
      'page.portfolio': 'My portfolio',
      'page.goals': 'Goals navigator',
      'page.news': 'Market news',
      'page.broker': 'Broker',
      'page.research': 'Asset research',
      'page.ai': 'FinPath AI',
      'page.profile': 'Profile',
      'portfolio.newPosition': 'New position',
      'portfolio.myAssets': 'My assets',
      'news.readClearly': 'Understand market news at a glance',
      'news.lead': 'Check company information, its source, and why it may matter to investors.',
      'academy.heroFirst': 'Explore the world',
      'academy.heroSecond': 'of finance',
      'ai.localAssistant': 'LOCAL LEARNING ASSISTANT',
      'ai.ask': 'Write your question',
      'ai.localNote': 'Answers are generated in this browser; live market data is not used.',
      'ai.explainerTitle': 'Financial concepts, explained simply',
      'profile.accountInfo': 'Account information',
      'profile.name': 'Name',
      'profile.username': 'Username',
      'profile.saveName': 'Save name',
      'profile.financePath': 'Your financial path',
      'profile.subtitle': 'Your account and initial preferences in this browser.',
      'profile.personalDetails': 'PERSONAL DETAILS',
      'profile.preferences': 'INITIAL PREFERENCES',
      'ai.placeholder': 'For example: what is compound interest?',
      'ai.prompt.compound': 'What is compound interest?',
      'ai.prompt.inflation': 'Explain inflation',
      'ai.prompt.var': 'What does 95% VaR mean?',
      'ai.prompt.savings': 'Savings example',
      'ai.explainerBody': 'The assistant explains key concepts and calculates learning scenarios from numbers you enter.',
      'ai.privacyNote': 'This chat does not connect to an external AI service. Verify current prices and news using official sources.',
      'ai.welcome': 'Hello! Ask a question about finance. This learning assistant runs in your browser.',
      'ai.you': 'You',
      'ai.assumption': 'Assumptions: starting balance is 0 ₸ and each deposit is made at month-end.',
      'ai.method': 'Method: monthly compounding. 8% and 12% are illustrative scenarios, not guarantees.',
      'ai.noMarketData': 'No market data was used.'
    }
  };
  const phraseTranslations = {
    'ҚАРЖЫНЫ ТҮСІНУДІҢ ЖАҢА ЖОЛЫ': ['НОВЫЙ ПУТЬ К ФИНАНСОВОЙ ГРАМОТНОСТИ', 'A NEW WAY TO UNDERSTAND MONEY'],
    'Ақшаңызды': ['Направляйте деньги', 'Put your money'],
    'мақсатыңызға': ['к своей цели.', 'toward your goals.'],
    'қарай бағыттаңыз.': ['', ''],
    'FinPath KZ — қаржыны жоспарлауды, инвестиция негіздерін үйренуді және өз сценарийлеріңізді есептеуді бір жерге жинаған оқу платформасы.': ['FinPath KZ — учебная платформа для планирования финансов, изучения основ инвестирования и расчёта собственных сценариев.', 'FinPath KZ is a learning platform for financial planning, investing basics, and calculating your own scenarios.'],
    'Қаржы мақсатын жоспарлаңыз': ['Планируйте финансовые цели', 'Plan a financial goal'],
    'Портфель мен нарықты зерттеңіз': ['Изучайте портфель и рынок', 'Explore portfolios and markets'],
    'Есептер арқылы үйреніңіз': ['Учитесь на расчётах', 'Learn with practical calculations'],
    'Танысуды бастау': ['Начать знакомство', 'Get started'],
    'Алдымен бірнеше сұрақ, содан кейін осы құрылғыда аккаунт ашасыз.': ['Сначала ответьте на несколько вопросов, затем создайте аккаунт на этом устройстве.', 'Answer a few questions, then create an account on this device.'],
    'СЕНІҢ ҚАРЖЫ ЖОЛЫҢ': ['ВАШ ФИНАНСОВЫЙ ПУТЬ', 'YOUR FINANCIAL JOURNEY'],
    '● ОҚУ': ['● ОБУЧЕНИЕ', '● LEARNING'],
    'МАҚСАТ': ['ЦЕЛЬ', 'GOAL'],
    'БІЛІМ': ['ЗНАНИЯ', 'KNOWLEDGE'],
    'ЖОСПАР': ['ПЛАН', 'PLAN'],
    'Келесі қадам — сенің таңдауың': ['Следующий шаг выбираете вы', 'The next step is yours to choose'],
    'Өз мақсатыңнан баста': ['Начните со своей цели', 'Start with your goal'],
    'Үйрен': ['Учитесь', 'Learn'],
    'Жоспарла': ['Планируйте', 'Plan'],
    'САҒАН САЙ БАСТАУ ҮШІН': ['ЧТОБЫ НАЧАТЬ С ТОГО, ЧТО ВАЖНО ВАМ', 'A START THAT FITS YOU'],
    'Қаржы жолыңды неден бастағың келеді?': ['С чего вы хотите начать свой финансовый путь?', 'Where would you like to begin your financial journey?'],
    'Жауаптарың оқу тәжірибесін бейімдеуге көмектеседі.': ['Ваши ответы помогут настроить обучение.', 'Your answers help tailor your learning experience.'],
    'FinPath-қа не үшін қызықтың?': ['Что привело вас в FinPath?', 'What brought you to FinPath?'],
    'Біреуін таңдаңыз': ['Выберите вариант', 'Choose one'],
    'Ақшамды жоспарлап, шығынымды түсінгім келеді': ['Хочу планировать деньги и понимать свои расходы', 'I want to plan my money and understand my spending'],
    'Инвестиция негіздерін үйренгім келеді': ['Хочу изучить основы инвестирования', 'I want to learn the basics of investing'],
    'Портфелімді бақылап, активтерді зерттегім келеді': ['Хочу следить за портфелем и изучать активы', 'I want to track my portfolio and research assets'],
    'Қаржылық мақсатыма жоспар құрғым келеді': ['Хочу составить план для своей финансовой цели', 'I want to make a plan for a financial goal'],
    'Қаржы тақырыбына қызығамын': ['Интересуюсь финансами', 'I am interested in finance'],
    'Алдағы уақытта қандай қаржылық мақсатың бар?': ['Какую финансовую цель вы ставите перед собой?', 'What financial goal are you working toward?'],
    '← Артқа': ['← Назад', '← Back'],
    'Жалғастыру': ['Продолжить', 'Continue'],
    'СОҢҒЫ ҚАДАМ · АККАУНТ': ['ПОСЛЕДНИЙ ШАГ · АККАУНТ', 'FINAL STEP · ACCOUNT'],
    'Өз жолыңды баста.': ['Начните свой путь.', 'Start your journey.'],
    'Аккаунт пен деректер осы браузерде ғана сақталады. Басқа құрылғыдан кіре алмайсыз.': ['Аккаунт и данные сохраняются только в этом браузере. Войти с другого устройства не получится.', 'Your account and data are saved only in this browser. You cannot sign in from another device.'],
    'Атыңыз': ['Ваше имя', 'Your name'],
    'Логин ойлап табыңыз': ['Придумайте логин', 'Choose a username'],
    '3–32 таңба: латын әрпі, сан, нүкте, сызықша немесе _': ['3–32 символа: латинские буквы, цифры, точка, дефис или _', '3–32 characters: Latin letters, numbers, period, hyphen, or _'],
    'Құпиясөз ойлап табыңыз': ['Придумайте пароль', 'Create a password'],
    'Құпиясөз браузерде хэш түрінде сақталады. Бұл серверлік аккаунт емес.': ['Пароль хранится в браузере в виде хэша. Это не серверный аккаунт.', 'Your password is stored as a hash in this browser. This is not a server-side account.'],
    'Аккаунт ашу': ['Создать аккаунт', 'Create account'],
    'Аккаунтыңыз бар ма?': ['Уже есть аккаунт?', 'Already have an account?'],
    'Қаржылық білім мен жоспарлауға арналған оқу кеңістігі': ['Пространство для изучения финансов и планирования', 'A learning space for financial education and planning'],
    'Қош келдіңіз!': ['Добро пожаловать!', 'Welcome!'],
    'Капитал → инвестиция → мақсат': ['Капитал → инвестиции → цель', 'Capital → investing → goals'],
    'ҚАРЖЫЛЫҚ ӨСУ БАҒЫТЫ': ['ПУТЬ ФИНАНСОВОГО РОСТА', 'A PATH TO FINANCIAL GROWTH'],
    'ПОРТФЕЛЬДЕГІ АКТИВТЕР ҚҰНЫ': ['СТОИМОСТЬ АКТИВОВ В ПОРТФЕЛЕ', 'PORTFOLIO ASSET VALUE'],
    'Соңғы енгізілген бағалар бойынша құны': ['Стоимость по последним введённым ценам', 'Value based on the latest prices you entered'],
    'САТЫП АЛЫНҒАН АКТИВТЕР': ['КУПЛЕННЫЕ АКТИВЫ', 'ASSETS OWNED'],
    'Әзірге актив жоқ': ['Пока активов нет', 'No assets yet'],
    'АЛҒАШҚЫ ҚАДАМ · ТЕГІН ОҚУ ҚҰРАЛЫ': ['ПЕРВЫЙ ШАГ · БЕСПЛАТНЫЙ УЧЕБНЫЙ ИНСТРУМЕНТ', 'FIRST STEP · FREE LEARNING TOOL'],
    'Бірінші нәтижеге дейінгі жол': ['Путь к первому результату', 'Your path to a first result'],
    'Тіркелмей-ақ бастаңыз. Бұл — оқу симуляторы: нақты ақша салынбайды және брокерге тапсырыс жіберілмейді.': ['Начните без регистрации. Это учебный симулятор: реальные деньги не вкладываются, поручения брокеру не отправляются.', 'Start without signing up. This is a learning simulator: no real money is invested and no orders are sent to a broker.'],
    'Негізін үйреніңіз': ['Изучите основы', 'Learn the basics'],
    'Қарапайым сабақтан бастап, инвестиция ұғымдарын түсініңіз.': ['Начните с простого урока и разберитесь в понятиях инвестирования.', 'Start with a simple lesson and understand investing concepts.'],
    'Академияны ашу →': ['Открыть академию →', 'Open Academy →'],
    'Оқу портфелін құрыңыз': ['Создайте учебный портфель', 'Build a learning portfolio'],
    'Актив пен соманы енгізіп, өзгерісті бақылаңыз.': ['Укажите актив и сумму, затем следите за изменениями.', 'Enter an asset and amount, then track the changes.'],
    'Портфельге өту →': ['Перейти к портфелю →', 'Go to portfolio →'],
    'Мақсат қойыңыз': ['Поставьте цель', 'Set a goal'],
    'Жинақ мақсатын таңдап, прогресті портфельмен салыстырыңыз.': ['Выберите цель накоплений и сравнивайте прогресс с портфелем.', 'Choose a savings goal and compare your progress with your portfolio.'],
    'Мақсаттарды көру →': ['Посмотреть цели →', 'View goals →'],
    'СЕНІҢ АКТИВТЕРІҢ': ['ВАШИ АКТИВЫ', 'YOUR ASSETS'],
    'Портфель': ['Портфель', 'Portfolio'],
    'Портфельді ашу': ['Открыть портфель', 'Open portfolio'],
    'ЖОСПАРҒА ЖЕТУ': ['ДОСТИЧЬ ЦЕЛИ', 'REACH YOUR GOAL'],
    'Мақсаттар': ['Цели', 'Goals'],
    'Мақсаттарды ашу': ['Открыть цели', 'Open goals'],
    'Сіздің портфеліңіз': ['Ваш портфель', 'Your portfolio'],
    'мақсаттарға бөлінген салым': ['взносы, распределённые по целям', 'contributions allocated to goals'],
    'Мақсат сомаларын өзіңіз енгізіңіз': ['Введите суммы целей самостоятельно', 'Enter your goal amounts'],
    'Мақсаттар бөлімінде': ['В разделе «Цели»', 'In the Goals section'],
    'РЕСМИ ДЕРЕККӨЗДЕР · ЖАРИЯЛАНҒАН КҮНІ КӨРСЕТІЛГЕН': ['ОФИЦИАЛЬНЫЕ ИСТОЧНИКИ · УКАЗАНА ДАТА ПУБЛИКАЦИИ', 'OFFICIAL SOURCES · PUBLICATION DATES SHOWN'],
    'Портфеліңдегі компания жаңалықтары': ['Новости компаний из вашего портфеля', 'Company news from your portfolio'],
    'Соңғы дерек: 11.11.2026': ['Последние данные: 11.11.2026', 'Latest update: 11.11.2026'],
    'Позициялардың құны': ['Стоимость позиций', 'Position value'],
    'Сатып алу құны · енгізілген': ['Стоимость покупки · введённая', 'Purchase value · entered'],
    'Өзгеріс': ['Изменение', 'Change'],
    'Құн соңғы енгізілген актив бағалары бойынша есептеледі; бағалар автоматты жаңартылмайды.': ['Стоимость рассчитывается по последним введённым ценам активов; цены не обновляются автоматически.', 'Value is calculated using the latest asset prices you entered; prices are not updated automatically.'],
    'Енгізілген бағалар бойынша құны': ['Стоимость по введённым ценам', 'Value at entered prices'],
    'салынған қаражатқа қатысты': ['относительно вложенных средств', 'relative to invested amount'],
    'позиция': ['позиция', 'position'],
    'Актив қосқанда портфель құрамы көрінеді': ['Состав портфеля появится после добавления актива', 'Your portfolio allocation will appear after you add an asset'],
    'Салынған қаражат': ['Вложенные средства', 'Invested amount'],
    'Жалпы кіріс / шығын': ['Общий доход / убыток', 'Total gain / loss'],
    'Позициялар': ['Позиции', 'Positions'],
    'Портфельдегі актив саны': ['Количество активов в портфеле', 'Number of assets in portfolio'],
    'Қолданылған мақсат санаты': ['Использованные категории целей', 'Goal categories used'],
    'USD → KZT бағамы': ['Курс USD → KZT', 'USD → KZT exchange rate'],
    'Теңгедегі есептер үшін бағамды енгізіңіз.': ['Введите курс для расчётов в тенге.', 'Enter an exchange rate for calculations in tenge.'],
    'ЖАҢА ИНВЕСТИЦИЯ': ['НОВАЯ ИНВЕСТИЦИЯ', 'NEW INVESTMENT'],
    'Актив': ['Актив', 'Asset'],
    'Gold': ['Золото', 'Gold'],
    'Депозит': ['Депозит', 'Deposit'],
    'Соңғы нарық бағасы, USD / акция': ['Последняя рыночная цена, USD / акция', 'Latest market price, USD / share'],
    'Сатып алынған акция саны': ['Количество купленных акций', 'Number of shares purchased'],
    'Баға мен саны автоматты жүктелмейді: брокер қосылмаған. Сатып алған акция саны мен соңғы көрген бағаны өзіңіз енгізіңіз.': ['Цена и количество не загружаются автоматически: брокер не подключён. Введите количество купленных акций и последнюю известную вам цену.', 'Price and quantity are not loaded automatically because no broker is connected. Enter the number of shares you own and the latest price you saw.'],
    'Мақсат': ['Цель', 'Goal'],
    'Көлік': ['Автомобиль', 'Car'],
    'Телефон': ['Телефон', 'Phone'],
    'Зейнет': ['Пенсия', 'Retirement'],
    'Білім': ['Образование', 'Education'],
    'Қаржылық қор': ['Финансовый резерв', 'Emergency fund'],
    'Басқа': ['Другое', 'Other'],
    'Мақсатты жазыңыз': ['Укажите цель', 'Enter a goal'],
    'Позицияны сақтау': ['Сохранить позицию', 'Save position'],
    'Соманы теңгемен енгізіңіз. Нақты баға мен бағам арқылы алынатын бөлшек акция автоматты есептеледі.': ['Введите сумму в тенге. Доля акции автоматически рассчитывается по введённым цене и курсу.', 'Enter the amount in tenge. Fractional shares are calculated from the price and exchange rate you provide.'],
    'ПОРТФЕЛЬ ҚҰРАМЫ': ['СОСТАВ ПОРТФЕЛЯ', 'PORTFOLIO HOLDINGS'],
    'Барлығын өшіру': ['Удалить всё', 'Clear all'],
    'Портфель әлі бос': ['Портфель пока пуст', 'Your portfolio is empty'],
    'Алғашқы активіңізді қоссаңыз, осы жерде толық тізім мен мақсат бойынша үлесі көрінеді.': ['Добавьте первый актив — здесь появится полный список и распределение по целям.', 'Add your first asset to see the full list and its allocation by goal here.'],
    'ҚАРЖЫНЫҢ БАҒЫТЫ': ['РАСПРЕДЕЛЕНИЕ СРЕДСТВ', 'WHERE YOUR MONEY GOES'],
    'Мақсаттар бойынша бөлініс': ['Распределение по целям', 'Allocation by goal'],
    'Позиция қосылғанда бөлініс осы жерде есептеледі.': ['Распределение будет рассчитано после добавления позиции.', 'Allocation will be calculated here once you add a position.'],
    'ӨСІМДІ ЗЕРТТЕУ': ['ИЗУЧИТЕ РОСТ', 'EXPLORE GROWTH'],
    'Табысты қайта инвестициялау уақыт өте капиталдың қалай өзгеретінін есептеңіз.': ['Рассчитайте, как реинвестирование дохода меняет капитал со временем.', 'Explore how reinvesting returns can change your capital over time.'],
    'Бастапқы капитал, ₸': ['Начальный капитал, ₸', 'Starting capital, ₸'],
    'Ай сайынғы салым, ₸': ['Ежемесячный взнос, ₸', 'Monthly contribution, ₸'],
    'Жылдық пайыз, %': ['Годовая ставка, %', 'Annual rate, %'],
    'Мерзім, жыл': ['Срок, лет', 'Term, years'],
    'Нақты активпен тексеру': ['Проверить на реальном активе', 'Compare with an actual asset'],
    'Есептеу': ['Рассчитать', 'Calculate'],
    'Портфель сомасын қою': ['Подставить сумму портфеля', 'Use portfolio amount'],
    'Нақты тарихпен есептеу': ['Рассчитать по историческим данным', 'Calculate using historical data'],
    'Мерзім соңындағы капитал': ['Капитал в конце срока', 'Capital at end of term'],
    'Өз қаражатыңыз': ['Ваши вложения', 'Your contributions'],
    'Пайыздан түскен өсім': ['Прирост за счёт процентов', 'Growth from interest'],
    'Капиталдың болжамды өсуі': ['Прогнозируемый рост капитала', 'Estimated capital growth'],
    'Болжамды капитал': ['Прогнозируемый капитал', 'Projected capital'],
    'Өз салымдарыңыз': ['Ваши взносы', 'Your contributions'],
    'Ақшаңыздың жыл сайынғы қозғалысы': ['Изменение ваших средств по годам', 'Your money over time'],
    'FINPATH · GOALS': ['FINPATH · ЦЕЛИ', 'FINPATH · GOALS'],
    'Капиталды өмірлік мақсатқа байланыстырыңыз': ['Свяжите капитал с жизненной целью', 'Connect your capital to a life goal'],
    'НАҚТЫ ПОРТФЕЛЬ ДЕРЕГІ': ['ФАКТИЧЕСКИЕ ДАННЫЕ ПОРТФЕЛЯ', 'ACTUAL PORTFOLIO DATA'],
    'Мақсаттар бойынша салымдар': ['Взносы по целям', 'Contributions by goal'],
    'Диаграмма портфельге енгізілген соманы мақсаттар бойынша көрсетеді; уақыт бойынша өзгерісті тек сақталған тарих бар болса ғана көрсетуге болады.': ['Диаграмма показывает суммы, внесённые в портфель, по целям. Изменения во времени доступны только при наличии сохранённой истории.', 'The chart shows portfolio amounts by goal. Changes over time are available only when saved history exists.'],
    'Прогресс портфельдегі нақты енгізілген қаражат пен автоматты алынған USD/KZT бағамы негізінде есептеледі. Нарық бағасының өзгеруі мақсатқа жету уақытын өзгертуі мүмкін.': ['Прогресс рассчитывается по фактически внесённым в портфель средствам и автоматически полученному курсу USD/KZT. Изменение рыночной цены может повлиять на срок достижения цели.', 'Progress uses the amount entered in your portfolio and the automatically retrieved USD/KZT rate. Market price changes may affect how long it takes to reach your goal.'],
    'FINPATH · NEWS': ['FINPATH · НОВОСТИ', 'FINPATH · NEWS'],
    'Әлемдегі ірі компаниялар туралы жаңалықтар мен оларды түсінуге арналған қысқаша мәлімет.': ['Новости о крупнейших мировых компаниях и краткие пояснения к ним.', 'News about major global companies, with brief explanations.'],
    'Компания не айтты?': ['Что сообщила компания?', 'What did the company say?'],
    'Ресми дереккөздегі негізгі факт.': ['Главный факт из официального источника.', 'The key fact from an official source.'],
    'Неге маңызды?': ['Почему это важно?', 'Why does it matter?'],
    'Өнім, табыс немесе сұранысқа ықпалы.': ['Влияние на продукт, доход или спрос.', 'Potential impact on products, revenue, or demand.'],
    'Инвестор не істейді?': ['Что может сделать инвестор?', 'What can an investor do?'],
    'Асықпай тексеретін келесі қадам.': ['Следующий шаг — спокойно всё проверить.', 'A next step to verify without rushing.'],
    'Барлығы': ['Все', 'All'],
    'Оқығаннан кейін тексеріңіз': ['Проверьте после прочтения', 'Check after reading'],
    'Компания жаңалығы баға міндетті түрде өседі деген белгі емес.': ['Новости компании не означают, что цена обязательно вырастет.', 'Company news does not mean the price will necessarily rise.'],
    'Қысқаша шолулар 2026 жылғы 11 қарашада жарияланған материалдарға негізделген. Толық мәтінді әр жаңалықтағы дереккөзден оқыңыз; сарапшы пікірі немесе бір күндік баға қозғалысы болашақ кіріске кепіл емес.': ['Краткие обзоры основаны на материалах, опубликованных 11 ноября 2026 года. Читайте полный текст в источнике каждой новости; мнение эксперта или движение цены за один день не гарантируют будущую доходность.', 'Briefings are based on material published on November 11, 2026. Read the full source for each story; expert opinion or a one-day price move does not guarantee future returns.'],
    'FINPATH · BROKER': ['FINPATH · БРОКЕР', 'FINPATH · BROKER'],
    'Инвестицияға апаратын келесі қадам': ['Следующий шаг к инвестированию', 'The next step toward investing'],
    'ӘЗІРЛЕУ ҮСТІНДЕ': ['В РАЗРАБОТКЕ', 'IN DEVELOPMENT'],
    'Бұл бөлім әзірге қолжетімсіз': ['Этот раздел пока недоступен', 'This section is not available yet'],
    'Брокер сервистерімен байланыс әлі қосылған жоқ. Бұл бөлім дайын болғанда осы жерден брокер туралы ақпарат пен қосылу мүмкіндігін көресіз.': ['Подключение к брокерским сервисам ещё не настроено. Когда раздел будет готов, здесь появится информация о брокере и способе подключения.', 'Broker services are not connected yet. When this section is ready, broker information and connection options will appear here.'],
    'FINPATH · AI': ['FINPATH · AI', 'FINPATH · AI'],
    'Қаржы тақырыптарын түсінуге және оқу есептерін қарастыруға көмектеседі.': ['Помогает разбираться в финансах и учебных расчётах.', 'Helps explain financial topics and learning calculations.'],
    'API қолданылмайды': ['API не используется', 'No API used'],
    'FinPath AI-ға сұрақ жазыңыз': ['Задайте вопрос FinPath AI', 'Ask FinPath AI a question'],
    'Жіберу': ['Отправить', 'Send'],
    'ҚАЛАЙ ЖҰМЫС ІСТЕЙДІ': ['КАК ЭТО РАБОТАЕТ', 'HOW IT WORKS'],
    'Қызығушылығы': ['Интерес', 'Interest'],
    'Қаржылық мақсаты': ['Финансовая цель', 'Financial goal'],
    'Аккаунт осы браузерде сақталады. Басқа құрылғыдан кіргенде бұл деректер автоматты түрде берілмейді.': ['Аккаунт хранится в этом браузере. Данные не переносятся автоматически на другие устройства.', 'Your account is stored in this browser. Its data is not automatically available on other devices.'],
    'FINPATH KZ · ҚОШ КЕЛДІҢІЗ': ['FINPATH KZ · ДОБРО ПОЖАЛОВАТЬ', 'FINPATH KZ · WELCOME'],
    'Бұл құрылғыда сақталған аккаунтқа кіріңіз.': ['Войдите в аккаунт, сохранённый на этом устройстве.', 'Sign in to the account saved on this device.'],
    'Құпиясөз': ['Пароль', 'Password'],
    'Кіру': ['Войти', 'Sign in'],
    'Аккаунтыңыз жоқ па?': ['Нет аккаунта?', 'No account yet?'],
    'Тіркелу': ['Зарегистрироваться', 'Create account'],
    'FINPATH · ОҚУ ОРТАЛЫҒЫ': ['FINPATH · УЧЕБНЫЙ ЦЕНТР', 'FINPATH · LEARNING CENTER'],
    'Алдымен инвестиция негіздерін меңгер. Ал трейдинг академиясы осы оқу бағытын аяқтағаннан кейін ашылады.': ['Сначала изучите основы инвестирования. Академия трейдинга откроется после завершения этого курса.', 'Start with investing basics. The trading academy unlocks after you complete this learning path.'],
    'ИНВЕСТИЦИЯ': ['ИНВЕСТИРОВАНИЕ', 'INVESTING'],
    'ҚАРЖЫЛЫҚ САУАТ': ['ФИНАНСОВАЯ ГРАМОТНОСТЬ', 'FINANCIAL LITERACY'],
    'ТӘУЕКЕЛДІ БАСҚАРУ': ['УПРАВЛЕНИЕ РИСКАМИ', 'RISK MANAGEMENT'],
    'ҚАРЖЫЛЫҚ ЖОСПАРЛАУ': ['ФИНАНСОВОЕ ПЛАНИРОВАНИЕ', 'FINANCIAL PLANNING'],
    'ҚҰН': ['СТОИМОСТЬ', 'VALUE'],
    'БҮГІН': ['СЕГОДНЯ', 'TODAY'],
    'УАҚЫТ': ['ВРЕМЯ', 'TIME'],
    '1-БАҒЫТ · БАСТАПҚЫ ДЕҢГЕЙ': ['НАПРАВЛЕНИЕ 1 · НАЧАЛЬНЫЙ УРОВЕНЬ', 'PATH 1 · BEGINNER'],
    'ЖАЛПЫ ИНВЕСТИЦИЯ': ['ОСНОВЫ ИНВЕСТИРОВАНИЯ', 'INVESTING BASICS'],
    'Инвестицияны нөлден үйрен': ['Изучите инвестирование с нуля', 'Learn investing from scratch'],
    'Активтерді, инвестиция стратегияларын және тәуекелді түсініп, қаржылық шешімдерді сенімді қабылдауға қажетті негізді меңгер.': ['Разберитесь в активах, инвестиционных стратегиях и рисках, чтобы увереннее принимать финансовые решения.', 'Understand assets, investment strategies, and risk to build a foundation for confident financial decisions.'],
    'Акциялар мен ETF': ['Акции и ETF', 'Stocks and ETFs'],
    'Симуляциялар': ['Симуляции', 'Simulations'],
    'ОҚУ ҮЛГІСІ': ['УЧЕБНЫЙ ПРИМЕР', 'LEARNING EXAMPLE'],
    'Капитал динамикасы ↗': ['Динамика капитала ↗', 'Capital growth ↗'],
    '3-БАҒЫТ · КЕЙІНГІ ДЕҢГЕЙ': ['НАПРАВЛЕНИЕ 3 · СЛЕДУЮЩИЙ УРОВЕНЬ', 'PATH 3 · NEXT LEVEL'],
    '2-БАҒЫТ · ОЙЫН': ['НАПРАВЛЕНИЕ 2 · ИГРА', 'PATH 2 · GAME'],
    '«Бір ай өмір» ойыны': ['Игра «Один месяц жизни»', 'The "One Month of Life" game'],
    'Айлық табысыңды бөліп, ай бойғы күтпеген оқиғалардан өт. Ай соңында жинай алдың ба, әлде қарызға кірдің бе — өзің көресің.': ['Распредели месячный доход и пройди через неожиданные события. В конце месяца увидишь: удалось накопить или пришлось влезть в долги.', 'Split your monthly income and get through a month of surprises. At the end you will see whether you saved or fell into debt.'],
    'Ойнау': ['Играть', 'Play'],
    'TRADING ACADEMY': ['АКАДЕМИЯ ТРЕЙДИНГА', 'TRADING ACADEMY'],
    'Трейдинг академиясы': ['Академия трейдинга', 'Trading Academy'],
    'Нарықты оқу, сауда стратегиялары және тәуекелді басқару бойынша келесі оқу бағыты.': ['Следующий этап обучения: анализ рынка, торговые стратегии и управление рисками.', 'The next learning path covers market analysis, trading strategies, and risk management.'],
    'Графиктер': ['Графики', 'Charts'],
    'Стратегиялар': ['Стратегии', 'Strategies'],
    'Тәуекел': ['Риск', 'Risk'],
    'Алдымен Жалпы инвестиция': ['Сначала пройдите курс «Основы инвестирования»', 'Complete Investing Basics first'],
    'Бұл бағыт базалық оқу аяқталғаннан кейін қолжетімді болады.': ['Это направление станет доступно после завершения базового курса.', 'This path will become available after you complete the foundational course.'],
    '3-БАҒЫТ · БАЗАЛЫҚ ДЕҢГЕЙ': ['НАПРАВЛЕНИЕ 3 · БАЗОВЫЙ УРОВЕНЬ', 'PATH 3 · FOUNDATIONS'],
    'ҚАРЖЫЛЫҚ САУАТТЫЛЫҚ НЕГІЗДЕРІ': ['ОСНОВЫ ФИНАНСОВОЙ ГРАМОТНОСТИ', 'FINANCIAL LITERACY FOUNDATIONS'],
    'Ақшаңызды басқаруды үйреніңіз': ['Научитесь управлять деньгами', 'Learn to manage your money'],
    'Кіріс пен шығысты жоспарлау, қаржылық қауіпсіздік жастығын құру және қарызды саналы басқару туралы практикалық бағыт.': ['Практический курс по планированию доходов и расходов, созданию финансовой подушки и ответственному управлению долгами.', 'Practical guidance on budgeting income and expenses, building an emergency fund, and managing debt responsibly.'],
    'Бюджет': ['Бюджет', 'Budget'],
    'Жинақ': ['Накопления', 'Savings'],
    'Қарыз': ['Долг', 'Debt'],
    'Қауіпсіздік жастығы': ['Финансовая подушка', 'Emergency fund'],
    'Ақша ағыны ↗': ['Денежный поток ↗', 'Cash flow ↗'],
    'Жақында ашылады': ['Скоро откроется', 'Coming soon'],
    'Күнделікті қаржыны басқару туралы практикалық сабақтар дайындалып жатыр.': ['Готовятся практические уроки по управлению личными финансами.', 'Practical lessons on managing personal finances are being prepared.'],
    'Академияға қайту': ['Вернуться в академию', 'Back to Academy'],
    'ЖАЛПЫ ИНВЕСТИЦИЯ · БАСТАПҚЫ ДЕҢГЕЙ': ['ОСНОВЫ ИНВЕСТИРОВАНИЯ · НАЧАЛЬНЫЙ УРОВЕНЬ', 'INVESTING BASICS · BEGINNER'],
    'жүйелі үйреніңіз': ['системно', 'step by step'],
    'Қаржылық мақсаттан бастап активтерді таңдауға, тәуекелді бағалауға және саналы шешім қабылдауға дейінгі негізгі ұғымдарды ретімен үйреніңіз.': ['Последовательно изучите ключевые понятия: от постановки финансовой цели и выбора активов до оценки риска и взвешенных решений.', 'Learn the key concepts in order, from setting financial goals and choosing assets to evaluating risk and making informed decisions.'],
    'Бірінші сабақты бастау': ['Начать первый урок', 'Start the first lesson'],
    '7 қысқа сабақ': ['7 коротких уроков', '7 short lessons'],
    'Өзіңізге ыңғайлы қарқынмен': ['В удобном для вас темпе', 'At your own pace'],
    'ӘР САБАҚТА': ['В КАЖДОМ УРОКЕ', 'IN EVERY LESSON'],
    'Түсініңіз': ['Разберитесь', 'Understand'],
    'Қарапайым теория және терминдер': ['Простая теория и термины', 'Simple theory and terminology'],
    'Мысал көріңіз': ['Посмотрите пример', 'See an example'],
    'Күнделікті өмірмен байланыстыру': ['Связь с повседневной жизнью', 'Connect it to everyday life'],
    'Біліміңізді тексеріңіз': ['Проверьте знания', 'Check your knowledge'],
    'Қысқа тест және түсіндірме': ['Короткий тест и объяснение', 'A short quiz and explanation'],
    'СІЗДІҢ КУРСЫҢЫЗ': ['ВАШ КУРС', 'YOUR COURSE'],
    'Оқу барысы': ['Прогресс обучения', 'Learning progress'],
    'Сабақ тестінен өткен сайын курс прогресі осы құрылғыда сақталады.': ['Прогресс курса сохраняется на этом устройстве после прохождения тестов.', 'Course progress is saved on this device as you pass lesson quizzes.'],
    'Келесі сабақты ашу': ['Открыть следующий урок', 'Open next lesson'],
    'ЖЕКЕ ОҚУ ДӘПТЕРІ': ['ЛИЧНЫЙ УЧЕБНЫЙ ДНЕВНИК', 'PERSONAL LEARNING JOURNAL'],
    'Мақсаттарыңыз бен ойларыңызды жазыңыз': ['Запишите свои цели и мысли', 'Write down your goals and thoughts'],
    'Жоспарыңызды және сабақтан түйгеніңізді өз сөзіңізбен белгілеңіз. Жазбалар осы құрылғыда сақталады.': ['Запишите своими словами план и выводы из уроков. Заметки сохраняются на этом устройстве.', 'Write your plan and lesson takeaways in your own words. Notes are saved on this device.'],
    'Менің қаржылық мақсатым': ['Моя финансовая цель', 'My financial goal'],
    'Сабақтан түйгенім және сұрақтарым': ['Мои выводы и вопросы по уроку', 'My lesson takeaways and questions'],
    'Жазбаларыңыз әлі сақталған жоқ.': ['Заметки ещё не сохранены.', 'Your notes have not been saved yet.'],
    'Жазбаларды сақтау': ['Сохранить заметки', 'Save notes'],
    'ОҚУ ЖОСПАРЫ': ['ПЛАН ОБУЧЕНИЯ', 'LEARNING PLAN'],
    'Сабақтар ретімен': ['Уроки по порядку', 'Lessons in order'],
    'Алғашқы сабақтан бастаңыз. Келесі модуль тек алдыңғы сабақтың тестіне дұрыс жауап берген соң ашылады.': ['Начните с первого урока. Следующий модуль откроется после правильного ответа на тест предыдущего.', 'Start with the first lesson. The next module unlocks after you pass the previous lesson quiz.'],
    '7 модуль': ['7 модулей', '7 modules'],
    'ҚОЛДАНБАЛЫ ПРАКТИКА': ['ПРАКТИЧЕСКИЕ ЗАДАНИЯ', 'PRACTICAL EXERCISES'],
    'Инвестицияда есептеу не үшін қажет?': ['Зачем нужны расчёты в инвестициях?', 'Why do investment calculations matter?'],
    'Әр құрал нақты бір сұраққа жауап береді: уақыт пен салым капиталға қалай әсер етеді, нәтиже қаншалықты өзгеруі мүмкін, инфляция өсімді азайта ма? Мысалдар оқу мақсатындағы модельдер.': ['Каждый инструмент отвечает на конкретный вопрос: как время и взносы влияют на капитал, насколько изменчив результат и может ли инфляция уменьшить рост. Примеры являются учебными моделями.', 'Each tool answers a specific question: how time and contributions affect capital, how much outcomes may vary, and whether inflation can reduce growth. These are learning models.'],
    'Есептік үлгілер · кепілдік емес': ['Расчётные модели · не гарантия', 'Illustrative models · not guarantees'],
    'ҰЗАҚ МЕРЗІМДІ ӨСІМ': ['ДОЛГОСРОЧНЫЙ РОСТ', 'LONG-TERM GROWTH'],
    'Инвестициядағы күрделі пайыз': ['Сложный процент в инвестициях', 'Compound growth in investing'],
    'Табысты қайта инвестициялаған кезде бастапқы капитал мен тұрақты салым уақыт өте қалай өзгеруі мүмкін екенін есептейді.': ['Показывает, как начальный капитал и регулярные взносы могут меняться со временем при реинвестировании дохода.', 'Shows how initial capital and regular contributions may change over time when returns are reinvested.'],
    'Бастапқы сома': ['Начальная сумма', 'Starting amount'],
    'Айлық салым': ['Ежемесячный взнос', 'Monthly contribution'],
    'Инвестициямен байланысы': ['Связь с инвестициями', 'How it relates to investing'],
    'Ай сайын 25 000 ₸ салып, жылдық болжамды кірісті өзгертсеңіз, өз салымыңыз бен есептік өсімді бөлек салыстырасыз.': ['Внося 25 000 ₸ ежемесячно и меняя предполагаемую годовую доходность, вы можете отдельно сравнить собственные взносы и расчётный рост.', 'Contribute ₸25,000 each month and vary the estimated annual return to compare your contributions with projected growth.'],
    'Калькуляторды ашу': ['Открыть калькулятор', 'Open calculator'],
    'ЫҚТИМАЛ СЦЕНАРИЙЛЕР': ['ВОЗМОЖНЫЕ СЦЕНАРИИ', 'POSSIBLE SCENARIOS'],
    'Портфельдің ықтимал жолдары': ['Возможные траектории портфеля', 'Possible portfolio paths'],
    'Monte Carlo моделі бір нәтиже айтпайды. Болжамды кіріс пен құбылмалылық негізінде әртүрлі ықтимал жолдарды салыстырады.': ['Модель Монте-Карло не даёт единственного прогноза. Она сравнивает возможные траектории на основе предполагаемой доходности и волатильности.', 'Monte Carlo does not give a single forecast. It compares possible paths based on estimated returns and volatility.'],
    'Мүмкін нәтижелер': ['Возможные результаты', 'Possible outcomes'],
    'Жоспарланған мерзім соңындағы капиталдың төменгі, орта және жоғарғы сценарийлерін көріп, белгісіздікті бағалауға көмектеседі.': ['Помогает оценить неопределённость, показывая нижний, средний и верхний сценарии капитала к концу срока.', 'Helps illustrate uncertainty by showing lower, middle, and upper capital scenarios at the end of the planned term.'],
    'ТӘУЕКЕЛ ЖӘНЕ КІРІС': ['РИСК И ДОХОДНОСТЬ', 'RISK AND RETURN'],
    'Кірісті тәуекелмен салыстыру': ['Сравните доходность и риск', 'Compare return and risk'],
    'Күтілетін кірісті құбылмалылықпен бірге қарастырады. Тек жоғары кіріс санын емес, оған байланысты ауытқуды да салыстырады.': ['Рассматривает ожидаемую доходность вместе с волатильностью. Важно оценивать не только доходность, но и связанные с ней колебания.', 'Considers expected return alongside volatility. Compare not just potential return, but also the variability that comes with it.'],
    'Төмен': ['Низкий', 'Low'],
    'Құбылмалылық / тәуекел': ['Волатильность / риск', 'Volatility / risk'],
    'Кіріс ↑': ['Доходность ↑', 'Return ↑'],
    'Модельдік кіріс, стандартты ауытқу, VaR және Sharpe көрсеткіштерін көріп, тәуекелдің бір өлшеммен шектелмейтінін түсінесіз.': ['Изучите модельную доходность, стандартное отклонение, VaR и коэффициент Шарпа, чтобы понять, что риск нельзя измерить одним показателем.', 'Explore modeled return, standard deviation, VaR, and Sharpe to see why risk cannot be described by a single measure.'],
    'САТЫП АЛУ ҚАБІЛЕТІ': ['ПОКУПАТЕЛЬНАЯ СПОСОБНОСТЬ', 'PURCHASING POWER'],
    'Инфляциядан кейінгі нақты кіріс': ['Реальная доходность после инфляции', 'Real return after inflation'],
    'Номиналды өсімді инфляциямен салыстырады. Шоттағы сома өскенімен, ақшаның нақты сатып алу қабілеті азаюы мүмкін.': ['Сравнивает номинальный рост с инфляцией. Баланс может увеличиться, но реальная покупательная способность денег — снизиться.', 'Compares nominal growth with inflation. Your balance may rise while your money’s real purchasing power falls.'],
    'Номиналды': ['Номинальный', 'Nominal'],
    'Нақты': ['Реальный', 'Real'],
    'Мысал: 12% номиналды кіріс пен 8% инфляцияда дәл Fisher формуласы нақты кірісті шамамен 3,70% деп көрсетеді.': ['Пример: при номинальной доходности 12% и инфляции 8% точная формула Фишера даёт реальную доходность около 3,70%.', 'Example: with a 12% nominal return and 8% inflation, the exact Fisher equation gives a real return of about 3.70%.'],
    'Нақты кірісті есептеу': ['Рассчитать реальную доходность', 'Calculate real return'],
    'Өз мақсатыңыз бен қаржылық жағдайыңызға сай оқу сценарийін құрып көріңіз.': ['Создайте учебный сценарий с учётом своей цели и финансового положения.', 'Build a learning scenario based on your goal and financial situation.'],
    'Жеке симуляцияны бастау': ['Начать персональную симуляцию', 'Start personal simulation'],
    'ЖЕКЕ СЦЕНАРИЙ ЕСЕБІ': ['РАСЧЁТ ЛИЧНОГО СЦЕНАРИЯ', 'PERSONAL SCENARIO CALCULATOR'],
    'Қаржылық мақсатыңызды сипаттаңыз': ['Опишите свою финансовую цель', 'Describe your financial goal'],
    'Есеп тек өзіңіз енгізген сандар мен шарттарға сүйенеді; бұл жеке қаржылық кеңес емес.': ['Расчёт основан только на введённых вами числах и условиях; это не персональная финансовая рекомендация.', 'The calculation uses only the numbers and assumptions you enter; it is not personal financial advice.'],
    'Мақсат пен мерзім': ['Цель и срок', 'Goal and timeline'],
    'Алдымен ақшаның не үшін және қашан қажет болатынын белгілеңіз.': ['Сначала укажите, для чего и когда вам понадобятся деньги.', 'First, define what you are saving for and when you will need the money.'],
    'Қаржылық мақсатыңыз': ['Ваша финансовая цель', 'Your financial goal'],
    'Үй немесе баспана': ['Дом или жильё', 'Home or housing'],
    'Ұзақ мерзімді қор': ['Долгосрочные накопления', 'Long-term savings'],
    'Басқа мақсат': ['Другая цель', 'Another goal'],
    'Мақсат сомасы, ₸': ['Сумма цели, ₸', 'Goal amount, ₸'],
    'Мақсатқа дейінгі уақыт, жыл': ['Срок до цели, лет', 'Years until goal'],
    'Қазіргі қаржылық жағдай': ['Текущее финансовое положение', 'Current financial situation'],
    'Тұрақты шығындарыңызды ескеріп, есептеуге қолданатын соманы енгізіңіз.': ['Учтите регулярные расходы и укажите сумму для расчёта.', 'Account for regular expenses and enter the amounts to use in the calculation.'],
    'Бастапқы салымға бөлген қаражат, ₸': ['Средства для первоначального взноса, ₸', 'Amount available for initial investment, ₸'],
    'Ай сайын бөлуге болатын сома, ₸': ['Сумма, доступная для ежемесячного взноса, ₸', 'Amount available to contribute monthly, ₸'],
    'Ай сайынғы негізгі шығын, ₸': ['Основные ежемесячные расходы, ₸', 'Essential monthly expenses, ₸'],
    'Қаржы резерві': ['Финансовый резерв', 'Emergency savings'],
    'Иә, бар': ['Да, есть', 'Yes, I have one'],
    'Әлі жинап жүрмін': ['Ещё коплю', 'Still saving'],
    'Қолда бар резерв, ₸': ['Текущий резерв, ₸', 'Current reserve, ₸'],
    'Белгісіздікке көзқарас': ['Отношение к неопределённости', 'Your approach to uncertainty'],
    'Бұл таңдау тек оқу моделін баптайды, сізге актив ұсынбайды.': ['Этот выбор настраивает только учебную модель и не является рекомендацией актива.', 'This choice only configures the learning model and does not recommend an asset.'],
    'Өзіңіз енгізетін жылдық кіріс болжамы, %': ['Введённая вами оценка годовой доходности, %', 'Your estimated annual return, %'],
    'Өзіңіз енгізетін жылдық құбылмалылық, %': ['Введённая вами оценка годовой волатильности, %', 'Your estimated annual volatility, %'],
    'Салыстыру үшін өзіңіз енгізетін инфляция мөлшері, % / жыл': ['Введённая вами инфляция для сравнения, % в год', 'Your inflation estimate for comparison, % per year'],
    'Бұл мәндер болжам емес, сіз енгізген шарттар. Нәтиже тек осы шарттар бойынша есептеледі және кіріске кепілдік бермейді.': ['Это не прогноз, а заданные вами условия. Результат рассчитывается только по ним и не гарантирует доходность.', 'These are your assumptions, not a forecast. Results use only these assumptions and do not guarantee returns.'],
    'Жалғастыру →': ['Продолжить →', 'Continue →'],
    'Жеке сценарийді есептеу →': ['Рассчитать личный сценарий →', 'Calculate personal scenario →'],
    'График пен иллюстрациялар оқу мақсатында берілген. Нақты актив бағасы немесе инвестициялық ұсыныс емес.': ['Графики и иллюстрации приведены для обучения. Это не реальные цены активов и не инвестиционная рекомендация.', 'Charts and illustrations are for learning only. They are not actual asset prices or investment recommendations.'],
    'FINPATH · RESEARCH': ['FINPATH · АНАЛИТИКА', 'FINPATH · RESEARCH'],
    'Monte Carlo сценарийі · кіріс пен тәуекел · инфляция және нақты табыс': ['Сценарии Монте-Карло · доходность и риск · инфляция и реальная доходность', 'Monte Carlo scenarios · return and risk · inflation and real return'],
    'Айлық салым, ₸': ['Ежемесячный взнос, ₸', 'Monthly contribution, ₸'],
    'Қайта есептеу': ['Пересчитать', 'Recalculate'],
    'тарихи дерек жүктелуде': ['загружаются исторические данные', 'loading historical data'],
    'Нақты дерек жүктелуде...': ['Загружаются актуальные данные...', 'Loading current data...'],
    'Нақты нарық графигі': ['График реального рынка', 'Live market chart'],
    'TradingView · нарық дерегі': ['TradingView · рыночные данные', 'TradingView · market data'],
    'TradingView виджеті жүктелгенше сыртқы графикті ашуға болады.': ['Пока загружается виджет TradingView, можно открыть график на сайте.', 'While the TradingView widget loads, you can open the chart on its website.'],
    'TradingView графигін ашу ↗': ['Открыть график TradingView ↗', 'Open TradingView chart ↗'],
    'Нақты дерек': ['Актуальные данные', 'Live data'],
    'Тарихи қатар жүктелуде': ['Загружается история котировок', 'Loading historical series'],
    'Тарихи орташа жылдық өсім · CAGR': ['Средний исторический годовой рост · CAGR', 'Historical average annual growth · CAGR'],
    'Құбылмалылық · жылдық': ['Волатильность · годовая', 'Volatility · annualized'],
    'Стандартты ауытқу · капиталдан': ['Стандартное отклонение · от капитала', 'Standard deviation · of capital'],
    'VaR 95% · 1 күндік тарихи шығын': ['VaR 95% · исторический убыток за 1 день', 'VaR 95% · historical 1-day loss'],
    'Максималды төмендеу · тарихи жол': ['Максимальная просадка · история', 'Maximum drawdown · historical path'],
    'Sharpe коэффициенті · шартты rf=3%': ['Коэффициент Шарпа · условная rf=3%', 'Sharpe ratio · assumed rf=3%'],
    'Кіріс / құбылмалылық қатынасы': ['Соотношение доходности и волатильности', 'Return / volatility ratio'],
    'Тәуекел деңгейі · модель': ['Уровень риска · модель', 'Risk level · model'],
    'Ұзақ мерзімді талдау жүктелуде...': ['Загружается долгосрочный анализ...', 'Loading long-term analysis...'],
    '01 · МҮМКІН СЦЕНАРИЙЛЕР': ['01 · ВОЗМОЖНЫЕ СЦЕНАРИИ', '01 · POSSIBLE SCENARIOS'],
    'Monte Carlo симуляциясы': ['Симуляция Монте-Карло', 'Monte Carlo simulation'],
    'Кірістілік пен құбылмалылық болжамдарына сүйенген көптеген ықтимал жолдарды салыстырыңыз.': ['Сравните возможные траектории на основе предположений о доходности и волатильности.', 'Compare possible paths based on return and volatility assumptions.'],
    'Толығырақ': ['Подробнее', 'Learn more'],
    'Модель: геометриялық Броун қозғалысы, айлық қадам. Бастапқы капитал, айлық салым, мақсат пен мерзім жоғарыда енгізіледі; кіріс пен құбылмалылықты төменде өзіңіз бересіз. Айлық салым ай соңында қосылады.': ['Модель: геометрическое броуновское движение с месячным шагом. Начальный капитал, взнос, цель и срок задаются выше; доходность и волатильность укажите ниже. Взнос добавляется в конце месяца.', 'Model: geometric Brownian motion with monthly steps. Enter starting capital, contribution, goal, and term above; provide return and volatility below. Contributions are added at month-end.'],
    'ҚАДАМ-БОЙЫНША НҰСҚАУЛЫҚ': ['ПОШАГОВАЯ ИНСТРУКЦИЯ', 'STEP-BY-STEP GUIDE'],
    'Есепті қалай бастаймын?': ['Как начать расчёт?', 'How do I start?'],
    'Бұл есеп бір нақты болашақты айтпайды: енгізген шарттарыңызбен бірнеше ықтимал нәтижені салыстырады.': ['Расчёт не предсказывает единственное будущее: он сравнивает возможные результаты при заданных вами условиях.', 'This calculation does not predict one future. It compares possible outcomes using your assumptions.'],
    'Жоғарыдағы формада': ['В форме выше', 'In the form above'],
    'Кіріс пен ауытқу': ['Доходность и колебания', 'Return and variability'],
    'Өз болжамыңызды енгізіңіз': ['Введите свои предположения', 'Enter your assumptions'],
    'Нәтижелерді салыстыру': ['Сравните результаты', 'Compare outcomes'],
    'Сценарийді іске қосыңыз': ['Запустите сценарий', 'Run the scenario'],
    'Есте сақтаңыз:': ['Помните:', 'Remember:'],
    'құбылмалылық жоғары болса, ықтимал нәтижелердің арасы да кеңейеді. Сынақ саны — модель қайталауларының саны, дәлдік кепілдігі емес.': ['Чем выше волатильность, тем шире диапазон возможных результатов. Число испытаний — количество повторов модели, а не гарантия точности.', 'Higher volatility widens the range of possible outcomes. The trial count is the number of model runs, not a guarantee of accuracy.'],
    'Сценарийге арналған кіріс болжамы, % / жыл': ['Предполагаемая доходность сценария, % в год', 'Scenario return assumption, % / year'],
    'Сценарий саны': ['Количество сценариев', 'Number of scenarios'],
    'Сценарийлерді есептеу': ['Рассчитать сценарии', 'Calculate scenarios'],
    'Бастапқы капитал, айлық салым, мерзім және мақсат мәндері жоғарыдағы өрістерден алынады.': ['Начальный капитал, ежемесячный взнос, срок и цель берутся из полей выше.', 'Starting capital, monthly contribution, term, and goal are taken from the fields above.'],
    '5-процентиль · төмендеу шегі': ['5-й процентиль · нижняя граница', '5th percentile · lower bound'],
    'Медиана · 50-процентиль': ['Медиана · 50-й процентиль', 'Median · 50th percentile'],
    'Орташа нәтиже': ['Средний результат', 'Average outcome'],
    '95-процентиль · жоғарылау шегі': ['95-й процентиль · верхняя граница', '95th percentile · upper bound'],
    'Мақсатқа жету ықтималдығы': ['Вероятность достичь цели', 'Probability of reaching goal'],
    'Салымнан төмен нәтиже ықтималдығы': ['Вероятность результата ниже суммы взносов', 'Probability of ending below contributions'],
    'Соңғы капиталдың таралуы': ['Распределение итогового капитала', 'Distribution of ending capital'],
    'Сценарий нәтижелерінің жиілігі': ['Частота результатов сценариев', 'Frequency of scenario outcomes'],
    '02 · КІРІС ПЕН ТӘУЕКЕЛ': ['02 · ДОХОДНОСТЬ И РИСК', '02 · RETURN AND RISK'],
    'Тәуекел және кірістілік': ['Риск и доходность', 'Risk and return'],
    'Бұл көрсеткіштер таңдалған активтің жүктелген тарихи бағаларынан есептеледі. Болашақ кірісті көрсетпейді.': ['Показатели рассчитываются по загруженным историческим ценам выбранного актива и не показывают будущую доходность.', 'These metrics use the selected asset’s loaded historical prices. They do not indicate future returns.'],
    'Стандартты ауытқу': ['Стандартное отклонение', 'Standard deviation'],
    'Кіріс / құбылмалылық': ['Доходность / волатильность', 'Return / volatility'],
    'Тарихи көрсеткіштер болашақты болжамайды. VaR — тарихи күндік өзгерістерге негізделген бағалау, шығынның кепілді шегі емес.': ['Исторические показатели не предсказывают будущее. VaR оценивается по дневным изменениям в прошлом и не ограничивает возможный убыток.', 'Historical metrics do not predict the future. VaR is based on historical daily changes and is not a guaranteed loss limit.'],
    '03 · ИНФЛЯЦИЯ ӘСЕРІ': ['03 · ВЛИЯНИЕ ИНФЛЯЦИИ', '03 · INFLATION IMPACT'],
    'Фишер теңдеуі': ['Уравнение Фишера', 'Fisher equation'],
    'Инфляцияны есепке алғанда кірістің сатып алу қабілетіне қанша қосатынын көріңіз.': ['Посмотрите, как доходность меняет покупательную способность с учётом инфляции.', 'See how returns affect purchasing power after accounting for inflation.'],
    'Номинал өсім мен нақты өсімді ажыратыңыз': ['Отличайте номинальный рост от реального', 'Distinguish nominal from real growth'],
    'Номинал кіріс': ['Номинальная доходность', 'Nominal return'],
    'Шоттағы пайыздық өсім': ['Процентный рост на счёте', 'Percentage growth in the account'],
    'Инфляция': ['Инфляция', 'Inflation'],
    'Баға өсуінің болжамы': ['Предполагаемый рост цен', 'Estimated price growth'],
    'Нақты кіріс': ['Реальная доходность', 'Real return'],
    'Сатып алу қабілеті': ['Покупательная способность', 'Purchasing power'],
    'Қарапайым тілмен:': ['Проще говоря:', 'In simple terms:'],
    'ақшаңыздың сомасы ғана емес, оған қанша тауар мен қызмет алуға болатыны маңызды. Бастапқы сома мен мерзімді енгізсеңіз, есеп соңғы соманы бүгінгі сатып алу қабілетімен салыстырады.': ['Важно не только количество денег, но и то, сколько товаров и услуг на них можно купить. Укажите начальную сумму и срок, чтобы сравнить итог с сегодняшней покупательной способностью.', 'The amount of money matters less than what it can buy. Enter a starting amount and term to compare the ending balance with today’s purchasing power.'],
    'Номиналдық кіріс, % / жыл': ['Номинальная доходность, % в год', 'Nominal return, % / year'],
    'Дәл теңдеу': ['Точное уравнение', 'Exact equation'],
    'Нақты кіріс · дәл': ['Реальная доходность · точная', 'Real return · exact'],
    'Жуық кіріс · i − π': ['Приближённая доходность · i − π', 'Approximate return · i − π'],
    'Номинал соманың болашақ құны': ['Будущая номинальная сумма', 'Future nominal value'],
    'Сатып алу қабілетімен өлшенген құн': ['Стоимость с учётом покупательной способности', 'Value adjusted for purchasing power'],
    'FinPath KZ · Нарық дерегі қолжетімсіз болса, көрсеткіштер есептелмейді. Сценарий есептері тек пайдаланушы енгізген шарттарға сүйенеді.': ['FinPath KZ · Если рыночные данные недоступны, показатели не рассчитываются. Сценарии основаны только на условиях, введённых пользователем.', 'FinPath KZ · Metrics are unavailable when market data cannot be loaded. Scenarios use only the assumptions entered by the user.'],
    '← Активті зерттеуге оралу': ['← Вернуться к анализу активов', '← Back to asset research'],
    'FINPATH · АКАДЕМИЯ': ['FINPATH · АКАДЕМИЯ', 'FINPATH · ACADEMY'],
    'Көптеген кездейсоқ нарық жолдарын модельдеп, ықтимал нәтижелердің ауқымын зерттеңіз.': ['Смоделируйте множество случайных рыночных траекторий и изучите диапазон возможных результатов.', 'Model many random market paths and explore the range of possible outcomes.'],
    'Әдіс қалай жұмыс істейді?': ['Как работает метод?', 'How does the method work?'],
    'Бір ғана болашақты болжаудың орнына, модель ай сайынғы кірісті кездейсоқ өзгертіп, салымның бірнеше ықтимал жолын есептейді. Әр сынақта капитал болжамды кіріс пен құбылмалылыққа сай өседі немесе азаяды, ал тұрақты салым мерзім соңында қосылады.': ['Вместо одного прогноза модель случайно меняет доходность каждого месяца и рассчитывает несколько возможных траекторий взносов. В каждом испытании капитал растёт или снижается согласно заданной доходности и волатильности, а регулярный взнос добавляется в конце срока.', 'Instead of predicting one future, the model varies monthly returns and calculates multiple possible contribution paths. In each trial, capital rises or falls according to the assumed return and volatility, with regular contributions added at month-end.'],
    'Бастапқы дерек': ['Исходные данные', 'Starting inputs'],
    'Капитал, айлық салым, мерзім, кіріс және құбылмалылық.': ['Капитал, ежемесячный взнос, срок, доходность и волатильность.', 'Capital, monthly contribution, term, return, and volatility.'],
    'Кездейсоқ жол': ['Случайная траектория', 'Random path'],
    'Модель әр айға ықтимал оң не теріс кіріс таңдайды.': ['Модель выбирает возможную положительную или отрицательную доходность для каждого месяца.', 'The model selects a possible positive or negative return for each month.'],
    'Көп қайталау': ['Много повторений', 'Many trials'],
    'Мыңдаған сценарийдің соңғы балансы салыстырылады.': ['Сравниваются итоговые балансы тысяч сценариев.', 'Ending balances from thousands of scenarios are compared.'],
    'Айлық модельдің ықшам түрі': ['Упрощённая месячная модель', 'Simplified monthly model'],
    'Өз сценарийіңді модельде': ['Смоделируйте свой сценарий', 'Model your scenario'],
    'АЛДЫМЕН ТҮСІНІП АЛАЙЫҚ': ['СНАЧАЛА РАЗБЕРЁМСЯ', 'LET’S START WITH THE BASICS'],
    'Әр өріске не жазамын?': ['Что вводить в каждое поле?', 'What should I enter in each field?'],
    'Өз жоспарыңызды енгізіңіз. Бұл — жорамалдарды өзгертіп, нәтижелердің қалай құбылатынын үйренуге арналған модель.': ['Введите свой план. Модель помогает изучить, как изменение предположений влияет на результаты.', 'Enter your plan. This model helps you explore how changing assumptions affects outcomes.'],
    'Бастапқы ақша': ['Начальная сумма', 'Starting amount'],
    'Қазір бар сома': ['Сумма сейчас', 'Amount you have now'],
    'Ай сайын қосатын ақша': ['Сумма ежемесячного взноса', 'Amount added each month'],
    'Жоспарлаған жыл': ['Планируемый срок в годах', 'Planned number of years'],
    'Болжамдар': ['Предположения', 'Assumptions'],
    'Кіріс пен құбылмалылық': ['Доходность и волатильность', 'Return and volatility'],
    'Нәтижені оқу:': ['Как читать результат:', 'How to read the results:'],
    'медиана — орталық сценарий; 5 және 95-процентильдер — төменгі және жоғарғы ықтимал ауқым. График әр нәтижеге қанша сценарий түскенін көрсетеді.': ['медиана — центральный сценарий; 5-й и 95-й процентили показывают нижний и верхний диапазон. График показывает частоту каждого результата.', 'the median is the middle scenario; the 5th and 95th percentiles show the lower and upper ranges. The chart shows how often each outcome occurred.'],
    'Көп ықтимал жол': ['Множество возможных траекторий', 'Many possible paths'],
    'Симуляцияны іске қосу': ['Запустить симуляцию', 'Run simulation'],
    'Орташа': ['Среднее', 'Average'],
    'Соңғы капитал сценарийлер бойынша': ['Итоговый капитал по сценариям', 'Ending capital by scenario'],
    'Есепті іске қосыңыз': ['Запустите расчёт', 'Run the calculation'],
    'Оқу симуляциясы: нақты тарихи баға, комиссия, салық және нарық шектеулері модельденбейді. Кездейсоқ сандардан нәтижелер әр іске қосқанда өзгеруі мүмкін.': ['Учебная симуляция: реальные исторические цены, комиссии, налоги и ограничения рынка не моделируются. Результаты могут меняться при каждом запуске из-за случайных чисел.', 'Learning simulation: actual historical prices, fees, taxes, and market constraints are not modeled. Randomness may cause results to differ each time.'],
    'Күтілетін кірісті оның белгісіздігімен бірге қарастырыңыз.': ['Рассматривайте ожидаемую доходность вместе с её неопределённостью.', 'Consider expected returns together with their uncertainty.'],
    'Көрсеткіштер нені білдіреді?': ['Что означают показатели?', 'What do the metrics mean?'],
    'Күтілетін кіріс — модель немесе болжам пайдаланатын орташа пайыз. Құбылмалылық кірістің осы орташа мәннен қаншалықты ауытқуы мүмкін екенін сипаттайды. Кірістілігі жоғары сценарийдің тәуекелі де жоғары болуы мүмкін.': ['Ожидаемая доходность — средний процент, используемый моделью или прогнозом. Волатильность показывает, насколько доходность может отклоняться от среднего значения. У сценария с более высокой доходностью может быть и более высокий риск.', 'Expected return is the average rate used by a model or forecast. Volatility describes how much returns may vary from that average. A higher-return scenario may also carry higher risk.'],
    'Төмен тәуекел': ['Низкий риск', 'Lower risk'],
    'Жоғары тәуекел →': ['Высокий риск →', 'Higher risk →'],
    '↑ кіріс': ['↑ доходность', '↑ return'],
    'Енгізілген мәндер': ['Введённые значения', 'Entered values'],
    'Өз кіріс пен құбылмалылық мәндерін енгізгенде ғана нүкте көрсетіледі.': ['Точка появится только после ввода доходности и волатильности.', 'A point appears only after you enter return and volatility.'],
    'Капитал × жылдық құбылмалылық — бір жылдық ақшалай ауытқу масштабы.': ['Капитал × годовая волатильность — масштаб денежного колебания за год.', 'Capital × annual volatility is the scale of potential one-year monetary variation.'],
    'VaR 95% · модель': ['VaR 95% · модель', 'VaR 95% · model'],
    'Қалыпты үлестірім жорамалымен, бір күндік ықтимал шығын шегінің жуық бағасы. Ең жаман шығынды шектемейді.': ['При предположении нормального распределения — приблизительная оценка возможного дневного убытка. Не ограничивает максимальный убыток.', 'An approximate estimate of potential one-day loss assuming a normal distribution. It does not cap the worst possible loss.'],
    'Sharpe коэффициенті': ['Коэффициент Шарпа', 'Sharpe ratio'],
    '(Күтілетін кіріс − тәуекелсіз мөлшерлеме) ÷ құбылмалылық. Модельдік кірісті тәуекелмен салыстырады.': ['(Ожидаемая доходность − безрисковая ставка) ÷ волатильность. Сопоставляет модельную доходность с риском.', '(Expected return − risk-free rate) ÷ volatility. Relates modeled return to risk.'],
    'Максималды төмендеу': ['Максимальная просадка', 'Maximum drawdown'],
    'Портфельдің шыңынан түбіне дейінгі құлдырау; дерек жолына тәуелді және болашақты кепілдемейді.': ['Падение портфеля от пика до минимума; зависит от ряда данных и не гарантирует будущих результатов.', 'The decline from a portfolio peak to a trough; it depends on the data path and says nothing certain about the future.'],
    'Кіріс пен тәуекелді салыстыр': ['Сравните доходность и риск', 'Compare return and risk'],
    'Инвестиция сомасы, ₸': ['Сумма инвестиций, ₸', 'Investment amount, ₸'],
    'Салыстыру мөлшерлемесі, %': ['Ставка для сравнения, %', 'Comparison rate, %'],
    'Күтілетін жыл соңындағы сома*': ['Ожидаемая сумма в конце года*', 'Expected amount at year-end*'],
    'Стандартты ауытқу масштабы': ['Масштаб стандартного отклонения', 'Standard deviation scale'],
    'VaR 95% · бір күндік жуықтау': ['VaR 95% · приблизительная оценка за день', 'VaR 95% · approximate one-day estimate'],
    '*Күтілетін мән — нақты нәтиже емес. VaR формуласы нормал үлестірімге сүйенген жуық оқу бағасы. Көрсетілген тәуекел өлшемдері шығынға кепілдік шек қоймайды.': ['*Ожидаемое значение — не фактический результат. VaR — приблизительная учебная оценка на основе нормального распределения. Показатели риска не устанавливают гарантированный предел убытка.', '*Expected value is not an actual outcome. VaR is an approximate learning estimate based on a normal distribution. The risk metrics shown do not guarantee a maximum loss.'],
    'Инфляцияны ескеріп, ақшаңыздың нақты сатып алу қабілеті қалай өзгеретінін түсініңіз.': ['Узнайте, как инфляция меняет реальную покупательную способность ваших денег.', 'Learn how inflation changes your money’s real purchasing power.'],
    'Номинал табыс пен нақты табыстың айырмасы': ['Разница между номинальной и реальной доходностью', 'Nominal return versus real return'],
    'Номинал табыс — шотыңыздағы ақшаның пайыздық өсімі. Нақты табыс — инфляцияны есептегеннен кейінгі сатып алу қабілетінің өсімі. Баға деңгейі кірістен жылдам өссе, ақша сомасы артса да сатып алу қабілеті азаюы мүмкін.': ['Номинальная доходность — процентный рост суммы на счёте. Реальная доходность показывает рост покупательной способности после учёта инфляции. Если цены растут быстрее доходности, сумма может увеличиться, а покупательная способность — снизиться.', 'Nominal return is the percentage increase in your account balance. Real return measures purchasing-power growth after inflation. If prices rise faster than returns, your balance may grow while purchasing power falls.'],
    'Дәл байланыс': ['Точная зависимость', 'Exact relationship'],
    'Нақты кіріс: r = (1 + i) ÷ (1 + π) − 1': ['Реальная доходность: r = (1 + i) ÷ (1 + π) − 1', 'Real return: r = (1 + i) ÷ (1 + π) − 1'],
    'i — номиналдық кіріс · r — нақты кіріс · π — инфляция': ['i — номинальная доходность · r — реальная доходность · π — инфляция', 'i — nominal return · r — real return · π — inflation'],
    'Жуық байланыс: r ≈ i − π. Дәл нәтиже әрқашан r = (1 + i) ÷ (1 + π) − 1 формуласымен есептеледі.': ['Приближённо: r ≈ i − π. Точный результат всегда рассчитывается по формуле r = (1 + i) ÷ (1 + π) − 1.', 'Approximation: r ≈ i − π. The exact result is calculated using r = (1 + i) ÷ (1 + π) − 1.'],
    'Сатып алу қабілетін бақыла': ['Оцените покупательную способность', 'Explore purchasing power'],
    'Сандарды ретімен енгізіңіз': ['Введите данные по порядку', 'Enter the values in order'],
    'Фишер теңдеуі номинал өсімнің ішінен инфляция әсерін бөліп, ақшаның нақты сатып алу қабілетін есептейді.': ['Уравнение Фишера учитывает влияние инфляции и рассчитывает реальную покупательную способность денег.', 'The Fisher equation accounts for inflation to calculate the real purchasing power of money.'],
    'Қазір бар ақша': ['Сумма сейчас', 'Money available now'],
    'Екі пайыз': ['Две процентные ставки', 'Two rates'],
    'Кіріс пен инфляция': ['Доходность и инфляция', 'Return and inflation'],
    'Толық жыл саны': ['Количество полных лет', 'Number of full years'],
    'Нәтижені салыстыр': ['Сравните результат', 'Compare the result'],
    'Шоттағы сома vs. бүгінгі құн': ['Сумма на счёте и стоимость сегодня', 'Account balance vs. value in today’s money'],
    'инфляция кірістен жоғары болса, шоттағы теңге көбейген күннің өзінде сатып алу қабілеті төмендеуі мүмкін.': ['если инфляция выше доходности, покупательная способность может снизиться, даже если сумма на счёте выросла.', 'if inflation exceeds returns, purchasing power may fall even when your account balance increases.'],
    'Номинал шоттағы сома': ['Номинальная сумма на счёте', 'Nominal account balance'],
    'Бүгінгі сатып алу қабілеті': ['Покупательная способность сегодня', 'Purchasing power today'],
    'Уақыт өте сатып алу қабілеті': ['Покупательная способность со временем', 'Purchasing power over time'],
    'Бүгінгі теңгемен көрсетілген': ['В тенге сегодняшнего дня', 'Shown in today’s tenge'],
    'Номинал сома': ['Номинальная сумма', 'Nominal amount'],
    'Нақты сатып алу қабілеті': ['Реальная покупательная способность', 'Real purchasing power'],
    'Бұл есеп тұрақты жылдық мөлшерлемелерді болжайды; салық, комиссия және инфляцияның жыл сайын өзгеруі ескерілмейді. Оқу мақсатына арналған, инвестициялық кеңес емес.': ['Расчёт предполагает постоянные годовые ставки; налоги, комиссии и ежегодное изменение инфляции не учитываются. Только для обучения, не является инвестиционной рекомендацией.', 'This calculation assumes constant annual rates and excludes taxes, fees, and changes in inflation. For learning only; not investment advice.'],
    'FINPATH · ЖЕКЕ ПАНЕЛЬ': ['FINPATH · ЛИЧНЫЙ КАБИНЕТ', 'FINPATH · PERSONAL DASHBOARD'],
    'FINPATH · PORTFOLIO': ['FINPATH · ПОРТФЕЛЬ', 'FINPATH · PORTFOLIO'],
    'FINPATH · PROFILE': ['FINPATH · ПРОФИЛЬ', 'FINPATH · PROFILE'],
    'FINPATH · MARKET BRIEFING · 11.11.2026': ['FINPATH · ОБЗОР РЫНКА · 11.11.2026', 'FINPATH · MARKET BRIEFING · 11.11.2026'],
    '10 компания · 11.11.2026': ['10 компаний · 11.11.2026', '10 companies · 11.11.2026'],
    'Активті зерттеуге өту →': ['Перейти к анализу активов →', 'Go to asset research →'],
    'Күрделі пайыз калькуляторы': ['Калькулятор сложного процента', 'Compound growth calculator'],
    'Бұл калькуляторды қалай пайдалану керек?': ['Как пользоваться калькулятором?', 'How do I use this calculator?'],
    'Бастапқы капиталға қазір салатын соманы, ай сайынғы салымға тұрақты түрде қоса алатын ақшаңызды, жылдық пайызға болжамды орташа кірісті және мерзімді жазыңыз. «Есептеу» батырмасын басқанда, ай сайынғы салым мен сол уақытқа дейін жиналған өсім қайтадан капиталға қосылып есептеледі.': ['Укажите начальную сумму, регулярный ежемесячный взнос, предполагаемую среднюю годовую доходность и срок. После нажатия «Рассчитать» ежемесячные взносы и накопленный рост снова включаются в капитал.', 'Enter your starting amount, regular monthly contribution, estimated average annual return, and term. When you select Calculate, monthly contributions and accumulated growth are added back into the capital.'],
    'Қазір бар соманы енгізіңіз.': ['Введите сумму, которая есть сейчас.', 'Enter the amount you have now.'],
    'Әр айдағы салымды жазыңыз.': ['Укажите ежемесячный взнос.', 'Enter your monthly contribution.'],
    'Кірістілік пен мерзімді таңдаңыз.': ['Укажите доходность и срок.', 'Choose a return assumption and term.'],
    'Нәтижені мақсат сомасымен салыстырыңыз.': ['Сравните результат с суммой цели.', 'Compare the result with your goal amount.'],
    'Формула оқу үлгісі ретінде қолданылады: бастапқы капитал + ай сайынғы салым + қайта инвестицияланған өсім. Нәтиже кепілдік емес; нақты инвестицияда баға ауытқуы, комиссия, салық және инфляция болуы мүмкін.': ['Формула используется как учебная модель: начальный капитал + ежемесячные взносы + реинвестированный рост. Результат не гарантирован; реальные инвестиции могут включать колебания цен, комиссии, налоги и инфляцию.', 'The formula is a learning model: starting capital + monthly contributions + reinvested growth. Results are not guaranteed; real investments may involve price changes, fees, taxes, and inflation.'],
    '«Нақты тарихпен есептеу» акция бағасының тарихи өзгерісін және әр ай сайын қосылған ақшаны бірге есептейді.': ['«Рассчитать по истории» учитывает исторические изменения цены акции и деньги, добавляемые каждый месяц.', '“Calculate using history” combines historical share-price changes with money added each month.'],
    '8% жылдық модель · ай сайын капиталдандыру': ['Модель 8% годовых · ежемесячная капитализация', '8% annual model · monthly compounding'],
    'Бастапқы сома өседі, ай сайынғы салым қосылады, өсім қайта капиталға қосылады.': ['Начальная сумма растёт, ежемесячный взнос добавляется, а прирост снова включается в капитал.', 'The starting amount grows, monthly contributions are added, and growth is reinvested.'],
    'Есеп жылдық пайызды 12-ге бөліп, ай сайын капиталдандырумен жасалады. Айлық салым ай соңында қосылады. Бұл тұрақты мөлшерлемеге негізделген оқу симуляциясы; комиссия, салық және инвестициялық тәуекел есепке алынбаған.': ['Расчёт использует годовую ставку, разделённую на 12, с ежемесячной капитализацией. Взнос добавляется в конце месяца. Это учебная симуляция с постоянной ставкой, без учёта комиссий, налогов и инвестиционного риска.', 'The calculation divides the annual rate by 12 and compounds monthly, adding contributions at month-end. This learning simulation assumes a constant rate and excludes fees, taxes, and investment risk.'],
    'Акция санын және соңғы көрген нарық бағасын қолмен енгізіңіз. Бұл мәндер автоматты жаңартылмайды. Теңгемен бағалау үшін USD/KZT бағамын портфельдің жоғары жағында енгізіңіз.': ['Введите количество акций и последнюю известную рыночную цену вручную. Эти значения не обновляются автоматически. Чтобы оценить стоимость в тенге, укажите курс USD/KZT в верхней части портфеля.', 'Enter the share quantity and the latest market price you have seen. These values do not update automatically. Enter the USD/KZT rate at the top of the portfolio to estimate values in tenge.'],
    'Мақсаттар навигаторы': ['Навигатор целей', 'Goal navigator'],
    'Брокер': ['Брокер', 'Broker'],
    'Инвестицияны': ['Инвестирование', 'Investing'],
    '0 / 7 сабақ': ['0 / 7 уроков', '0 / 7 lessons'],
    'Уақыт': ['Время', 'Time'],
    'Monte Carlo ашу': ['Открыть Монте-Карло', 'Open Monte Carlo'],
    'Тәуекел есебін ашу': ['Открыть расчёт риска', 'Open risk calculator'],
    'Мақсат, ₸': ['Цель, ₸', 'Goal, ₸'],
    '510 px': ['510 px', '510 px'],
    'Нақты тарихи дерек жүктелуде...': ['Загружаются фактические исторические данные...', 'Loading actual historical data...'],
    'Құбылмалылық, % / жыл': ['Волатильность, % в год', 'Volatility, % / year'],
    'Monte Carlo болашақты болжамайды. Нәтиже енгізілген болжамдарға және кездейсоқ сценарийлерге тәуелді; бұл инвестициялық кеңес емес.': ['Модель Монте-Карло не предсказывает будущее. Результат зависит от введённых предположений и случайных сценариев; это не инвестиционная рекомендация.', 'Monte Carlo does not predict the future. Results depend on your assumptions and random scenarios; this is not investment advice.'],
    'Sharpe': ['Шарп', 'Sharpe'],
    '(тарихи өсім − 3% шартты салыстыру мөлшерлемесі) ÷ құбылмалылық': ['(исторический рост − условная ставка сравнения 3%) ÷ волатильность', '(historical growth − assumed 3% comparison rate) ÷ volatility'],
    'бастапқы капитал × жылдық құбылмалылық': ['начальный капитал × годовая волатильность', 'starting capital × annual volatility'],
    'күтілетін жылдық кіріс ÷ жылдық құбылмалылық; классикалық тәуекел/пайда болжамы емес': ['ожидаемая годовая доходность ÷ годовая волатильность; это не классический прогноз риска/доходности', 'expected annual return ÷ annual volatility; not a conventional risk/reward forecast'],
    'Инфляция, % / жыл': ['Инфляция, % в год', 'Inflation, % / year'],
    'Нақты кіріс теріс болса, номинал сома өскенімен сатып алу қабілеті төмендеуі мүмкін. Бұл есепте салық пен комиссия есептелмейді.': ['При отрицательной реальной доходности покупательная способность может снизиться, даже если номинальная сумма выросла. Налоги и комиссии не учитываются.', 'If real return is negative, purchasing power may fall even when the nominal amount rises. Taxes and fees are not included.'],
    '1 + i = (1 + r)(1 + π)': ['1 + i = (1 + r)(1 + π)', '1 + i = (1 + r)(1 + π)'],
    '5-процентиль': ['5-й процентиль', '5th percentile'],
    'Медиана': ['Медиана', 'Median'],
    '95-процентиль': ['95-й процентиль', '95th percentile'],
    'ИНТЕРАКТИВТІ МЫСАЛ': ['ИНТЕРАКТИВНЫЙ ПРИМЕР', 'INTERACTIVE EXAMPLE'],
    'Мерзім': ['Срок', 'Term'],
    'Өзіңіз енгізетін кіріс болжамы, % / жыл': ['Введённая вами оценка доходности, % в год', 'Your return assumption, % / year'],
    'Өзіңіз енгізетін құбылмалылық, % / жыл': ['Введённая вами оценка волатильности, % в год', 'Your volatility assumption, % / year'],
    'FinPath KZ кіріспесі': ['Введение в FinPath KZ', 'FinPath KZ introduction'],
    'Қаржы мақсатына бағытталған оқу жолының көрінісі': ['Иллюстрация учебного пути к финансовой цели', 'Illustration of a learning path toward a financial goal'],
    '2 қадамның 1-і': ['Шаг 1 из 2', 'Step 1 of 2'],
    '2 қадамның 2-і': ['Шаг 2 из 2', 'Step 2 of 2'],
    'Мысалы: бюджетімді бақылауды үйрену немесе үйге ақша жинауды жоспарлау': ['Например: научиться контролировать бюджет или копить на жильё', 'For example: learn to track my budget or save for a home'],
    'Мысалы, Айдана': ['Например, Айдана', 'For example, Aidana'],
    'Мысалы, aidana_01': ['Например, aidana_01', 'For example, aidana_01'],
    'Кемінде 10 таңба': ['Не менее 10 символов', 'At least 10 characters'],
    'Негізгі бөлімдер': ['Основные разделы', 'Main sections'],
    'Ассистент бөлімдері': ['Разделы помощника', 'Assistant sections'],
    'Жеке капитал': ['Личный капитал', 'Personal capital'],
    'Портфель активтерінің үлестік диаграммасы': ['Диаграмма распределения активов портфеля', 'Portfolio asset allocation chart'],
    'Портфель жиынтығы': ['Сводка портфеля', 'Portfolio summary'],
    'Қолмен енгізіңіз': ['Введите вручную', 'Enter manually'],
    'Бағаны енгізіңіз': ['Введите цену', 'Enter a price'],
    'Санын енгізіңіз': ['Введите количество', 'Enter a quantity'],
    'Мысалы: Саяхатқа қаражат': ['Например: накопления на путешествие', 'For example: travel savings'],
    'Күрделі пайыз арқылы капиталдың жылдар бойынша өсу графигі': ['График роста капитала по годам со сложным процентом', 'Chart of compound growth in capital over time'],
    'Мақсаттар бойынша енгізілген сомалардың баған диаграммасы': ['Столбчатая диаграмма сумм по целям', 'Bar chart of amounts by goal'],
    'Жаңалықтарды сүзу': ['Фильтр новостей', 'Filter news'],
    'Оқу бағыттары': ['Направления обучения', 'Learning paths'],
    'Қаржы тақырыбындағы сәндік иллюстрация': ['Декоративная иллюстрация на финансовую тему', 'Decorative finance-themed illustration'],
    'Уақыт өте өзгеретін түсіндірмелік график': ['Иллюстративный график изменений со временем', 'Illustrative chart of change over time'],
    'Инвестицияның уақыт өте өсуін түсіндіретін иллюстрация': ['Иллюстрация роста инвестиций со временем', 'Illustration of investment growth over time'],
    'Трейдинг академиясы жалпы инвестиция курсын аяқтағаннан кейін ашылады': ['Академия трейдинга откроется после завершения курса «Основы инвестирования»', 'Trading Academy opens after completing the Investing Basics course'],
    'Қаржылық жоспарлау иллюстрациясы': ['Иллюстрация финансового планирования', 'Financial planning illustration'],
    'Қаржылық сауаттылық негіздері жақында ашылады': ['Основы финансовой грамотности скоро откроются', 'Financial Literacy Foundations will open soon'],
    'Әр сабақтың оқу құрылымы': ['Структура каждого урока', 'Structure of each lesson'],
    'Инвестиция курсының орындалуы': ['Прогресс курса по инвестированию', 'Investing course progress'],
    'Мысалы: қандай мақсатқа, шамамен қашанға дейін ақша жинағым келеді?': ['Например: на какую цель и к какому сроку я хочу накопить?', 'For example: what am I saving for, and by when?'],
    'Қандай ой есте қалды? Нені әлі зерттеуім керек?': ['Какая мысль запомнилась? Что мне ещё нужно изучить?', 'What stood out? What do I still need to learn?'],
    'Бастапқы капитал мен айлық салым уақыт өте ықтимал капиталды құрайды': ['Начальный капитал и ежемесячный взнос формируют возможный капитал со временем', 'Starting capital and monthly contributions can build capital over time'],
    'Күрделі пайыз калькуляторын ашу': ['Открыть калькулятор сложного процента', 'Open compound growth calculator'],
    'Бір капиталдың бірнеше ықтимал өсу және төмендеу сценарийлері': ['Несколько возможных сценариев роста и снижения капитала', 'Several possible capital growth and decline scenarios'],
    'Көрнекі диаграммада күтілетін кіріс пен тәуекел деңгейлері салыстырылған': ['На диаграмме сопоставлены ожидаемая доходность и уровни риска', 'Chart comparing expected returns and risk levels'],
    'Он екі пайыз номиналды кіріс пен сегіз пайыз инфляцияның салыстыруы': ['Сравнение номинальной доходности 12% и инфляции 8%', 'Comparison of a 12% nominal return with 8% inflation'],
    'Симуляцияны жабу': ['Закрыть симуляцию', 'Close simulation'],
    'Симуляция қадамы': ['Шаг симуляции', 'Simulation step'],
    'График өлшемін өзгерту': ['Изменить размер графика', 'Change chart size'],
    'Графикті кішірейту': ['Уменьшить график', 'Make chart smaller'],
    'Кішірейту': ['Уменьшить', 'Decrease'],
    'Графикті үлкейту': ['Увеличить график', 'Make chart larger'],
    'Үлкейту': ['Увеличить', 'Increase'],
    'TradingView нақты нарық графигі': ['График реального рынка TradingView', 'TradingView live market chart'],
    'Активтің нақты тарихи бағаларының графигі': ['График фактических исторических цен актива', 'Chart of actual historical asset prices'],
    'Monte Carlo есептеу нұсқаулығы': ['Инструкция по расчёту Монте-Карло', 'Monte Carlo calculation guide'],
    'Мақсат пен мерзім, болжамдар, сценарий нәтижесі': ['Цель и срок, предположения, результат сценария', 'Goal and timeline, assumptions, scenario outcome'],
    'Monte Carlo сценарийлерінің соңғы капитал бойынша таралу графигі': ['График распределения итогового капитала по сценариям Монте-Карло', 'Monte Carlo distribution of ending capital'],
    'Фишер теңдеуі есептеу нұсқаулығы': ['Инструкция по расчёту уравнения Фишера', 'Fisher equation calculation guide'],
    'Monte Carlo симуляциясының қадамдары': ['Шаги симуляции Монте-Карло', 'Monte Carlo simulation steps'],
    'Monte Carlo соңғы капитал сценарийлерінің таралу гистограммасы': ['Гистограмма распределения итогового капитала в сценариях Монте-Карло', 'Histogram of ending capital across Monte Carlo scenarios'],
    'Күтілетін кіріс пен құбылмалылықтың салыстырмалы диаграммасы': ['Диаграмма сопоставления ожидаемой доходности и волатильности', 'Chart comparing expected return and volatility'],
    'Фишер теңдеуінің сандық мысалы': ['Числовой пример уравнения Фишера', 'Numerical example of the Fisher equation'],
    'Фишер калькуляторын толтыру нұсқаулығы': ['Инструкция по заполнению калькулятора Фишера', 'How to use the Fisher calculator'],
    'Инфляцияны ескерген ақша құнының жылдар бойынша диаграммасы': ['График стоимости денег по годам с учётом инфляции', 'Chart of inflation-adjusted money value over time'],
    'FinPath AI чаты': ['Чат FinPath AI', 'FinPath AI chat'],
    'Дайын сұрақтар': ['Готовые вопросы', 'Suggested questions'],
    'Терезені жабу': ['Закрыть окно', 'Close window'],
    'Мысалы: күрделі пайыз деген не?': ['Например: что такое сложный процент?', 'For example: what is compound interest?']
  };
  const lessonPhraseTranslations = {
    'Инвестиция негіздері': ['Основы инвестирования', 'Investing basics'],
    'Жинақ, инфляция, тәуекел және кірістіліктің байланысын түсін.': ['Разберитесь, как связаны накопления, инфляция, риск и доходность.', 'Understand how savings, inflation, risk, and returns are connected.'],
    'Инвестиция деген не?': ['Что такое инвестирование?', 'What is investing?'],
    'Ақша жинау және инфляция': ['Накопления и инфляция', 'Saving and inflation'],
    'Тәуекел мен кіріс': ['Риск и доходность', 'Risk and return'],
    'Ақша неге уақыт өте құнын жоғалтады?': ['Почему деньги со временем теряют ценность?', 'Why does money lose value over time?'],
    'Инвестиция — болашақта құн немесе кіріс алу мақсатымен қаражатты активке орналастыру. Ақшаны жай сақтау инфляция кезінде оның сатып алу қабілетін төмендетуі мүмкін.': ['Инвестирование — размещение средств в активе с целью получить стоимость или доход в будущем. При инфляции простое хранение денег может снизить их покупательную способность.', 'Investing means placing money in an asset to seek future value or income. During inflation, simply holding cash may reduce its purchasing power.'],
    'тауарлар мен қызметтердің орташа бағасының өсуі': ['рост среднего уровня цен на товары и услуги', 'an increase in the average prices of goods and services'],
    'инфляциядан кейінгі сатып алу қабілетінің өзгерісі': ['изменение покупательной способности после учёта инфляции', 'the change in purchasing power after inflation'],
    'Мысалы, 100 000 ₸ жылына 8% өссе, ал инфляция 6% болса, нақты өсім шамамен 1,9% болады. Бұл — тек есептік мысал.': ['Например, если 100 000 ₸ вырастут на 8% за год при инфляции 6%, реальный рост составит около 1,9%. Это только расчётный пример.', 'For example, if ₸100,000 grows by 8% in a year while inflation is 6%, real growth is about 1.9%. This is only an illustration.'],
    'Инвестицияның нақты кірісін бағалағанда нені ескеру керек?': ['Что учитывать при оценке реальной доходности инвестиций?', 'What should you consider when assessing real investment returns?'],
    'Тек бастапқы салымды': ['Только первоначальный взнос', 'Only the initial contribution'],
    'Инфляцияны да': ['Также инфляцию', 'Inflation as well'],
    'Актив атауын ғана': ['Только название актива', 'Only the asset name'],
    'Дұрыс. Номиналды кірістілікті инфляциямен салыстыру ақшаның сатып алу қабілеті қалай өзгергенін көрсетеді.': ['Верно. Сравнение номинальной доходности с инфляцией показывает, как изменилась покупательная способность денег.', 'Correct. Comparing nominal returns with inflation shows how purchasing power changed.'],
    'Инвестицияның мақсаты неде?': ['Какова цель инвестирования?', 'What is the purpose of investing?'],
    'Инвестиция — ақшаңызды белгілі бір мерзімге активке орналастыру. Адамдар оны ұзақ мерзімді мақсатына жету, капиталын өсіру немесе ықтимал кіріс алу үшін қарастырады. Алдымен мақсат, мерзім және осы ақша қажет болатын уақытты анықтаған дұрыс.': ['Инвестирование — размещение денег в активе на определённый срок. Его рассматривают для достижения долгосрочных целей, роста капитала или получения потенциального дохода. Сначала определите цель, срок и когда понадобятся деньги.', 'Investing means placing money in an asset for a period of time. People may do so to pursue long-term goals, grow capital, or seek potential income. First define the goal, timeline, and when you may need the money.'],
    'Жинақ пен инвестицияны шатастырмаңыз': ['Не путайте накопления и инвестиции', 'Do not confuse savings with investing'],
    'Қаржы резерві күтпеген шығындарға арналған және қолжетімді болуы керек. Инвестиция құны өсуі де, төмендеуі де мүмкін, сондықтан күнделікті қажет ақшаға қысқа мерзімді тәуекел қабылдау орынды болмауы мүмкін.': ['Финансовый резерв предназначен для непредвиденных расходов и должен быть доступен. Стоимость инвестиций может расти и падать, поэтому краткосрочный риск для денег на повседневные нужды может быть неуместен.', 'An emergency reserve is for unexpected expenses and should remain accessible. Investments can rise or fall, so taking short-term risk with money needed for daily expenses may not be appropriate.'],
    'Номиналды және нақты кіріс': ['Номинальная и реальная доходность', 'Nominal and real returns'],
    'Номиналды кіріс шоттағы соманың қаншаға өзгергенін көрсетеді. Нақты кіріс инфляцияны ескеріп, сатып алу қабілетінің өзгерісін жуықтайды. Нақты байланыс: (1 + номиналды кіріс) / (1 + инфляция) − 1. Мысалы, 8% кіріс және 6% инфляция кезінде нақты кіріс шамамен 1,9% болады.': ['Номинальная доходность показывает изменение суммы на счёте. Реальная доходность приблизительно отражает изменение покупательной способности с учётом инфляции. Точная связь: (1 + номинальная доходность) / (1 + инфляция) − 1. При доходности 8% и инфляции 6% реальная доходность составит около 1,9%.', 'Nominal return shows how the account balance changed. Real return approximates the change in purchasing power after inflation. The exact relationship is (1 + nominal return) / (1 + inflation) − 1. With an 8% return and 6% inflation, real return is about 1.9%.'],
    'Тәуекел мен уақыт': ['Риск и временной горизонт', 'Risk and time horizon'],
    'Кірістің өсу мүмкіндігімен бірге белгісіздік те болады: нарық бағасы ауытқиды, компанияның жағдайы өзгеруі мүмкін. Уақыт көкжиегі мен шығынды көтере алу қабілеті бірдей емес; әр адам оларды жеке бағалауы қажет.': ['Возможность получить доход сопровождается неопределённостью: рыночные цены колеблются, а положение компании может измениться. Горизонт инвестирования и способность переносить убытки индивидуальны — оцените их отдельно.', 'Potential returns come with uncertainty: market prices fluctuate and a company’s situation may change. Time horizon and ability to withstand losses differ for each person and should be assessed individually.'],
    'Инфляция сатып алу қабілетіне қалай әсер етеді?': ['Как инфляция влияет на покупательную способность?', 'How does inflation affect purchasing power?'],
    'Инфляция жылына 6% болса, 10 жылдан кейін 100 000 ₸ бүгінгі шамамен 55 800 ₸-ге ғана тең болады.': ['При инфляции 6% в год через 10 лет 100 000 ₸ будут равны примерно 55 800 ₸ сегодняшних денег.', 'At 6% annual inflation, ₸100,000 will be worth only about ₸55,800 in today\'s money after 10 years.'],
    'Мақсат пен мерзімді ақша салудан бұрын анықтаңыз.': ['Определите цель и срок до вложения денег.', 'Set a goal and timeline before investing.'],
    'Номиналды өсімді инфляциямен салыстырыңыз.': ['Сравнивайте номинальный рост с инфляцией.', 'Compare nominal growth with inflation.'],
    'Инвестициялық актив құны төмендеуі мүмкін екенін ескеріңіз.': ['Учитывайте, что стоимость инвестиционного актива может снизиться.', 'Remember that an investment asset can lose value.'],
    'Ойлануға арналған тапсырма': ['Задание для размышления', 'Reflection exercise'],
    '100 000 ₸ бір жылда 8% өсті делік. Инфляция 6% болса, тек номиналды өсімге қарап сатып алу қабілеті де 8% артты деп айтуға бола ма?': ['Предположим, 100 000 ₸ выросли за год на 8%. При инфляции 6% можно ли заключить только по номинальному росту, что покупательная способность тоже выросла на 8%?', 'Suppose ₸100,000 grows by 8% in a year. With 6% inflation, can you conclude from nominal growth alone that purchasing power also rose by 8%?'],
    'Мақсатты шешімге айналдыру': ['Превратите цель в план действий', 'Turn a goal into a plan'],
    'Мақсат сомасын, оған дейінгі уақытты және жолда ақша қажет болуы мүмкін жағдайларды бөлек жазыңыз. Номиналды өсімнен кейін комиссия мен инфляцияны есептеңіз: мысалы, 8% кіріс пен 6% инфляция нақты сатып алу қабілетін шамамен 1,9% арттырады. Бұл есепте салық, комиссия және нақты кірістің тұрақсыздығы кірмеген; сондықтан бір ғана болжамға сүйенбей, бірнеше жағдайды салыстырыңыз.': ['Отдельно запишите сумму цели, срок и ситуации, когда деньги могут понадобиться раньше. После номинального роста учтите комиссии и инфляцию: при доходности 8% и инфляции 6% покупательная способность вырастет примерно на 1,9%. Налоги, комиссии и изменчивость доходности здесь не учтены — сравните несколько сценариев.', 'Write down the target amount, timeline, and situations where you may need the money sooner. Account for fees and inflation: an 8% return with 6% inflation raises purchasing power by about 1.9%. Taxes, fees, and variable returns are not included here, so compare several scenarios.'],
    'Инвестиция түрлері': ['Виды инвестиций', 'Types of investments'],
    'Акция, облигация, ETF, алтын, жылжымайтын мүлік және криптоактив ерекшеліктері.': ['Особенности акций, облигаций, ETF, золота, недвижимости и криптоактивов.', 'Characteristics of stocks, bonds, ETFs, gold, real estate, and crypto assets.'],
    'Акциялар мен облигациялар': ['Акции и облигации', 'Stocks and bonds'],
    'ETF және әртараптандыру': ['ETF и диверсификация', 'ETFs and diversification'],
    'Алтын, мүлік, крипто': ['Золото, недвижимость, крипто', 'Gold, real estate, crypto'],
    'Акция мен облигацияның айырмасы': ['Разница между акцией и облигацией', 'How stocks and bonds differ'],
    'Акция компаниядағы үлесті білдіреді, ал облигация — ұйымға немесе мемлекетке берілген қарызды растайтын құрал. Олардың табыс көзі мен тәуекелі әртүрлі.': ['Акция означает долю в компании, а облигация подтверждает долг организации или государства. Их источники дохода и риски различаются.', 'A stock represents ownership in a company, while a bond represents a loan to an organization or government. Their return sources and risks differ.'],
    'компания капиталының үлесі': ['доля в капитале компании', 'an ownership share in a company'],
    'қарызға берілген қаражатты растайтын бағалы қағаз': ['ценная бумага, подтверждающая предоставление займа', 'a security representing money lent to an issuer'],
    'Акционер компания құны өскенде пайда көруі мүмкін, бірақ акция бағасы төмендеуі де ықтимал. Облигацияда төлем шарттары алдын ала белгіленуі мүмкін, алайда эмитент тәуекелі сақталады.': ['Акционер может получить выгоду от роста стоимости компании, но цена акции также может снизиться. Условия выплат по облигации могут быть заранее определены, однако сохраняется риск эмитента.', 'A shareholder may benefit if a company grows, but its stock price can also fall. Bond payment terms may be set in advance, though issuer risk remains.'],
    'Компаниядағы меншік үлесін қай құрал білдіреді?': ['Какой инструмент означает долю собственности в компании?', 'Which instrument represents ownership in a company?'],
    'Облигация': ['Облигация', 'Bond'],
    'Депозит': ['Депозит', 'Deposit'],
    'Дұрыс. Акция иесіне компаниядағы үлесті береді; ол тұрақты кіріске кепілдік бермейді.': ['Верно. Акция даёт владельцу долю в компании, но не гарантирует стабильный доход.', 'Correct. A stock gives its owner a share in a company but does not guarantee steady returns.'],
    'Акция және облигация': ['Акции и облигации', 'Stocks and bonds'],
    'Акция компаниядағы үлесті білдіреді. Бағасы компанияның нәтижесі мен нарық күтулеріне байланысты өзгеруі мүмкін; дивиденд төленетініне кепіл жоқ. Облигация — эмитенттің қарыз міндеттемесі: төлем кестесі болуы мүмкін, бірақ эмитент төлемей қалу тәуекелі бар.': ['Акция означает долю в компании. Её цена зависит от результатов компании и ожиданий рынка; дивиденды не гарантированы. Облигация — долговое обязательство эмитента с возможным графиком выплат, но эмитент может не выполнить обязательства.', 'A stock represents ownership in a company. Its price can change with company performance and market expectations; dividends are not guaranteed. A bond is an issuer’s debt, possibly with scheduled payments, but the issuer may default.'],
    'ETF дегеніміз не?': ['Что такое ETF?', 'What is an ETF?'],
    'ETF — биржада саудаланатын қор. Бір ETF бірнеше бағалы қағазға немесе белгілі бір нарық индексіне экспозиция бере алады. Қордың құрамын, комиссиясын, әдістемесін және валюталық тәуекелін оқып түсіну маңызды.': ['ETF — фонд, торгуемый на бирже. Один ETF может включать несколько ценных бумаг или следовать рыночному индексу. Важно изучить состав фонда, комиссии, методику и валютные риски.', 'An ETF is an exchange-traded fund. One ETF may hold several securities or track a market index. Review its holdings, fees, methodology, and currency risks.'],
    'Басқа активтер': ['Другие активы', 'Other assets'],
    'Алтынға баға, валюта және сұраныс әсер етеді; ол пайыздық кіріс төлемейді. Жылжымайтын мүлік жалға беру кірісін беруі мүмкін, бірақ сатып алу, жөндеу және сату шығындары бар. Криптоактивтер қатты құбылуы мүмкін және сақтау/платформа тәуекелін де қамтиды.': ['На золото влияют цена, валюта и спрос; оно не приносит процентного дохода. Недвижимость может приносить аренду, но требует затрат на покупку, ремонт и продажу. Криптоактивы могут сильно колебаться и несут риски хранения и платформы.', 'Gold is affected by price, currency, and demand and pays no interest. Real estate may generate rent but involves purchase, repair, and sale costs. Crypto assets can be highly volatile and carry custody and platform risks.'],
    'Бір құрал бәріне бірдей емес': ['Один инструмент подходит не всем', 'No single instrument suits everyone'],
    'Активтерді мақсат, мерзім, өтімділік, комиссия, салық және түсіну деңгейі бойынша салыстырыңыз. Тек өткен нәтижеге қарап болашақ табысты болжауға болмайды.': ['Сравнивайте активы по цели, сроку, ликвидности, комиссиям, налогам и уровню понимания. Прошлые результаты не позволяют предсказать будущий доход.', 'Compare assets by goal, timeline, liquidity, fees, taxes, and your understanding. Past performance cannot predict future returns.'],
    'Актив түрлері: неге иелік етесіз және қандай тәуекел бар?': ['Виды активов: чем вы владеете и какие есть риски?', 'Asset types: what do you own, and what are the risks?'],
    'Түсіндірмелік салыстыру. Тәуекел деңгейлері жалпы сипатта берілген, нақты активке кепілдік емес.': ['Иллюстративное сравнение. Уровни риска приведены в общем виде и не являются гарантией для конкретного актива.', 'Illustrative comparison. Risk levels are general and are not guarantees for any specific asset.'],
    'Акция — меншік үлесі, облигация — қарыз міндеттемесі.': ['Акция — доля собственности, облигация — долговое обязательство.', 'A stock is ownership; a bond is debt.'],
    'ETF құрамын және шығындарын тексеріңіз.': ['Проверяйте состав ETF и связанные расходы.', 'Check an ETF’s holdings and costs.'],
    'Активтер табыс пен тәуекелдің әртүрлі түрлерін береді.': ['Разные активы имеют разные источники дохода и риски.', 'Assets have different return sources and risks.'],
    'Салыстырып көріңіз': ['Сравните варианты', 'Compare options'],
    'Ұзақ мерзімді мақсат үшін екі құралды салыстырғанда, олардың бағасы қалай өзгеруі мүмкін, ақшаңызды қашан қайтара аласыз және қандай шығындар бар екенін қарастырыңыз.': ['Сравнивая два инструмента для долгосрочной цели, оцените возможные изменения цены, доступность денег и связанные расходы.', 'When comparing two assets for a long-term goal, consider how prices may change, when you can access your money, and what costs apply.'],
    'Активті зерттеудің төрт сұрағы': ['Четыре вопроса для анализа актива', 'Four questions to research an asset'],
    '1) Құрал нені білдіреді: компаниядағы үлес пе, қарыз ба, әлде активтер қоржыны ма? 2) Кіріс қайдан пайда болуы мүмкін және оған кепіл бар ма? 3) Баға төмендесе немесе ақша ертерек керек болса не болады? 4) Комиссия, валюта, сақтау және салық шығыны қандай? Мысалы, ETF бірнеше қағазға таралғанымен, бір секторға шоғырлануы мүмкін; атауының өзінен әртараптандырылған деп қорытынды жасамаңыз.': ['1) Что представляет инструмент: долю в компании, долг или корзину активов? 2) Откуда может появиться доход и гарантирован ли он? 3) Что произойдёт при падении цены или если деньги понадобятся раньше? 4) Каковы комиссии, валютные, кастодиальные и налоговые расходы? ETF может включать несколько бумаг, но концентрироваться в одном секторе — не судите о диверсификации только по названию.', '1) What does the instrument represent: company ownership, debt, or a basket of assets? 2) Where might returns come from, and are they guaranteed? 3) What if prices fall or you need the money sooner? 4) What are the fees, currency, custody, and tax costs? An ETF may hold many securities yet focus on one sector; do not assume diversification from its name alone.'],
    'Биржалар мен брокерлер': ['Биржи и брокеры', 'Exchanges and brokers'],
    'Биржа, брокер, өтінім және Қазақстан мен халықаралық нарықтардың негіздері.': ['Основы бирж, брокеров и заявок, а также рынков Казахстана и других стран.', 'The basics of exchanges, brokers, orders, and Kazakhstan and international markets.'],
    'Биржаның қызметі': ['Как работает биржа', 'What an exchange does'],
    'Брокер не істейді?': ['Чем занимается брокер?', 'What does a broker do?'],
    'Нарық пен өтінімдер': ['Рынок и заявки', 'Markets and orders'],
    'Инвестор мен биржаның арасындағы брокер': ['Брокер между инвестором и биржей', 'The broker between investor and exchange'],
    'Биржа — сатып алушылар мен сатушылардың өтінімдері кездесетін реттелген нарық. Брокер клиенттің тапсырмаларын орындауға мүмкіндік беретін делдал және қызмет көрсетуші.': ['Биржа — регулируемый рынок, где встречаются заявки покупателей и продавцов. Брокер — посредник и поставщик услуг, который помогает выполнять поручения клиента.', 'An exchange is a regulated market where buyers’ and sellers’ orders meet. A broker is an intermediary and service provider that enables client orders.'],
    'қаржы құралдарымен сауда ұйымдастырылатын нарық': ['рынок, организующий торговлю финансовыми инструментами', 'a market that organizes trading in financial instruments'],
    'клиентке сауда инфрақұрылымын ұсынатын лицензияланған делдал': ['лицензированный посредник, предоставляющий клиенту доступ к торговой инфраструктуре', 'a licensed intermediary that provides clients with trading infrastructure'],
    'Инвестор брокер қосымшасында сатып алу өтінімін жібереді. Брокер оны тиісті нарыққа жеткізеді; мәміленің орындалуы баға мен өтімділікке байланысты.': ['Инвестор отправляет заявку на покупку в приложении брокера. Брокер передаёт её на соответствующий рынок; исполнение зависит от цены и ликвидности.', 'An investor submits a buy order through a broker’s app. The broker routes it to the relevant market; execution depends on price and liquidity.'],
    'Жеке инвестордың биржаға өтінім жіберуіне көбіне кім көмектеседі?': ['Кто обычно помогает частному инвестору отправить заявку на биржу?', 'Who usually helps an individual investor place an exchange order?'],
    'ETF': ['ETF', 'ETF'],
    'Дұрыс. Брокер сауда инфрақұрылымына қолжеткізу мен өтінім беруге көмектеседі. Қызмет шартын және рұқсаттарын тексеру қажет.': ['Верно. Брокер предоставляет доступ к торговой инфраструктуре и помогает отправить заявку. Проверьте условия и разрешения.', 'Correct. A broker provides access to trading infrastructure and order placement. Check its terms and authorizations.'],
    'Биржа не істейді?': ['Что делает биржа?', 'What does an exchange do?'],
    'Биржа сатып алушы мен сатушының өтінімдерін белгілі ережелер бойынша сәйкестендіреді. Баға сұраныс пен ұсынысқа қарай қалыптасады. Нарықта әрдайым мәміле болатынына немесе қажетті бағамен бірден орындалатынына кепіл жоқ.': ['Биржа сопоставляет заявки покупателей и продавцов по установленным правилам. Цена формируется спросом и предложением. Сделка не всегда происходит и не гарантируется по желаемой цене.', 'An exchange matches buy and sell orders under set rules. Prices reflect supply and demand. A trade is not guaranteed to occur or to execute immediately at your preferred price.'],
    'Брокердің рөлі': ['Роль брокера', 'The broker’s role'],
    'Брокер клиентке сауда шотын және өтінім беру құралын ұсынады. Брокер биржаның өзі емес. Қызмет ақысын, валютаны айырбастау шартын, активтерді сақтау мен аудару тәртібін және реттеушінің ресми тізілімін тексеріңіз.': ['Брокер предоставляет клиенту торговый счёт и инструмент для подачи заявок. Брокер — не биржа. Проверьте комиссии, условия обмена валют, хранение и перевод активов, а также официальный реестр регулятора.', 'A broker provides a trading account and order-entry tools. It is not the exchange itself. Check fees, currency conversion terms, asset custody and transfers, and the regulator’s official register.'],
    'Өтінім қалай өтеді?': ['Как проходит заявка?', 'How does an order work?'],
    'Инвестор құрал, бағыт және мөлшерді таңдап өтінім береді. Брокер оны нарыққа жібереді. Өтінім орындалуы қарсы өтінімнің болуына, баға шегіне, өтімділік пен сауда уақытына тәуелді.': ['Инвестор выбирает инструмент, направление и количество и подаёт заявку. Брокер отправляет её на рынок. Исполнение зависит от встречных заявок, ценового лимита, ликвидности и времени торгов.', 'The investor chooses an instrument, side, and quantity, then places an order. The broker routes it to the market. Execution depends on matching orders, price limits, liquidity, and trading hours.'],
    'Қауіпсіздік тексеруі': ['Проверка безопасности', 'Security checks'],
    'Шотты ашпас бұрын лицензия/рұқсатты ресми тізілімнен тексеріңіз, тарифті оқыңыз, екі факторлы қорғауды қосыңыз және құпиясөзді ешкімге бермеңіз. Жоғары табысқа кепілдік беретін хабарламаларға сақ болыңыз.': ['Перед открытием счёта проверьте лицензию в официальном реестре, изучите тарифы, включите двухфакторную защиту и никому не сообщайте пароль. Остерегайтесь обещаний гарантированной высокой доходности.', 'Before opening an account, verify its license in the official register, review fees, enable two-factor authentication, and never share your password. Beware of claims promising guaranteed high returns.'],
    'Өтінім инвестордан биржаға қалай барады?': ['Как заявка проходит от инвестора до биржи?', 'How does an order travel from investor to exchange?'],
    'Жалпы түсіндірме схема: нақты брокердің рәсімдері мен нарық ережелері әртүрлі болуы мүмкін.': ['Общая схема: процедуры брокеров и правила рынков могут различаться.', 'General illustration: broker processes and market rules may vary.'],
    'Биржа өтінімдерді нарық ережесімен сәйкестендіреді.': ['Биржа сопоставляет заявки по правилам рынка.', 'The exchange matches orders according to market rules.'],
    'Брокер саудаға қолжеткізу инфрақұрылымын ұсынады.': ['Брокер предоставляет инфраструктуру для доступа к торгам.', 'The broker provides access to trading infrastructure.'],
    'Лицензия, тариф және шот қауіпсіздігін алдын ала тексеріңіз.': ['Заранее проверьте лицензию, тарифы и безопасность счёта.', 'Check licensing, fees, and account security in advance.'],
    'Брокерді тексеру тізімі': ['Список проверки брокера', 'Broker review checklist'],
    'Ресми рұқсаттары, комиссиясы, валютаны айырбастау бағамы және активтерді шығару ережелері туралы ақпаратты тауып, әрқайсысына “тексерілді/тексерілмеді” деп белгілеңіз.': ['Найдите сведения об официальных разрешениях, комиссиях, обменном курсе и правилах вывода активов; отметьте каждый пункт как «проверено/не проверено».', 'Find the broker’s official authorizations, fees, exchange rates, and asset withdrawal rules; mark each item as checked or unchecked.'],
    'Өтінім берер алдындағы тексеріс': ['Проверка перед отправкой заявки', 'Checks before placing an order'],
    'Нарықтық өтінім әдетте қолжетімді бағада орындалуға тырысады, бірақ бағаны бекітпейді. Лимиттік өтінім ең жоғары сатып алу не ең төмен сату бағасын шектейді, алайда мүлде орындалмауы мүмкін. Сатып алу мен сату бағасының айырмасы (спред), комиссия және айырбастау шығыны түпкі нәтижеге әсер етеді. Қосымшадағы актив атауын, валюта мен мөлшерді растаңыз; брокер шарттарын және лицензиясын ресми көзден өзіңіз тексеріңіз.': ['Рыночная заявка обычно исполняется по доступной цене, но не фиксирует её. Лимитная заявка ограничивает максимальную цену покупки или минимальную цену продажи, но может не исполниться. На итог влияют спред, комиссии и обмен валюты. Проверьте актив, валюту и количество в приложении; самостоятельно проверьте условия и лицензию брокера по официальным источникам.', 'A market order generally seeks execution at the available price but does not lock it in. A limit order sets a maximum buy or minimum sell price but may not execute. Spreads, fees, and currency conversion affect the result. Confirm the asset, currency, and quantity in the app, and verify the broker’s terms and license through official sources.'],
    'Инвестициялық стратегиялар': ['Инвестиционные стратегии', 'Investment strategies'],
    'Күрделі пайыз, DCA, әртараптандыру және ұзақ мерзімді жоспар.': ['Сложный процент, DCA, диверсификация и долгосрочный план.', 'Compound growth, DCA, diversification, and long-term planning.'],
    'Күрделі пайыз': ['Сложный процент', 'Compound growth'],
    'DCA тәсілі': ['Метод DCA', 'DCA approach'],
    'Портфельді әртараптандыру': ['Диверсификация портфеля', 'Portfolio diversification'],
    'DCA: тұрақты сомамен жүйелі инвестициялау': ['DCA: регулярные вложения фиксированной суммы', 'DCA: investing a fixed amount regularly'],
    'DCA тәсілінде адам белгіленген кестемен бірдей ақша салады. Баға өзгерген сайын сол ақшаға сатып алынатын актив саны өзгереді. Бұл уақытты дәл таңдаудың қысымын азайтуы мүмкін, бірақ шығыннан қорғамайды.': ['При DCA инвестор вкладывает одинаковую сумму по заданному графику. При изменении цены на эту сумму покупается разное количество актива. Такой подход может снизить необходимость выбирать момент, но не защищает от убытков.', 'With DCA, an investor contributes the same amount on a schedule. As prices change, that amount buys different quantities. This can reduce pressure to time the market but does not prevent losses.'],
    'тұрақты аралықпен бірдей соманы инвестициялау тәсілі': ['способ регулярно инвестировать одинаковую сумму', 'a method of investing the same amount at regular intervals'],
    'қаражатты әртүрлі активтерге бөлу': ['распределение средств между разными активами', 'spreading money across different assets'],
    'Ай сайын 20 000 ₸ салсаңыз, баға төмен айда көбірек, жоғары айда азырақ үлес сатып алынуы мүмкін. Комиссия мен салық нәтижеге әсер етеді.': ['Если вкладывать 20 000 ₸ ежемесячно, в месяцы с низкой ценой можно купить больше долей, а с высокой — меньше. Комиссии и налоги влияют на результат.', 'If you invest ₸20,000 each month, you may buy more units when prices are low and fewer when they are high. Fees and taxes affect the outcome.'],
    'DCA тәсілінің негізгі ерекшелігі қандай?': ['В чём главное отличие метода DCA?', 'What is the key feature of DCA?'],
    'Нарық бағасын әрдайым дәл болжау': ['Всегда точно предсказывать рыночную цену', 'Always predicting market prices accurately'],
    'Белгілі кестемен тұрақты сома салу': ['Вкладывать фиксированную сумму по графику', 'Investing a fixed amount on a schedule'],
    'Тәуекелді толық жою': ['Полностью устранять риск', 'Eliminating all risk'],
    'Дұрыс. DCA тұрақты кесте мен соманы қолданады; тәуекелді жоймайды және пайдаға кепілдік бермейді.': ['Верно. DCA использует регулярный график и фиксированную сумму, но не устраняет риск и не гарантирует прибыль.', 'Correct. DCA uses a regular schedule and fixed amount; it does not eliminate risk or guarantee profit.'],
    'Күрделі пайыздың әсері': ['Эффект сложного процента', 'The effect of compound growth'],
    'Кіріс бастапқы салымға ғана емес, бұрын есептелген кіріске де есептелсе, күрделі өсім пайда болады. Нәтиже кірістілікке, уақытқа, салымдарға, шығындарға және салыққа тәуелді; тұрақты бір пайызбен өсуге кепіл жоқ.': ['Сложный рост возникает, когда доход начисляется не только на первоначальный взнос, но и на ранее полученный доход. Результат зависит от доходности, срока, взносов, расходов и налогов; постоянный рост по фиксированной ставке не гарантирован.', 'Compound growth occurs when returns are earned on both the initial contribution and prior returns. Results depend on returns, time, contributions, costs, and taxes; a constant rate of growth is not guaranteed.'],
    'DCA: бірдей сомамен жүйелі салым': ['DCA: регулярные взносы одинаковой суммы', 'DCA: regular fixed-amount contributions'],
    'DCA тәсілінде жоспар бойынша белгіленген мерзім сайын бірдей ақша салынады. Баға төмен кезде сол ақша көбірек үлес, жоғары кезде азырақ үлес алуы мүмкін. Бұл нарық уақытын дәл табуға тәуелділікті азайтады, бірақ нарық құлдырауы мен шығын қаупін жоймайды.': ['При DCA одинаковая сумма инвестируется через равные промежутки времени. При низкой цене можно купить больше долей, при высокой — меньше. Это снижает зависимость от точного выбора момента, но не устраняет риск падения рынка и убытков.', 'With DCA, the same amount is invested at regular intervals. It may buy more units at lower prices and fewer at higher prices. This reduces reliance on precise market timing but does not remove market or loss risk.'],
    'Әртараптандыру': ['Диверсификация', 'Diversification'],
    'Қаражатты әртүрлі компания, сала немесе актив түріне бөлу бір ғана инвестицияға тәуелділікті азайтуы мүмкін. Бірақ барлық активтер бірге төмендесе, әртараптандыру шығыннан толық қорғамайды.': ['Распределение средств между компаниями, секторами и классами активов может снизить зависимость от одной инвестиции. Но если все активы падают одновременно, диверсификация не защитит от убытков полностью.', 'Spreading money across companies, sectors, or asset classes may reduce reliance on one investment. But diversification cannot fully protect against losses if assets fall together.'],
    'Жоспарды орындау': ['Следование плану', 'Following a plan'],
    'Салым сомасы күнделікті қажетті шығын мен қаржы резервіне кедергі келтірмеуі керек. Комиссиялар шағын тұрақты салымдарға әсер етуі мүмкін. Шешім қабылдамас бұрын шарт пен нақты шығындарды салыстырыңыз.': ['Взносы не должны мешать повседневным расходам и финансовому резерву. Комиссии могут заметно влиять на небольшие регулярные вложения. Перед решением сравните условия и фактические расходы.', 'Contributions should not interfere with essential expenses or emergency savings. Fees can have a larger impact on small recurring investments. Compare terms and actual costs before deciding.'],
    'DCA кезінде бірдей ақшаға әртүрлі үлес алынады': ['При DCA одинаковая сумма покупает разное количество долей', 'With DCA, the same amount buys different quantities'],
    'Бағалар шартты: мысал DCA тәсілінің қалай жұмыс істейтінін ғана көрсетеді.': ['Цены условные: пример лишь показывает, как работает метод DCA.', 'Prices are hypothetical: the example only shows how DCA works.'],
    'Күрделі өсім үшін уақыт пен қайта инвестицияланған кіріс маңызды.': ['Для сложного роста важны время и реинвестирование дохода.', 'Time and reinvested returns matter for compound growth.'],
    'DCA — тұрақты кесте, бірақ пайдаға кепіл емес.': ['DCA — регулярный график, но не гарантия прибыли.', 'DCA is a regular schedule, not a profit guarantee.'],
    'Әртараптандыру тәуекелді азайтуы мүмкін, бірақ жоймайды.': ['Диверсификация может снизить риск, но не устранить его.', 'Diversification may reduce risk, but it does not eliminate it.'],
    'Өзіңіз тексеріңіз': ['Проверьте себя', 'Try it yourself'],
    'Ай сайын 20 000 ₸ салғанда, шартты баға 10 000 ₸ болса қанша үлес аласыз? Баға 8 000 ₸ болса, комиссияны есептемегенде қанша болады?': ['Если вкладывать 20 000 ₸ ежемесячно, сколько долей можно купить при условной цене 10 000 ₸? А при цене 8 000 ₸, без учёта комиссии?', 'If you invest ₸20,000 monthly, how many units can you buy at an illustrative price of ₸10,000? How many at ₸8,000, excluding fees?'],
    'Стратегияны шынайы өмірге бейімдеу': ['Адаптация стратегии к реальным условиям', 'Adapting a strategy to real life'],
    'Мысалы, 20 000 ₸ тұрақты салым шартты 10 000 ₸ бағамен 2 үлес, ал 8 000 ₸ бағамен 2,5 үлес алуға жетеді (бөлшек үлеске рұқсат бар деп есептейік). Бұл орташа сатып алу бағасын өзгертуі мүмкін, бірақ актив арзандаса портфель де құн жоғалтады. Салым кестесін бюджетке сай қойыңыз, комиссияны есептеңіз, ал портфель үлестері жоспардан ауытқыса қайта теңгеру ережесін алдын ала зерттеңіз.': ['Например, взнос 20 000 ₸ позволяет купить 2 условные доли по 10 000 ₸ или 2,5 доли по 8 000 ₸ (если доступны дробные доли). Это может изменить среднюю цену покупки, но при снижении цены портфель всё равно теряет стоимость. Согласуйте график с бюджетом, учитывайте комиссии и заранее изучите правила ребалансировки.', 'For example, ₸20,000 buys 2 illustrative units at ₸10,000 or 2.5 at ₸8,000 (assuming fractional units are available). This may change average purchase price, but a falling asset can still reduce portfolio value. Fit contributions to your budget, account for fees, and research rebalancing rules in advance.'],
    'Математикалық әдістер': ['Математические методы', 'Mathematical methods'],
    'Monte Carlo, тәуекел/табыс көрсеткіштері және Fisher теңдеуі.': ['Монте-Карло, показатели риска и доходности, уравнение Фишера.', 'Monte Carlo, risk/return metrics, and the Fisher equation.'],
    'Monte Carlo сценарийлері': ['Сценарии Монте-Карло', 'Monte Carlo scenarios'],
    'Құбылмалылық және тәуекел': ['Волатильность и риск', 'Volatility and risk'],
    'Нақты кіріс формуласы': ['Формула реальной доходности', 'Real return formula'],
    'Monte Carlo нені көрсетеді?': ['Что показывает Монте-Карло?', 'What does Monte Carlo show?'],
    'Monte Carlo симуляциясы болжамдарға сүйеніп көптеген ықтимал жолдарды есептейді. Ол болашақты айтпайды: нәтиже параметрлер мен кездейсоқ сценарийлерге тәуелді.': ['Симуляция Монте-Карло рассчитывает множество возможных траекторий на основе предположений. Она не предсказывает будущее: результат зависит от параметров и случайных сценариев.', 'Monte Carlo simulation calculates many possible paths based on assumptions. It does not predict the future; results depend on parameters and random scenarios.'],
    'бағаның немесе кірістіліктің ауытқу деңгейі': ['степень колебания цены или доходности', 'the degree to which price or return fluctuates'],
    'нәтижелер үлестіріміндегі белгілі бір шек': ['определённая граница в распределении результатов', 'a specific threshold in a distribution of outcomes'],
    'Симуляцияның 5-процентилі — модельдік жолдардың 5%-ы сол мәннен төмен аяқталғанын білдіреді; бұл ең үлкен ықтимал шығынға кепіл емес.': ['5-й процентиль симуляции означает, что 5% модельных траекторий завершились ниже этого значения; это не гарантирует оценку максимального убытка.', 'The 5th percentile means 5% of modeled paths ended below that value; it is not a guaranteed estimate of the maximum possible loss.'],
    'Monte Carlo нәтижесін қалай түсіну керек?': ['Как интерпретировать результат Монте-Карло?', 'How should you interpret Monte Carlo results?'],
    'Нақты болашақ бағасы ретінде': ['Как точную цену в будущем', 'As an exact future price'],
    'Болжамдарға тәуелді ықтимал сценарийлер ретінде': ['Как возможные сценарии, зависящие от предположений', 'As possible scenarios that depend on assumptions'],
    'Кепілдендірілген пайда ретінде': ['Как гарантированную прибыль', 'As guaranteed profit'],
    'Дұрыс. Симуляция модель болжамдарын зерттейді, бірақ болашақ нәтижені кепілдемейді.': ['Верно. Симуляция исследует предположения модели, но не гарантирует будущий результат.', 'Correct. The simulation explores model assumptions but does not guarantee future outcomes.'],
    'Күтілетін кіріс пен құбылмалылық': ['Ожидаемая доходность и волатильность', 'Expected return and volatility'],
    'Күтілетін кіріс — болжамдарға сүйенген орташа нәтиже, кепілденген табыс емес. Құбылмалылық кірістіліктің орташа мәннен ауытқу деңгейін көрсетеді; стандарттық ауытқу соны өлшеудің кең тараған тәсілі. Жоғары құбылмалылық тәуекелдің барлық түрін қамтымайды.': ['Ожидаемая доходность — средний результат на основе предположений, а не гарантированный доход. Волатильность показывает отклонение доходности от среднего; стандартное отклонение — распространённый способ измерения. Высокая волатильность не охватывает все виды риска.', 'Expected return is an average based on assumptions, not guaranteed income. Volatility describes variation from the average; standard deviation is a common measure. High volatility does not capture every kind of risk.'],
    'VaR және ең үлкен төмендеу': ['VaR и максимальная просадка', 'VaR and maximum drawdown'],
    'Value at Risk (VaR) белгілі кезең мен сенімділік деңгейіне арналған модельдік шығын шегін бағалайды; одан да үлкен шығын болуы мүмкін. Maximum Drawdown — шыңнан кейінгі ең үлкен төмендеу. Бұл өткен құлдырауды сипаттайды, ал болашақтың кепілді шегі емес.': ['Value at Risk (VaR) оценивает модельный порог убытка для заданного периода и уровня доверия; убыток может оказаться больше. Максимальная просадка — крупнейшее падение от пика. Это описание прошлого, а не гарантированный предел будущих потерь.', 'Value at Risk (VaR) estimates a modeled loss threshold for a given period and confidence level; losses can be greater. Maximum drawdown is the largest decline from a peak. It describes the past, not a guaranteed future loss limit.'],
    'Sharpe және тәуекел/сыйақы': ['Шарп и соотношение риска и вознаграждения', 'Sharpe and risk/reward'],
    'Sharpe Ratio жуық түрде (портфель кірісі − тәуекелсіз мөлшерлеме) / кірістіліктің стандарттық ауытқуы деп есептеледі. Тәуекел/сыйақы қатынасы жоспарланған ықтимал табысты ықтимал шығынмен салыстырады. Екеуі де болжам мен бастапқы дерекке тәуелді; бір көрсеткішпен шешім қабылдамаңыз.': ['Коэффициент Шарпа приблизительно равен (доходность портфеля − безрисковая ставка) / стандартное отклонение доходности. Соотношение риска и вознаграждения сопоставляет возможную прибыль с возможным убытком. Оба показателя зависят от предположений и данных — не принимайте решение по одному показателю.', 'The Sharpe ratio is approximately (portfolio return − risk-free rate) / return standard deviation. Risk/reward compares potential gains with potential losses. Both depend on assumptions and data; do not rely on a single metric.'],
    'Monte Carlo симуляциясы': ['Симуляция Монте-Карло', 'Monte Carlo simulation'],
    'Модель кірістілік пен құбылмалылық туралы енгізілген болжамнан көптеген ықтимал жол құрады. 5-процентиль нәтижелердің төменгі бөлігіндегі шекті, 50-процентиль ортасын, 95-процентиль жоғарғы бөлігін көрсетеді. Модельге кірмеген оқиғаларды ол болжай алмайды.': ['Модель строит множество возможных траекторий на основе заданных доходности и волатильности. 5-й процентиль показывает нижнюю границу, 50-й — середину, 95-й — верхнюю часть результатов. Модель не предсказывает события, не включённые в её допущения.', 'The model creates many possible paths from the return and volatility assumptions you enter. The 5th percentile shows a lower threshold, the 50th the middle, and the 95th the upper range. It cannot predict events outside its assumptions.'],
    'Фишер теңдеуі': ['Уравнение Фишера', 'Fisher equation'],
    'Номиналды кіріс, нақты кіріс және инфляцияның дәл байланысы: 1 + i = (1 + r)(1 + π). Сондықтан нақты кіріс r = (1 + i) / (1 + π) − 1. Жуық есептеуде r ≈ i − π қолданылады. Мысалы, 12% номиналды кіріс пен 8% инфляция шамамен 3,70% нақты кіріс береді.': ['Точная связь номинальной доходности, реальной доходности и инфляции: 1 + i = (1 + r)(1 + π). Поэтому r = (1 + i) / (1 + π) − 1. Для приближения используют r ≈ i − π. Например, при 12% номинальной доходности и инфляции 8% реальная доходность составляет около 3,70%.', 'The exact relationship between nominal return, real return, and inflation is 1 + i = (1 + r)(1 + π), so r = (1 + i) / (1 + π) − 1. A common approximation is r ≈ i − π. A 12% nominal return with 8% inflation gives about 3.70% real return.'],
    'Сценарийлердің үлестірімі — бір ғана нүктелік болжам емес': ['Распределение сценариев — не один точечный прогноз', 'A distribution of scenarios, not a single-point forecast'],
    'Түсіндірмелік үлгі: 5%, 50% және 95% нүктелері ықтимал нәтижелер диапазонын сипаттайды, кепіл емес.': ['Иллюстрация: 5-й, 50-й и 95-й процентили описывают диапазон возможных результатов, а не гарантию.', 'Illustration: the 5th, 50th, and 95th percentiles describe a range of possible outcomes, not a guarantee.'],
    'Әр тәуекел көрсеткішінің өз шектеуі мен есептеу кезеңі бар.': ['У каждого показателя риска есть ограничения и период расчёта.', 'Each risk metric has limitations and a measurement period.'],
    'Monte Carlo нәтижесі енгізілген болжамдарға тәуелді.': ['Результат Монте-Карло зависит от введённых предположений.', 'Monte Carlo results depend on the assumptions entered.'],
    'Нақты кіріс инфляцияны ескереді; 12% және 8% мысалы шамамен 3,70% береді.': ['Реальная доходность учитывает инфляцию; пример с 12% и 8% даёт около 3,70%.', 'Real return accounts for inflation; the 12% and 8% example gives about 3.70%.'],
    'Фишер теңдеуін қолданып көріңіз': ['Попробуйте уравнение Фишера', 'Try the Fisher equation'],
    'Номиналды кіріс 10%, инфляция 7% болса, жуық нақты кірісті r ≈ i − π арқылы және дәл формуламен есептеп салыстырыңыз.': ['При номинальной доходности 10% и инфляции 7% сравните приближённую реальную доходность r ≈ i − π с точным расчётом.', 'With a 10% nominal return and 7% inflation, compare the approximation r ≈ i − π with the exact real return.'],
    'Сандар модельдің жауабы, болашақтың уәдесі емес': ['Числа модели — не обещание будущего', 'Model outputs are not promises about the future'],
    'Сценарийді оқығанда мерзімін, валюта бірлігін, кіріс пен құбылмалылық жорамалдарын, комиссияның есепке алынған-алынбағанын тексеріңіз. 5-процентиль шығынның ең нашар мүмкін шегін көрсетпейді: үлестірімнен тыс нәтиже де болуы мүмкін. Fisher теңдеуінде инфляция нақты кірісті өзгертеді; нақты кіріс теріс болса, шоттағы номиналды сома өскенімен сатып алу қабілеті азаюы ықтимал. Үш түрлі болжамды салыстыру бір санға байланып қалмауға көмектеседі.': ['При анализе сценария проверьте срок, валюту, предположения о доходности и волатильности и учёт комиссий. 5-й процентиль не показывает максимально возможный убыток — результат может оказаться за пределами распределения. В уравнении Фишера инфляция меняет реальную доходность; при отрицательной реальной доходности покупательная способность может снизиться, даже если номинальная сумма выросла. Сравнение трёх предположений помогает не полагаться на одно число.', 'When reviewing a scenario, check the timeline, currency, return and volatility assumptions, and whether fees are included. The 5th percentile is not a worst-case loss limit; outcomes may fall outside the distribution. Inflation changes real returns in the Fisher equation, and purchasing power can fall even as the nominal balance grows. Comparing three assumptions helps avoid relying on a single number.'],
    'Инвестор психологиясы': ['Психология инвестора', 'Investor psychology'],
    'Эмоция, FOMO, шығыннан қорқу және шешім тәртібі.': ['Эмоции, FOMO, страх потерь и дисциплина решений.', 'Emotions, FOMO, fear of loss, and decision discipline.'],
    'FOMO және асығыс әрекет': ['FOMO и поспешные решения', 'FOMO and impulsive decisions'],
    'Шығыннан қорқу': ['Страх потерь', 'Fear of loss'],
    'Жеке ереже мен жоспар': ['Личные правила и план', 'Personal rules and a plan'],
    'FOMO кезінде жоспарды сақтау': ['Следуйте плану при FOMO', 'Stick to your plan when you feel FOMO'],
    'FOMO — өзгелер пайда көріп жатқандай сезініп, мүмкіндікті жіберіп аламын деп қорқу. Мұндай қысым жоспарсыз сатып алу немесе шамадан тыс тәуекелге итермелеуі мүмкін.': ['FOMO — страх упустить возможность, когда кажется, что другие получают прибыль. Такое давление может привести к незапланированным покупкам или чрезмерному риску.', 'FOMO is the fear of missing out when it seems others are profiting. This pressure can lead to unplanned purchases or excessive risk.'],
    'мүмкіндікті жіберіп алудан қорқу': ['страх упустить возможность', 'fear of missing out'],
    'алдын ала анықталған шектеулер мен әрекет тәртібі': ['заранее установленные ограничения и порядок действий', 'predefined limits and steps to follow'],
    'Актив бағасы күрт өскенін көргенде, бірден сатып алмай, мақсатыңызды, ықтимал шығынды және портфельдегі үлесін қайта тексеріңіз.': ['Увидев резкий рост цены актива, не спешите покупать: проверьте цель, возможный убыток и долю актива в портфеле.', 'When an asset price rises sharply, pause before buying and review your goal, potential loss, and portfolio allocation.'],
    'FOMO сезімі туғанда ең пайдалы алғашқы қадам?': ['Какой первый шаг полезен при FOMO?', 'What is a useful first step when you feel FOMO?'],
    'Жоспарды тексеріп, шешімді кідірту': ['Проверить план и отложить решение', 'Review the plan and pause the decision'],
    'Барлық жинақты бір активке салу': ['Вложить все накопления в один актив', 'Put all savings into one asset'],
    'Тәуекелді елемеу': ['Игнорировать риск', 'Ignore the risk'],
    'Дұрыс. Үзіліс жасап, алдын ала жазылған жоспар мен тәуекел шегін қайта қарау эмоциялық шешімді азайтады.': ['Верно. Пауза и проверка заранее записанного плана и лимита риска помогают снизить влияние эмоций.', 'Correct. Pausing to review your written plan and risk limits can reduce emotion-driven decisions.'],
    'Эмоция шешімге неліктен әсер етеді?': ['Почему эмоции влияют на решения?', 'Why do emotions affect decisions?'],
    'Баға жылдам өскенде мүмкіндікті жіберіп аламын деген сезім тууы мүмкін. Ал баға төмендегенде қорқыныш асығыс сатуға итермелеуі ықтимал. Біз өз шешімімізді өзгелердің сәтті көрінген нәтижесімен салыстырып, ықтимал шығынды асыра бағалауымыз мүмкін.': ['Быстрый рост цены может вызвать страх упустить возможность. Падение цены, напротив, может подтолкнуть к поспешной продаже. Мы также можем сравнивать себя с кажущимися успешными другими и переоценивать возможные потери.', 'A fast price increase can trigger fear of missing out, while a decline may prompt panic selling. We may compare ourselves with others’ apparent success and overestimate potential losses.'],
    'FOMO және шығыннан қашу': ['FOMO и неприятие потерь', 'FOMO and loss aversion'],
    'FOMO (мүмкіндікті жіберіп алудан қорқу) шешімді шұғылдатуы мүмкін. Шығыннан қашу баға төмендегенде жоспарды қайта қарамай, асығыс әрекетке итермелеуі ықтимал. Екеуі де тәуекелді бағалауды қиындатады.': ['FOMO (страх упустить возможность) может торопить с решением. Неприятие потерь может подтолкнуть к поспешным действиям при падении цены, без пересмотра плана. Оба фактора мешают оценивать риск.', 'FOMO can make decisions feel urgent. Loss aversion may lead to impulsive action when prices fall instead of reviewing the plan. Both can make risk harder to assess.'],
    'Қарапайым шешім тәртібі': ['Простой порядок принятия решений', 'A simple decision process'],
    'Әрекет етпес бұрын үзіліс жасаңыз, ақпарат көзін тексеріңіз, шешімнің мақсатқа сәйкестігін, портфельдегі үлесін және ең қолайсыз ықтимал нәтижені ойлаңыз. Алдын ала жазылған ережені ұстану эмоция әсерін азайтуы мүмкін.': ['Перед действием сделайте паузу, проверьте источник информации, соответствие цели, долю в портфеле и возможный неблагоприятный результат. Заранее записанные правила могут уменьшить влияние эмоций.', 'Before acting, pause, verify the information source, check how the choice fits your goal and portfolio, and consider an adverse outcome. Written rules may reduce emotional influence.'],
    'Өзіңізге сұрақ қойыңыз': ['Задайте себе вопросы', 'Ask yourself'],
    '“Осы ақпаратты көрмеген болсам да, бұл шешімді қабылдар ма едім?”, “Қандай дерек менің пікірімді өзгертер еді?” және “Шығын болса, қаржылық жоспарым бұзыла ма?” деген сұрақтар асығыстықты тоқтатуға көмектеседі.': ['Вопросы «Принял(а) бы я это решение, если бы не увидел(а) эту новость?», «Какие данные изменили бы моё мнение?» и «Нарушит ли убыток мой финансовый план?» помогают остановиться и не спешить.', 'Questions like “Would I make this decision without seeing this information?”, “What evidence would change my mind?”, and “Would a loss disrupt my financial plan?” can help slow things down.'],
    'Эмоциялық түрткі мен саналы әрекеттің арасындағы үзіліс': ['Пауза между эмоциональным импульсом и взвешенным действием', 'A pause between an emotional trigger and a considered action'],
    'Оқу схемасы эмоцияны толық жоюды емес, шешімді тексеру дағдысын көрсетеді.': ['Учебная схема показывает не устранение эмоций, а привычку проверять решение.', 'This learning diagram is about checking decisions, not eliminating emotions.'],
    'FOMO мен шығыннан қорқу шешімді асықтыруы мүмкін.': ['FOMO и страх потерь могут торопить с решением.', 'FOMO and fear of loss can rush a decision.'],
    'Шешім алдында мақсат, дерек және ықтимал шығынды тексеріңіз.': ['Перед решением проверьте цель, данные и возможные потери.', 'Before deciding, review your goal, evidence, and potential losses.'],
    'Жоспарды алдын ала жазу эмоция әсерін шектей алады.': ['Заранее записанный план может снизить влияние эмоций.', 'Writing a plan in advance can limit emotional influence.'],
    'Жеке ережеңізді жазыңыз': ['Запишите свои правила', 'Write your own rules'],
    'Нарық туралы ақпарат көргенде бірден әрекет етпес бұрын орындайтын үш қадамды белгілеңіз: үзіліс, ақпаратты тексеру, тәуекел лимитін салыстыру.': ['Определите три шага перед действием после рыночной новости: пауза, проверка информации и сверка с лимитом риска.', 'Choose three steps to follow before acting on market news: pause, verify the information, and check your risk limit.'],
    'Шешім күнделігін жүргізу': ['Ведите дневник решений', 'Keep a decision journal'],
    'Маңызды шешім алдында күнін, мақсатын, сүйенген дерегіңізді, ықтимал шығынды және шешім қабылдаған көңіл күйіңізді қысқаша жазыңыз. Кейін нәтиже қандай болғанын қосыңыз. Бұл “дұрыс/бұрыс” деп өзіңізді жазғыру үшін емес, шешім қабылдау тәсіліндегі қайталанатын әдеттерді байқау үшін қажет. Әлеуметтік желідегі бір сәттік жетістікті толық нәтиже деп қабылдамаңыз: шығын мен тәуекел туралы ақпаратты да іздеңіз.': ['Перед важным решением кратко запишите дату, цель, использованные данные, возможный убыток и своё состояние. Позже добавьте результат. Это нужно не для самокритики, а чтобы замечать повторяющиеся привычки принятия решений. Не считайте единичный успех в соцсетях полной картиной — ищите сведения о потерях и рисках.', 'Before an important decision, note the date, goal, evidence, potential loss, and how you felt. Add the outcome later. The purpose is to notice recurring decision habits, not to judge yourself. Do not treat a one-off social media success as the whole story; look for information about losses and risks too.'],
    'Қорытынды тест және жеке оқу жоспары': ['Итоговый тест и личный план обучения', 'Final quiz and personal learning plan'],
    'Негізгі ұғымдарды қайталап, келесі оқу қадамын анықта.': ['Повторите основные понятия и определите следующий шаг обучения.', 'Review the key concepts and choose your next learning step.'],
    'Білімді қайталау': ['Повторение материала', 'Review key concepts'],
    'Мақсат пен мерзім': ['Цель и срок', 'Goal and timeline'],
    'Келесі қадам': ['Следующий шаг', 'Next step'],
    'Жеке инвестициялық оқу жоспары': ['Личный план обучения инвестициям', 'Personal investing learning plan'],
    'Жоспарды мақсаттан бастаңыз: не үшін жинайсыз, қашан қажет болады және қандай ауытқуға дайынсыз? Содан кейін қаржы қорын, уақыт көкжиегін және түсінікті құралдарды зерттеңіз.': ['Начните с цели: на что копите, когда понадобятся деньги и какие колебания готовы принять? Затем изучите резерв, горизонт планирования и понятные вам инструменты.', 'Start with a goal: what are you saving for, when will you need it, and what fluctuations can you tolerate? Then review your emergency fund, time horizon, and instruments you understand.'],
    'мақсатқа дейінгі жоспарланған мерзім': ['запланированный срок до достижения цели', 'the planned time until your goal'],
    'қаржы ауытқуын көтере алу деңгейі': ['способность переносить колебания стоимости', 'ability to withstand financial fluctuations'],
    'Қысқа мерзімде керек ақшаға құбылмалы актив таңдау мақсатқа сай келмеуі мүмкін. Алдымен қажеттілік пен мерзімді бағалау маңызды.': ['Волатильный актив может не подойти для денег, которые понадобятся в ближайшее время. Сначала оцените потребность и срок.', 'A volatile asset may not suit money needed soon. First assess the need and timeline.'],
    'Жеке оқу/инвестиция жоспарын неден бастаған дұрыс?': ['С чего начать личный план обучения и инвестирования?', 'Where should you start a personal learning and investing plan?'],
    'Мақсат, мерзім және тәуекелді анықтаудан': ['С определения цели, срока и риска', 'By defining your goal, timeline, and risk'],
    'Басқаның активін қайталаудан': ['С копирования чужих активов', 'By copying someone else’s assets'],
    'Табысты кепілді деп қабылдаудан': ['С предположения, что доход гарантирован', 'By assuming returns are guaranteed'],
    'Дұрыс. Мақсат, мерзім және тәуекел мүмкіндігі келесі білім мен шешімдерді таңдауға негіз болады.': ['Верно. Цель, срок и готовность к риску помогают выбрать дальнейшее обучение и решения.', 'Correct. Your goal, timeline, and risk capacity guide what to learn and decide next.'],
    '1-қадам: мақсат пен мерзім': ['Шаг 1: цель и срок', 'Step 1: goal and timeline'],
    'Мақсатты нақты сипаттаңыз: не үшін ақша жинайсыз, шамамен қашан қажет болады және мақсат құны өзгеруі мүмкін бе? Мерзім қысқа болса, ақшаның құбылуын көтеруге уақыт аз болуы мүмкін.': ['Чётко опишите цель: на что копите, когда примерно понадобятся деньги и может ли измениться стоимость цели. При коротком сроке остаётся меньше времени, чтобы переждать колебания.', 'Describe your goal clearly: what are you saving for, when will you need the money, and could the cost change? A shorter timeline leaves less time to recover from fluctuations.'],
    '2-қадам: қаржылық негіз': ['Шаг 2: финансовая основа', 'Step 2: financial foundation'],
    'Кіріс пен шығысты есептеп, күтпеген жағдайға арналған қолжетімді резервті қарастырыңыз. Жоғары пайызды қарыздар мен күнделікті қажет қаражатты инвестициялық жоспардан бөлек бағалаңыз.': ['Рассчитайте доходы и расходы и предусмотрите доступный резерв на непредвиденные случаи. Отдельно оцените долги с высокой ставкой и деньги на повседневные нужды.', 'Review income and expenses and consider an accessible emergency reserve. Assess high-interest debt and money for everyday needs separately from an investing plan.'],
    '3-қадам: білім мен құрал': ['Шаг 3: знания и инструменты', 'Step 3: knowledge and tools'],
    'Түсінетін активтерден бастаңыз. Шығын, өтімділік, валюта, эмитент және нарық тәуекелдерін оқыңыз. Жеке жағдайды білмейінше, бір ғана активке немесе басқа адамның шешіміне көшірмеңіз.': ['Начните с понятных вам активов. Изучите расходы, ликвидность, валютные, эмитентские и рыночные риски. Не копируйте один актив или чужое решение без учёта личной ситуации.', 'Start with assets you understand. Review costs, liquidity, currency, issuer, and market risks. Do not copy one asset or another person’s decision without considering your situation.'],
    '4-қадам: қайта қарау': ['Шаг 4: пересмотр плана', 'Step 4: review your plan'],
    'Мақсатыңыз бен жағдайыңыз өзгерсе, жоспарыңызды қайта тексеріңіз. Күнделікті баға ауытқуына бола жоспарды асығыс өзгертпеңіз. Нәтижеге кепіл жоқ екенін есте сақтаңыз; күрделі немесе жеке жағдайды лицензиясы бар маманмен талқылауға болады.': ['Пересматривайте план, если меняются цель или обстоятельства. Не меняйте его поспешно из-за ежедневных колебаний цены. Результат не гарантирован; сложную личную ситуацию можно обсудить с лицензированным специалистом.', 'Review your plan when your goals or circumstances change. Do not revise it impulsively because of daily price moves. Results are not guaranteed; consider discussing complex personal situations with a licensed professional.'],
    'Мақсаттан шешімге дейінгі оқу жоспары': ['Учебный план от цели к решению', 'Learning roadmap from goal to decision'],
    'Жалпы білім беру маршруты. Жеке қаржылық немесе инвестициялық ұсыныс емес.': ['Общий образовательный маршрут. Не является персональной финансовой или инвестиционной рекомендацией.', 'A general learning roadmap, not a personal financial or investment recommendation.'],
    'Мақсат пен мерзім келесі қаржылық шешімдердің бағытын анықтайды.': ['Цель и срок помогают определить дальнейшие финансовые решения.', 'Your goal and timeline help guide future financial decisions.'],
    'Резерв пен инвестицияға арналған қаражатты ажыратыңыз.': ['Разделяйте резерв и средства для инвестирования.', 'Keep emergency savings separate from money intended for investing.'],
    'Түсінетін активті ғана зерттеп, жоспарды мерзімді түрде қайта қараңыз.': ['Изучайте только понятные вам активы и регулярно пересматривайте план.', 'Research assets you understand and review your plan regularly.'],
    'Өзіңіздің оқу жоспарыңызды құрыңыз': ['Составьте собственный план обучения', 'Build your own learning plan'],
    'Бір қаржылық мақсатыңызды, шамамен мерзімін және әлі түсініксіз үш тақырыпты жазыңыз. Осы курстың модульдері сол сұрақтарды зерттеуге көмектеседі.': ['Запишите одну финансовую цель, примерный срок и три темы, которые пока непонятны. Модули курса помогут их изучить.', 'Write down one financial goal, an approximate timeline, and three topics you still find unclear. The course modules can help you explore them.'],
    'Курстан кейінгі жеке оқу бағыты': ['Личный план обучения после курса', 'Your learning path after the course'],
    'Мақсатты өлшенетін етіп жазыңыз: қандай мақсат, шамамен қанша қаражат және қай уақытқа дейін. Қазір білетін нәрселерді, тексерілуі керек сұрақтарды және келесі аптада орындайтын бір шағын оқу қадамын белгілеңіз. Жоспарды жағдай өзгерген сайын қайта қарап, нақты қаржылық шешім алдында ресми құжаттарды, шығындарды және тәуекелді тексеріңіз. Оқу курсын аяқтау пайдаға немесе кез келген құралдың сізге сәйкестігіне кепіл бермейді.': ['Сформулируйте измеримую цель: на что, сколько примерно и к какому сроку. Запишите, что уже знаете, какие вопросы нужно проверить и один небольшой учебный шаг на следующую неделю. Пересматривайте план при изменении обстоятельств; перед финансовым решением изучите официальные документы, расходы и риски. Завершение курса не гарантирует прибыль или пригодность какого-либо инструмента.', 'Make your goal measurable: what you are saving for, roughly how much, and by when. Note what you know, what you need to verify, and one small learning step for next week. Review the plan when circumstances change, and check official documents, costs, and risks before a financial decision. Completing the course does not guarantee profit or that any instrument is right for you.'],
    'Алдыңғы сабақтың тестіне дұрыс жауап беріңіз.': ['Правильно ответьте на тест предыдущего урока.', 'Answer the previous lesson’s quiz correctly.'],
    'Портфель бос. Позиция қосылғанда жалпы капитал мен мақсат прогресі қайта есептеледі.': ['Портфель пока пуст. После добавления позиции будут пересчитаны общий капитал и прогресс целей.', 'Your portfolio is empty. Adding a position will update your total capital and goal progress.'],
    'Бағам жүктелуде': ['Загружается курс валют', 'Exchange rate loading'],
    'USD/KZT бағамы алынбады': ['Не удалось получить курс USD/KZT', 'USD/KZT exchange rate unavailable'],
    'USD/KZT бағамы енгізілмеген': ['Курс USD/KZT не введён', 'USD/KZT rate not entered'],
    'Баға мен компания тәуекелі': ['цена и риск компании', 'price and company risk'],
    'Эмитент пен мөлшерлеме': ['эмитент и ставка', 'issuer and interest rate'],
    'Құрам мен комиссия': ['состав и комиссия', 'holdings and fees'],
    'Баға және сақтау': ['цена и хранение', 'price and storage'],
    'Өтімділік пен шығын': ['ликвидность и расходы', 'liquidity and costs'],
    'Жоғары құбылмалылық': ['высокая волатильность', 'high volatility'],
    'Сақталған бағам. Өзгерсе, мұнда жаңартыңыз.': ['Курс сохранён. Если он изменится, обновите его здесь.', 'Rate saved. Update it here if it changes.'],
    'Үй': ['Жильё', 'Home'],
    'Енгізілген мәндерді тексеріңіз.': ['Проверьте введённые значения.', 'Check the values you entered.'],
    'МАҚСАТ ҚОРЫ': ['ФОНД ЦЕЛИ', 'GOAL FUND'],
    'FINPATH · КӨЛІК': ['FINPATH · АВТОМОБИЛЬ', 'FINPATH · CAR'],
    'FINPATH · ҮЙ': ['FINPATH · ЖИЛЬЁ', 'FINPATH · HOME'],
    'FINPATH · ЗЕЙНЕТ': ['FINPATH · ПЕНСИЯ', 'FINPATH · RETIREMENT'],
    'FINPATH · БІЛІМ': ['FINPATH · ОБРАЗОВАНИЕ', 'FINPATH · EDUCATION'],
    'FINPATH · ТЕЛЕФОН': ['FINPATH · ТЕЛЕФОН', 'FINPATH · PHONE'],
    'Алғашқы көлікке немесе отбасылық автокөлікке қор жинау.': ['Накопления на первый или семейный автомобиль.', 'Saving for a first car or a family car.'],
    'Баспанаға бастапқы жарна немесе үй қорын қалыптастыру.': ['Первоначальный взнос за жильё или накопления на дом.', 'A down payment or a fund for a home.'],
    'Ұзақ мерзімді еркіндікке арналған капитал.': ['Капитал для долгосрочной финансовой свободы.', 'Capital for long-term financial freedom.'],
    'Оқу, курс немесе баланың білім қорына жинақ.': ['Накопления на учёбу, курсы или образование ребёнка.', 'Saving for studies, courses or a child’s education.'],
    'Құрылғы немесе байланысқа қажет қаражат.': ['Средства на устройство или связь.', 'Money for a device or phone plan.'],
    'Көлікке актив қосу →': ['Добавить актив для автомобиля →', 'Add an asset for the car →'],
    'Үйге актив қосу →': ['Добавить актив для жилья →', 'Add an asset for the home →'],
    'Зейнетке актив қосу →': ['Добавить актив для пенсии →', 'Add an asset for retirement →'],
    'Білімге актив қосу →': ['Добавить актив для образования →', 'Add an asset for education →'],
    'Телефонға актив қосу →': ['Добавить актив для телефона →', 'Add an asset for the phone →'],
    'Мақсат сомаларын әр картаға өзіңіз енгізіп, өзгерісті сақтаңыз.': ['Введите сумму цели в каждой карточке и сохраните изменения.', 'Enter a target amount on each card and save your changes.'],
    'Мақсатты таңдаңыз': ['Выберите цель', 'Choose a goal'],
    'Портфельден мақсатқа сәйкес бағытты белгілеңіз.': ['Отметьте в портфеле, к какой цели относится актив.', 'Mark in your portfolio which goal each asset is for.'],
    'Ай сайын ақша қосыңыз': ['Пополняйте каждый месяц', 'Add money every month'],
    'Тұрақты салым мақсат прогресін жылдамдатады.': ['Регулярные взносы ускоряют движение к цели.', 'Regular contributions speed up your progress.'],
    'Нәтижені бақылаңыз': ['Следите за результатом', 'Track the result'],
    'Нақты жиналған соманы, қалған қаражатты және пайызды салыстырыңыз.': ['Сравнивайте накопленную сумму, остаток и процент выполнения.', 'Compare the amount saved, the amount left and the percentage.'],
    'Компаниядағы үлес': ['Доля в компании', 'A share in a company'],
    'Қарыз міндеттемесі': ['Долговое обязательство', 'A debt obligation'],
    'Қор үлесі': ['Доля в фонде', 'A share in a fund'],
    'Тауар активі': ['Товарный актив', 'A commodity'],
    'Жылжымайтын мүлік': ['Недвижимость', 'Real estate'],
    'Нақты актив': ['Реальный актив', 'A physical asset'],
    'Цифрлық актив': ['Цифровой актив', 'A digital asset'],
    'Есте сақтаңыз': ['Запомните', 'Remember'],
    'Негізгі терминдер': ['Основные термины', 'Key terms'],
    'Өмірлік мысал': ['Пример из жизни', 'Real-life example'],
    'Өзіңді тексер': ['Проверь себя', 'Test yourself'],
    'Сабақ аяқталған': ['Урок пройден', 'Lesson completed'],
    'Сабақ жабық': ['Урок закрыт', 'Lesson locked'],
    'Жабу ×': ['Закрыть ×', 'Close ×'],
    'Оқу және қаржы көрсеткіштері': ['Показатели обучения и финансов', 'Learning and finance stats'],
    'Жетістіктер': ['Достижения', 'Achievements'],
    'Аккаунт ашылған күн': ['Дата создания аккаунта', 'Account created'],
    'Қауіпсіздік': ['Безопасность', 'Security'],
    'Қазіргі құпиясөз': ['Текущий пароль', 'Current password'],
    'Жаңа құпиясөз': ['Новый пароль', 'New password'],
    'Жаңа құпиясөзді қайталаңыз': ['Повторите новый пароль', 'Repeat the new password'],
    'Құпиясөзді ауыстыру': ['Сменить пароль', 'Change password'],
    'Аккаунт тек осы браузерде сақталады. Құпиясөз хэш түрінде сақталады, оны ешкім, тіпті FinPath та, көре алмайды.': ['Аккаунт хранится только в этом браузере. Пароль хранится в виде хэша: его никто не видит, даже FinPath.', 'Your account is stored only in this browser. The password is stored as a hash, so nobody can see it, not even FinPath.'],
    'Менің деректерім': ['Мои данные', 'My data'],
    'Деректерді жүктеп алу': ['Скачать данные', 'Download your data'],
    'Оқу барысы, портфель, мақсаттар және жазбалар бір JSON файлға сақталады. Құпиясөз хэші файлға кірмейді.': ['Прогресс обучения, портфель, цели и заметки сохраняются в один JSON-файл. Хэш пароля в файл не попадает.', 'Learning progress, portfolio, goals and notes are saved to one JSON file. The password hash is not included.'],
    'Файлды жүктеп алу': ['Скачать файл', 'Download file'],
    'Аккаунтты өшіру': ['Удалить аккаунт', 'Delete account'],
    'Аккаунт пен оның барлық деректері осы браузерден біржола өшіріледі. Бұл әрекетті қайтару мүмкін емес.': ['Аккаунт и все его данные будут удалены из этого браузера навсегда. Это действие нельзя отменить.', 'The account and all its data will be permanently deleted from this browser. This cannot be undone.'],
    'Растау үшін логиніңізді жазыңыз': ['Для подтверждения введите логин', 'Type your username to confirm'],
    'Жаңа құпиясөз кемінде 10 таңбадан тұруы керек.': ['Новый пароль должен содержать не менее 10 символов.', 'The new password must be at least 10 characters.'],
    'Жаңа құпиясөздер сәйкес келмейді.': ['Новые пароли не совпадают.', 'The new passwords do not match.'],
    'Жаңа құпиясөз қазіргісінен өзгеше болуы керек.': ['Новый пароль должен отличаться от текущего.', 'The new password must differ from the current one.'],
    'Құпиясөзде логин болмауы керек.': ['Пароль не должен содержать логин.', 'The password must not contain your username.'],
    'Қазіргі құпиясөз қате.': ['Текущий пароль неверный.', 'The current password is wrong.'],
    'Құпиясөз ауыстырылды.': ['Пароль изменён.', 'Password changed.'],
    'Портфель құны': ['Стоимость портфеля', 'Portfolio value'],
    'Теңгедегі бағам керек': ['Нужен курс тенге', 'Tenge rate needed'],
    'Тым көп сәтсіз әрекет болды. Біраз уақыттан кейін қайталаңыз.': ['Слишком много неудачных попыток. Повторите чуть позже.', 'Too many failed attempts. Please try again a little later.'],
    'Логин немесе құпиясөз қате. Аккаунт тек ол ашылған браузерде сақталады.': ['Неверный логин или пароль. Аккаунт хранится только в том браузере, где его создали.', 'Wrong username or password. An account is stored only in the browser where it was created.'],
    'Оқуды жалғастырыңыз, бюджет ойынын ойнаңыз немесе алғашқы мақсатыңызды қойыңыз.': ['Продолжите обучение, сыграйте в бюджетную игру или поставьте первую цель.', 'Continue learning, play the budget game or set your first goal.'],
    'Қысқаша шолу': ['Краткий обзор', 'Overview'],
    'Бюджет ойыны': ['Бюджетная игра', 'Budget game'],
    'Ең жақсы нәтиже': ['Лучший результат', 'Best score'],
    'Мақсаттарға бөлінген салым': ['Вложено в цели', 'Allocated to goals'],
    'Академияны ашу': ['Открыть академию', 'Open the academy'],
    'Портфельді ашу': ['Открыть портфель', 'Open the portfolio'],
    'Мақсаттарды ашу': ['Открыть цели', 'Open goals'],
    'Портфельге өту': ['Перейти в портфель', 'Go to the portfolio'],
    'Сатып алу құны': ['Стоимость покупки', 'Purchase cost'],
    'Оқуды жалғастыру': ['Продолжить обучение', 'Continue learning'],
    'КУРС КАРТАСЫ': ['КАРТА КУРСА', 'COURSE MAP'],
    '7 модуль ретімен': ['7 модулей по порядку', '7 modules in order'],
    'Келесі модуль алдыңғы модуль квизінен кемінде 4/5 алғанда ашылады. Әр модульден 140 XP жинауға болады.': ['Следующий модуль открывается, когда квиз предыдущего сдан минимум на 4/5. За каждый модуль можно получить 140 XP.', 'The next module unlocks once you score at least 4/5 on the previous quiz. Each module is worth up to 140 XP.'],
    '7 модуль. Әр модульде алдымен видеосабақ, содан кейін теория, соңында квиз. Әр қадам үшін XP жинап, деңгейіңді көтер.': ['7 модулей. В каждом сначала видеоурок, затем теория и в конце квиз. Получайте XP за каждый шаг и повышайте уровень.', '7 modules. Each starts with a video lesson, then theory, then a quiz. Earn XP for every step and level up.'],
    'Видео': ['Видео', 'Video'],
    'Теория': ['Теория', 'Theory'],
    'Квиз': ['Квиз', 'Quiz'],
    'ЖЕКЕ ОҚУ ДӘПТЕРІ · ҚОСЫМША': ['ЛИЧНАЯ ТЕТРАДЬ · ДОПОЛНИТЕЛЬНО', 'PERSONAL NOTEBOOK · EXTRA'],
    'ВИДЕОСАБАҚ': ['ВИДЕОУРОК', 'VIDEO LESSON'],
    'Видео жүктелмеді. Интернет байланысын тексеріп, бетті қайта ашыңыз.': ['Видео не загрузилось. Проверьте подключение к интернету и откройте страницу заново.', 'The video did not load. Check your internet connection and reopen the page.'],
    'Жауапты тексеру': ['Проверить ответ', 'Check answer'],
    'нақты тарихи есеп': ['расчёт по реальной истории', 'calculation on real history'],
    'Нақты тарихи дерек · Yahoo Finance': ['Реальные исторические данные · Yahoo Finance', 'Real historical data · Yahoo Finance'],
    'Нақты айлық жабылу бағалары': ['Реальные месячные цены закрытия', 'Real monthly closing prices'],
    'Жоғары': ['Высокий', 'High'],
    'Сценарийді есептеу үшін өз кіріс және құбылмалылық мәндеріңізді енгізіңіз.': ['Чтобы рассчитать сценарий, введите свои значения доходности и волатильности.', 'Enter your own return and volatility values to calculate the scenario.'],
    'Бастапқы сома, ₸': ['Начальная сумма, ₸', 'Starting amount, ₸'],
    'Келесі баланс = баланс × exp(айлық дрейф + құбылмалылық × кездейсоқ шама) + айлық салым': ['Следующий баланс = баланс × exp(месячный дрейф + волатильность × случайная величина) + месячный взнос', 'Next balance = balance × exp(monthly drift + volatility × random value) + monthly contribution'],
    '5-процентиль — нәтижелердің шамамен 5%-ы бұдан төмен болған шек; медиана — ортасындағы сценарий; 95-процентиль — нәтижелердің шамамен 95%-ы бұдан төмен болған шек. Бұлар кепілдік немесе нарық болжамы емес.': ['5-й процентиль — уровень, ниже которого оказались около 5% результатов; медиана — средний сценарий; 95-й процентиль — уровень, ниже которого оказались около 95% результатов. Это не гарантия и не прогноз рынка.', '5th percentile: about 5% of outcomes ended below this level; median: the middle scenario; 95th percentile: about 95% of outcomes ended below this level. These are not a guarantee or a market forecast.'],
    'Өз мәндеріңізді енгізіп, есепті іске қосыңыз': ['Введите свои значения и запустите расчёт', 'Enter your values and run the calculation'],
    'Monte Carlo калькуляторын толтыру нұсқаулығы': ['Как заполнить калькулятор Монте-Карло', 'How to fill in the Monte Carlo calculator'],
    'Нақты жылдық кіріс · дәл': ['Реальная годовая доходность · точно', 'Real annual return · exact'],
    'Жуық нақты кіріс · i − π': ['Приближённая реальная доходность · i − π', 'Approximate real return · i − π'],
    'акция': ['акций', 'shares'],
    'трой унция': ['тройских унций', 'troy ounces'],
    'индекс бірлігі': ['единиц индекса', 'index units'],
    'бірлік': ['единиц', 'units'],
    'Tesla: компания есептері, электр көлігі нарығы және технологиялық сектор факторлары.': ['Tesla: отчётность компании, рынок электромобилей и факторы технологического сектора.', 'Tesla: company earnings, the electric vehicle market and tech-sector factors.'],
    'Apple: құрылғылар сатылымы, қызметтер сегменті және компания есептері.': ['Apple: продажи устройств, сегмент сервисов и отчётность компании.', 'Apple: device sales, the services segment and company earnings.'],
    'NVIDIA: чиптерге сұраныс, дата-орталықтар және технологиялық сектор факторлары.': ['NVIDIA: спрос на чипы, дата-центры и факторы технологического сектора.', 'NVIDIA: chip demand, data centers and tech-sector factors.'],
    'Gold: мөлшерлеме, доллар және инфляция — бағасына ықпал ететін факторлар.': ['Gold: ставки, доллар и инфляция — факторы, влияющие на цену.', 'Gold: interest rates, the dollar and inflation drive the price.'],
    'S&P 500: компания табысы, пайыздық мөлшерлеме және экономикалық өсім — негізгі факторлар.': ['S&P 500: прибыль компаний, процентные ставки и экономический рост — основные факторы.', 'S&P 500: company profits, interest rates and economic growth are the main factors.'],
    'NASDAQ 100: технология секторындағы өзгерістер мен пайыздық мөлшерлеме — негізгі факторлар.': ['NASDAQ 100: изменения в технологическом секторе и процентные ставки — основные факторы.', 'NASDAQ 100: changes in the tech sector and interest rates are the main factors.'],
    'Bitcoin: жоғары құбылмалылық пен цифрлық активтер нарығының өзгерістері.': ['Bitcoin: высокая волатильность и изменения рынка цифровых активов.', 'Bitcoin: high volatility and changes in the digital asset market.'],
    'EUR/USD: орталық банктердің шешімдері мен валюталық нарық қозғалысы.': ['EUR/USD: решения центральных банков и движение валютного рынка.', 'EUR/USD: central bank decisions and currency market moves.'],
    'Нарық деректері тек жергілікті серверде қолжетімді (npm start).': ['Рыночные данные доступны только на локальном сервере (npm start).', 'Market data is only available on the local server (npm start).'],
    'Бұл — оқу симуляторы: нақты ақша салынбайды және брокерге тапсырыс жіберілмейді.': ['Это учебный симулятор: реальные деньги не вкладываются, поручения брокеру не отправляются.', 'This is a learning simulator: no real money is invested and no orders are sent to a broker.'],
    'Портфеліңізде компания акциясы жоқ. Компания қоссаңыз, оған қатысты жаңалықтар осы жерде көрсетіледі.': ['В вашем портфеле пока нет акций компаний. Добавьте компанию, чтобы видеть связанные с ней новости здесь.', 'Your portfolio has no company stocks yet. Add a company to see related news here.'],
    'Салым ретінде енгізілгені': ['Внесено на цели', 'Contributed toward goals'],
    'Мақсат сомасы, ₸': ['Сумма цели, ₸', 'Goal amount, ₸'],
    'Өз соманы енгізіңіз': ['Введите свою сумму', 'Enter your amount'],
    'Мақсат сомасы енгізілмеген': ['Сумма цели не указана', 'Goal amount not set'],
    'Барлық жаңалықтарды ашу →': ['Открыть все новости →', 'Open all news →'],
    'Инвестор үшін маңызы': ['Значение для инвестора', 'Why it matters to investors'],
    'Дереккөз:': ['Источник:', 'Source:'],
    'Портфеліңізде бар': ['Есть в вашем портфеле', 'In your portfolio'],
    'Apple 2026 қаржы жылының төртінші тоқсанын қорытындылады': ['Apple подвела итоги четвёртого квартала 2026 финансового года', 'Apple reports fourth-quarter 2026 results'],
    'Apple тоқсандық түсімін 114,5 млрд долларға жеткізгенін хабарлады: бұл өткен жылмен салыстырғанда 12% жоғары. Services түсімі жаңа рекордқа жетті, ал акцияға шаққандағы пайда 2,10 доллар болды.': ['Apple сообщила о квартальной выручке в 114,5 млрд долларов — на 12% больше, чем годом ранее. Выручка Services достигла рекорда, прибыль на акцию составила 2,10 доллара.', 'Apple reported quarterly revenue of $114.5 billion, up 12% year over year. Services revenue reached a record, and earnings per share were $2.10.'],
    'Рекордтық түсім, Services өсімі және 28 млрд доллар операциялық ақша ағыны компанияның қаржылық тұрақтылығын бағалауға көмектеседі.': ['Рекордная выручка, рост Services и операционный денежный поток в 28 млрд долларов помогают оценить финансовое положение компании.', 'Record revenue, Services growth, and $28 billion in operating cash flow help assess the company’s financial position.'],
    'Apple Health жаңартуы көбірек тілге қолдау қосты': ['Обновление Apple Health добавило поддержку новых языков', 'Apple Health update adds support for more languages'],
    'Жаңартылған Health қолданбасы Apple Intelligence негізінде жұмыс істейді. Жаңа Insights, For You және Longevity бөлімдері денсаулық көрсеткіштерін жекелендіріп талдауға мүмкіндік береді; жаңарту әзірге iOS 27.3 developer beta нұсқасында.': ['Обновлённое приложение Health использует Apple Intelligence. Новые разделы Insights, For You и Longevity персонализируют анализ показателей здоровья; пока обновление доступно в бета-версии iOS 27.3 для разработчиков.', 'The redesigned Health app uses Apple Intelligence. New Insights, For You, and Longevity features personalize health insights; the update is currently in the iOS 27.3 developer beta.'],
    'Бұл жаңалық Apple экожүйесіндегі қызметтер мен AI мүмкіндіктерінің қолданылуын арттыруы мүмкін, бірақ нақты қаржылық әсері әлі белгісіз.': ['Это может повысить использование сервисов Apple и функций ИИ, однако финансовый эффект пока неизвестен.', 'This may increase use of Apple services and AI features, but the financial impact is not yet known.'],
    'NVIDIA 6G зерттеулеріне арналған ашық құралдардың қолданылуы артқанын хабарлады': ['NVIDIA сообщает о росте использования открытых инструментов для исследований 6G', 'NVIDIA reports increased use of open tools for 6G research'],
    'NVIDIA мәліметінше, AI Aerial және Sionna құралдарын әзірлеушілердің қолдануы бір жылда 10 есе өскен, ал 5G/6G ашық құралдары 1 млн-нан көп жүктелген. Платформаларды әлем бойынша 8 000-нан астам зерттеу және академиялық ұйым пайдаланады.': ['По данным NVIDIA, за год использование инструментов AI Aerial и Sionna разработчиками выросло в 10 раз, а открытые инструменты 5G/6G скачали более миллиона раз. Платформами пользуются свыше 8 000 исследовательских и академических организаций.', 'NVIDIA says developer use of its AI Aerial and Sionna tools grew tenfold in a year, while its open 5G/6G tools had over one million downloads. More than 8,000 research and academic organizations use the platforms.'],
    'Бұл GPU, edge AI және телеком инфрақұрылымы арасындағы ұзақ мерзімді сұранысты көрсетеді; бұл тоқсандық табыс болжамы емес.': ['Это может указывать на долгосрочный спрос на GPU, периферийный ИИ и телеком-инфраструктуру, но не является прогнозом квартальной выручки.', 'This points to potential long-term demand across GPUs, edge AI, and telecom infrastructure; it is not a quarterly revenue forecast.'],
    'NVIDIA үшінші тоқсан нәтижелерін 17 қарашада жариялайды': ['NVIDIA опубликует результаты третьего квартала 17 ноября', 'NVIDIA to report third-quarter results on November 17'],
    'Компания 2027 қаржы жылының үшінші тоқсаны бойынша есепті 17 қарашада жариялап, сол күні талдау конференциясын өткізетінін хабарлады. Тоқсан 25 қазанда аяқталған.': ['Компания сообщила, что опубликует результаты третьего квартала 2027 финансового года 17 ноября и проведёт в тот же день конференцию. Квартал завершился 25 октября.', 'The company said it will report third-quarter fiscal 2027 results and hold a conference call on November 17. The quarter ended October 25.'],
    'Есеп жарияланғанға дейінгі күту акция құбылмалылығын арттыруы мүмкін. Нақты қорытынды тек компанияның есептерінен кейін жасалады.': ['Ожидания перед публикацией отчёта могут повысить волатильность акций. Выводы можно будет сделать после выхода отчётности компании.', 'Expectations ahead of an earnings release may increase share volatility. Conclusions should wait for the company’s actual report.'],
    'Apple акциясына жад чиптерінің бағасы қысым түсірді': ['Рост цен на чипы памяти оказал давление на акции Apple', 'Memory chip prices weigh on Apple shares'],
    'TIKR мақаласында Apple акциясының шамамен 4% төмендегені және компанияның келесі тоқсанға жалпы маржа болжамы 45–46% болғаны жазылған. Мақалада сарапшылар күткен 46,3% деңгейімен салыстырған.': ['В статье TIKR говорится, что акции Apple снизились примерно на 4%, а прогноз валовой маржи компании на следующий квартал составил 45–46% против ожидавшихся аналитиками 46,3%.', 'A TIKR article says Apple shares fell about 4% and the company forecast a 45–46% gross margin for the next quarter, versus analysts’ 46.3% expectation.'],
    'Маржа болжамы — табыс пен шығынды салыстыруға арналған бір көрсеткіш; бұл акцияның келесі бағытын өздігінен анықтамайды.': ['Прогноз маржи — один из показателей соотношения выручки и затрат; сам по себе он не определяет дальнейшее движение акций.', 'A margin forecast is one measure of revenue relative to costs; it does not determine the stock’s future direction by itself.'],
    'Anthropic өнімдері Microsoft-тың бағдарламалық бизнесіне бәсеке тудыруы мүмкін': ['Продукты Anthropic могут усилить конкуренцию для программного бизнеса Microsoft', 'Anthropic products may challenge Microsoft’s software business'],
    'Yahoo Finance жариялаған материал Anthropic-тің жаңа өнімдерін Microsoft-тың бағдарламалық жасақтама бизнесі үшін ықтимал бәсекелік фактор ретінде қарастырады.': ['В материале Yahoo Finance новые продукты Anthropic рассматриваются как потенциальный конкурентный фактор для программного бизнеса Microsoft.', 'A Yahoo Finance article views Anthropic’s new products as a potential competitive factor for Microsoft’s software business.'],
    'Бұл — бәсеке туралы сараптамалық мақала. Нақты ықпалды бағалау үшін Microsoft есептеріндегі Azure және өнімдер түсімін тексеріңіз.': ['Это аналитический материал о конкуренции. Чтобы оценить влияние, проверьте выручку Azure и продуктов в отчётности Microsoft.', 'This is analysis about competition. Review Microsoft’s reported Azure and product revenue to assess any impact.'],
    'CoreWeave есебінен кейін NVIDIA мен чип өндірушілерінің акциялары көтерілді': ['После отчёта CoreWeave выросли акции NVIDIA и производителей чипов', 'NVIDIA and chip stocks rise after CoreWeave report'],
    'Yahoo Finance материалы CoreWeave нәтижелері AI инфрақұрылымына жұмсалатын шығынға қатысты алаңдаушылықты азайтып, NVIDIA, AMD және Broadcom акцияларының өсуімен тұспа-тұс келгенін хабарлайды.': ['По данным Yahoo Finance, результаты CoreWeave снизили опасения по поводу расходов на инфраструктуру ИИ и совпали с ростом акций NVIDIA, AMD и Broadcom.', 'Yahoo Finance reports that CoreWeave’s results eased concerns about AI infrastructure spending and coincided with gains in NVIDIA, AMD, and Broadcom shares.'],
    'Бір күндік нарық қозғалысы ұзақ мерзімді сұранысты дәлелдемейді; компаниялардың есептері мен капиталдық шығындарын жеке тексерген жөн.': ['Движение рынка за один день не доказывает долгосрочный спрос; отдельно изучите отчётность и капитальные затраты компаний.', 'A one-day market move does not prove long-term demand; review company reports and capital expenditures separately.'],
    'Amazon Ring желісіндегі үйге арналған ұшатын қауіпсіздік камерасын таныстырды': ['Amazon представила летающую домашнюю камеру безопасности Ring', 'Amazon unveils a flying Ring home security camera'],
    'Yahoo Finance жариялаған материалда Ring бренді үй мен бизнеске арналған екі автономды қауіпсіздік құрылғысын таныстырғаны айтылады; тақырыпта құрылғы бағасы 250 доллар деп көрсетілген.': ['В материале Yahoo Finance говорится, что бренд Ring представил два автономных устройства безопасности для дома и бизнеса; в заголовке указана цена устройства в 250 долларов.', 'Yahoo Finance says Ring introduced two autonomous security devices for homes and businesses; the article headline lists one device at $250.'],
    'Жаңа құрылғы — өнім жаңалығы. Оның сатылымға және Amazon-ның жалпы түсіміне әсері кейінгі есептерден ғана көрінуі мүмкін.': ['Это новость о продукте. Влияние на продажи и общую выручку Amazon может стать понятно только из последующих отчётов.', 'This is a product announcement. Any effect on sales and Amazon’s overall revenue may only become clear in later reports.'],
    'Google мен Meta онлайн жаңалықтарға қатысты жаңа ережеге қарсы пікір білдірді': ['Google и Meta выступили против новых правил об онлайн-новостях', 'Google and Meta oppose proposed online news rules'],
    'Yahoo Finance материалы қаралып жатқан заң цифрлық платформалардан жаңалық сілтемелерін көрсету үшін баспагерлерге өтемақы төлеуді және жасанды интеллектке қатысты ережелерді енгізуді ұсынатынын түсіндіреді.': ['В материале Yahoo Finance объясняется, что рассматриваемый законопроект предлагает обязать цифровые платформы платить издателям за показ ссылок на новости и вводит правила для искусственного интеллекта.', 'Yahoo Finance explains that the proposed law would require digital platforms to compensate publishers for displaying news links and would introduce AI-related rules.'],
    'Бұл — реттеу туралы талқылау; шешімнің нәтижесі әлі белгісіз. Заң жобасының кейінгі мәртебесін дереккөзден тексеріңіз.': ['Это обсуждение регулирования, и исход пока неизвестен. Проверьте дальнейший статус законопроекта в первоисточнике.', 'This is a regulatory debate with an unknown outcome. Check the bill’s status with the original source.'],
    'Meta компаниясының инфрақұрылым жетекшісі 2027 жылдың басында қызметтен кетеді': ['Глава инфраструктуры Meta покинет должность в начале 2027 года', 'Meta infrastructure chief to leave role in early 2027'],
    'Bloomberg дерегіне сүйенген материалда Meta-ның инфрақұрылым жетекшісі әрі инженерлік бөлімнің тең басшысы Сантос Джанарджан 2027 жылдың басында қызметтен кетіп, операциялық міндеттерді Дэйв Браунға тапсыратыны хабарланған.': ['В материале со ссылкой на Bloomberg сообщается, что руководитель инфраструктуры Meta и сопредседатель инженерного подразделения Сантос Джанарджан уйдёт с должности в начале 2027 года, передав операционные обязанности Дэйву Брауну.', 'A Bloomberg-sourced report says Meta infrastructure chief and engineering co-head Santosh Janardhan will leave in early 2027, handing operational duties to Dave Brown.'],
    'Жетекшілік ауысуы AI инфрақұрылымына салынатын шығынды басқаруға қатысты; компанияның алдағы есептері шығын мен жоспардың өзгерісін нақтылайды.': ['Смена руководителя связана с управлением расходами на инфраструктуру ИИ; будущая отчётность компании покажет изменения затрат и планов.', 'The leadership change concerns AI infrastructure spending; future company reports may clarify any changes to costs and plans.'],
    'Финляндия Tesla жүргізушіге көмек жүйесін мақұлдады; ЕО шешімі әлі күтілуде': ['Финляндия одобрила систему помощи водителю Tesla; решение ЕС ожидается', 'Finland approves Tesla driver-assistance system; EU decision pending'],
    '24/7 Wall St. материалы Финляндия Tesla-ның жүргізушіге көмек көрсету жүйесін мақұлдағанын, ал Еуропалық Одақ деңгейіндегі дауыс беру әлі күтіліп отырғанын хабарлайды.': ['По данным 24/7 Wall St., Финляндия одобрила систему помощи водителю Tesla, а голосование на уровне Европейского союза ещё ожидается.', '24/7 Wall St. reports that Finland approved Tesla’s driver-assistance system, while an EU-level vote is still pending.'],
    'Бір елдің мақұлдауы бүкіл Еуропалық Одаққа автоматты түрде таралмайды. Нарық мүмкіндігін бағалағанда келесі реттеуші шешімдерді тексеріңіз.': ['Одобрение в одной стране автоматически не распространяется на весь Евросоюз. При оценке рынка следите за дальнейшими решениями регуляторов.', 'Approval in one country does not automatically apply across the EU. Check subsequent regulatory decisions when assessing the market.'],
    'Broadcom акциясы чиптерге қатысты сараптамалық пікірден кейін көтерілді': ['Акции Broadcom выросли после аналитического комментария о чипах', 'Broadcom shares rise after chip-related analyst commentary'],
    'Yahoo Finance материалында Goldman Sachs Broadcom бағасын талқылағаны және компанияның Anthropic-ке қатысты инвестициялық жоспар туралы мәлімдегені баяндалады.': ['В материале Yahoo Finance говорится, что Goldman Sachs обсуждал оценку Broadcom, а компания сообщила об инвестиционном плане, связанном с Anthropic.', 'Yahoo Finance says Goldman Sachs discussed Broadcom’s valuation and the company announced an investment plan related to Anthropic.'],
    'Сарапшылардың бағалауы мен компания мәлімдемесін ажыратыңыз; мақаладағы пікір акцияның болашақ кірісіне кепіл болмайды.': ['Различайте оценки аналитиков и заявления компании; мнение в статье не гарантирует будущую доходность акций.', 'Distinguish analyst opinions from company statements; an article’s view does not guarantee future stock returns.'],
    'Bank of America Walmart бойынша баға межесін көтерді': ['Bank of America повысил целевую цену акций Walmart', 'Bank of America raises Walmart price target'],
    'Proactive Investors мәліметінше, Bank of America Walmart акциясының нысаналы бағасын 126-дан 139 долларға көтеріп, нарық үлесі мен пайданың өсу мүмкіндігін атаған.': ['По данным Proactive Investors, Bank of America повысил целевую цену акций Walmart со 126 до 139 долларов, сославшись на долю рынка и потенциал роста прибыли.', 'Proactive Investors reports that Bank of America raised its Walmart price target from $126 to $139, citing market share and potential earnings growth.'],
    'Нысаналы баға — банк сарапшысының болжамы, нақты баға немесе компанияның уәдесі емес.': ['Целевая цена — прогноз банковского аналитика, а не фактическая цена или обещание компании.', 'A price target is a bank analyst’s forecast, not an actual price or company promise.'],
    'Berkshire есебінде бас директордың капитал бөлу тәсілі талданды': ['В отчёте Berkshire анализируется подход генерального директора к распределению капитала', 'Berkshire report examines CEO’s approach to capital allocation'],
    'Yahoo Finance материалында Berkshire Hathaway-дің қаржылық есебі мен Грег Абельдің капитал бөлу стратегиясы қарастырылған.': ['В материале Yahoo Finance рассматривается финансовая отчётность Berkshire Hathaway и стратегия распределения капитала Грега Абеля.', 'Yahoo Finance reviews Berkshire Hathaway’s financial report and Greg Abel’s capital allocation strategy.'],
    'Конгломераттың көрсеткішін бағалағанда оның әртүрлі бизнес бөлімдерінің нәтижесі мен капитал бөлу шешімдерін бірге қараңыз.': ['Оценивая конгломерат, рассматривайте результаты разных подразделений вместе с решениями о распределении капитала.', 'When assessing a conglomerate, consider the performance of its businesses alongside capital allocation decisions.'],
    'Apple логотипі': ['Логотип Apple', 'Apple logo'],
    'Apple Health қолданбасының жаңартылған интерфейсі': ['Обновлённый интерфейс приложения Apple Health', 'Redesigned Apple Health app interface'],
    'NVIDIA 6G желілеріне арналған технологиялық материал': ['Материал NVIDIA о технологиях для сетей 6G', 'NVIDIA technology material for 6G networks'],
    'NVIDIA логотипі': ['Логотип NVIDIA', 'NVIDIA logo'],
    'Apple компаниясының логотипі': ['Логотип Apple', 'Apple company logo']
  };
  const allPhraseTranslations = { ...phraseTranslations, ...lessonPhraseTranslations };
  let uiPreferences = { language: 'kk', theme: 'light' };
  const phraseAliases = new Map();
  const i18nPhraseKeys = new Map();
  const originalTextNodes = new WeakMap();
  const originalAttributeValues = new WeakMap();
  const languageOrder = { ru: 0, en: 1 };
  Object.entries(allPhraseTranslations).forEach(([source, localized]) => {
    phraseAliases.set(source, source);
    localized.forEach((value) => phraseAliases.set(value, source));
  });
  Object.entries(translations).forEach(([locale, dictionary]) => {
    Object.entries(dictionary).forEach(([key, value]) => {
      const source = translations.kk[key];
      if (source) {
        phraseAliases.set(value, source);
        phraseAliases.set(source, source);
        i18nPhraseKeys.set(value, key);
        i18nPhraseKeys.set(source, key);
      }
    });
  });
  function localizePhrase(value, language) {
    const source = phraseAliases.get(value);
    if (source && allPhraseTranslations[source]) {
      if (language === 'kk') return source;
      return allPhraseTranslations[source][languageOrder[language]] ?? source;
    }
    const translationKey = i18nPhraseKeys.get(value);
    if (translationKey) return translations[language][translationKey] || value;
    return localizeDynamicPhrase(value, language);
  }
  function localizeDynamicPhrase(value, language) {
    if (language === 'kk') return value;
    const patterns = language === 'ru'
      ? [
        [/^(\d+) \/ (\d+) сабақ$/, (_, done, total) => `${done} / ${total} уроков`],
        [/^(\d+(?:[.,]\d+)?) жыл$/, (_, years) => `${years} лет`],
        [/^(\d+)-жыл соңы$/, (_, year) => `конец ${year}-го года`],
        [/^Өз салымы: (.+)$/, (_, amount) => `Внесено: ${amount}`],
        [/^Өсім: (.+)$/, (_, amount) => `Прирост: ${amount}`],
        [/^Өзгеріс: (.+)$/, (_, amount) => `Изменение: ${amount}`],
        [/^Мақсат: (.+)$/, (_, amount) => `Цель: ${amount}`],
        [/^Қалды: (.+)$/, (_, amount) => `Осталось: ${amount}`],
        [/^(\d+) сценарий$/, (_, count) => `${count} сценариев`],
        [/^Сәлем, (.+)!$/, (_, name) => `Здравствуйте, ${name}!`],
        [/^(\d+) күн$/, (_, days) => `${days} дней`],
        [/^Сатып алу (.+)$/, (_, price) => `Покупка ${price}`],
        [/^Соңғы енгізілген баға, (.+)$/, (_, currency) => `Последняя введённая цена, ${currency}`],
        [/^Соңғы нарық бағасы, (.+) \/ (.+)$/, (_, currency, unit) => `Последняя рыночная цена, ${currency} / ${unit}`],
        [/^(.+) бойынша тарихи бағалар жүктелуде\.\.\.$/, (_, asset) => `Загружаются исторические цены ${asset}...`],
        [/^(.+) · (\d+) ай$/, (_, asset, months) => `${asset} · ${months} мес.`],
        [/^Соңғы дерек: (.+)$/, (_, date) => `Последнее обновление: ${date}`],
        [/^МОДУЛЬ (\d+) \/ (\d+)$/, (_, current, total) => `МОДУЛЬ ${current} / ${total}`],
        [/^МОДУЛЬ (\d+) · НЕГІЗГІ САБАҚ$/, (_, number) => `МОДУЛЬ ${number} · ОСНОВНОЙ УРОК`],
        [/^Бұл сабақта: (.+)$/, (_, topics) => `В этом уроке: ${topics.split(' · ').map((topic) => localizePhrase(topic, language)).join(' · ')}`],
        [/^Келесі сабақ: (.+) →$/, (_, title) => `Следующий урок: ${localizePhrase(title, language)} →`],
        [/^(\d+)-жыл: номинал (.+), сатып алу қабілеті (.+)$/, (_, year, nominal, real) => `${year}-й год: номинальная сумма ${nominal}, покупательная способность ${real}`],
        [/^(.+) мақсаты$/, (_, goal) => `Цель: ${goal}`],
        [/^Салынғаны (.+) · (.+)$/, (_, usd, kzt) => `Вложено ${usd} · ${localizePhrase(kzt, language)}`],
        [/^(.+) · Портфеліңізде бар$/, (_, meta) => `${meta} · Есть в вашем портфеле`],
        [/^Дереккөз: (.+) · Yahoo Finance арқылы ↗$/, (_, source) => `Источник: ${source} · через Yahoo Finance ↗`],
        [/^Дереккөз: (.+) ↗$/, (_, source) => `Источник: ${source} ↗`],
        [/^(.+) · енгізілген бағалар бойынша$/, (_, value) => `${value} · по введённым ценам`],
        [/^(.+) · сатып алу құны$/, (_, value) => `${value} · стоимость покупки`],
        [/^(.+) · USD салынған$/, (_, value) => `${value} · USD вложено`],
        [/^Осы сомаға алынатын (.+) саны$/, (_, unit) => `Количество ${localizePhrase(unit, language)} на эту сумму`],
        [/^(.+) үшін соңғы көрген баға мен сатып алған саныңызды енгізіңіз\.$/, (_, asset) => `Для ${asset} введите последнюю увиденную цену и купленное количество.`],
        [/^(.+) · (.+) · қалды: (.+)$/, (_, amounts, percent, left) => `${amounts} · ${percent} · осталось: ${left}`],
        [/^(.+) позициясын өшіру$/, (_, asset) => `Удалить позицию ${asset}`],
        [/^(\S+) (.+) соңғы енгізілген бағасы (\S+)$/, (_, asset, unit, currency) => `${asset}: последняя введённая цена (${localizePhrase(unit, language)}), ${currency}`],
        [/^(.+) мақсатының сомасы$/, (_, goal) => `Сумма цели «${localizePhrase(goal, language)}»`],
        [/^(.+) мақсатының орындалуы$/, (_, goal) => `Выполнение цели «${localizePhrase(goal, language)}»`],
        [/^Ескеріңіз: (.+)$/, (_, risk) => `Учтите: ${localizePhrase(risk, language)}`],
        [/^(.+)\. Алдыңғы модуль тестінен соң ашылады\.$/, (_, title) => `${localizePhrase(title, language)}. Откроется после теста предыдущего модуля.`],
        [/^(.+) Есеп (\S+)–(\S+) аралығындағы нақты жабылу бағаларына негізделген\. Соңғы қолжетімді жабылу бағасы: (\S+)\. Өткен нәтиже болашақ кіріске кепілдік бермейді\.$/, (_, factors, from, to, price) => `${localizePhrase(factors, language)} Расчёт основан на реальных ценах закрытия с ${from} по ${to}. Последняя доступная цена закрытия: ${price}. Прошлые результаты не гарантируют будущую доходность.`],
        [/^Осы тарихи кезеңдегі CAGR (\S+), жылдық құбылмалылық (\S+), ең терең төмендеу (\S+)\. Бұл өткен деректің есебі, болашақ нәтижесінің болжамы емес\.$/, (_, cagr, vol, drawdown) => `За этот исторический период CAGR ${cagr}, годовая волатильность ${vol}, максимальная просадка ${drawdown}. Это расчёт по прошлым данным, а не прогноз будущего результата.`],
        [/^Қайта ойланып көр\. (.+)$/, (_, text) => `Подумайте ещё раз. ${localizePhrase(`Дұрыс. ${text}`, language).replace(/^Верно\.\s*/, '')}`]
      ]
      : [
        [/^(\d+) \/ (\d+) сабақ$/, (_, done, total) => `${done} / ${total} lessons`],
        [/^(\d+(?:[.,]\d+)?) жыл$/, (_, years) => `${years} years`],
        [/^(\d+)-жыл соңы$/, (_, year) => `end of year ${year}`],
        [/^Өз салымы: (.+)$/, (_, amount) => `Contributed: ${amount}`],
        [/^Өсім: (.+)$/, (_, amount) => `Growth: ${amount}`],
        [/^Өзгеріс: (.+)$/, (_, amount) => `Change: ${amount}`],
        [/^Мақсат: (.+)$/, (_, amount) => `Goal: ${amount}`],
        [/^Қалды: (.+)$/, (_, amount) => `Remaining: ${amount}`],
        [/^(\d+) сценарий$/, (_, count) => `${count} scenarios`],
        [/^Сәлем, (.+)!$/, (_, name) => `Hello, ${name}!`],
        [/^(\d+) күн$/, (_, days) => `${days} days`],
        [/^Сатып алу (.+)$/, (_, price) => `Purchase ${price}`],
        [/^Соңғы енгізілген баға, (.+)$/, (_, currency) => `Latest entered price, ${currency}`],
        [/^Соңғы нарық бағасы, (.+) \/ (.+)$/, (_, currency, unit) => `Latest market price, ${currency} / ${unit}`],
        [/^(.+) бойынша тарихи бағалар жүктелуде\.\.\.$/, (_, asset) => `Loading historical prices for ${asset}...`],
        [/^(.+) · (\d+) ай$/, (_, asset, months) => `${asset} · ${months} months`],
        [/^Соңғы дерек: (.+)$/, (_, date) => `Latest update: ${date}`],
        [/^МОДУЛЬ (\d+) \/ (\d+)$/, (_, current, total) => `MODULE ${current} / ${total}`],
        [/^МОДУЛЬ (\d+) · НЕГІЗГІ САБАҚ$/, (_, number) => `MODULE ${number} · CORE LESSON`],
        [/^Бұл сабақта: (.+)$/, (_, topics) => `In this lesson: ${topics.split(' · ').map((topic) => localizePhrase(topic, language)).join(' · ')}`],
        [/^Келесі сабақ: (.+) →$/, (_, title) => `Next lesson: ${localizePhrase(title, language)} →`],
        [/^(\d+)-жыл: номинал (.+), сатып алу қабілеті (.+)$/, (_, year, nominal, real) => `Year ${year}: nominal value ${nominal}, purchasing power ${real}`],
        [/^(.+) мақсаты$/, (_, goal) => `${goal} goal`],
        [/^Салынғаны (.+) · (.+)$/, (_, usd, kzt) => `Invested ${usd} · ${localizePhrase(kzt, language)}`],
        [/^(.+) · Портфеліңізде бар$/, (_, meta) => `${meta} · In your portfolio`],
        [/^Дереккөз: (.+) · Yahoo Finance арқылы ↗$/, (_, source) => `Source: ${source} · via Yahoo Finance ↗`],
        [/^Дереккөз: (.+) ↗$/, (_, source) => `Source: ${source} ↗`],
        [/^(.+) · енгізілген бағалар бойынша$/, (_, value) => `${value} · at the prices you entered`],
        [/^(.+) · сатып алу құны$/, (_, value) => `${value} · purchase cost`],
        [/^(.+) · USD салынған$/, (_, value) => `${value} · USD invested`],
        [/^Осы сомаға алынатын (.+) саны$/, (_, unit) => `Number of ${localizePhrase(unit, language)} bought for this amount`],
        [/^(.+) үшін соңғы көрген баға мен сатып алған саныңызды енгізіңіз\.$/, (_, asset) => `For ${asset}, enter the latest price you saw and the quantity you bought.`],
        [/^(.+) · (.+) · қалды: (.+)$/, (_, amounts, percent, left) => `${amounts} · ${percent} · left: ${left}`],
        [/^(.+) позициясын өшіру$/, (_, asset) => `Remove ${asset} position`],
        [/^(\S+) (.+) соңғы енгізілген бағасы (\S+)$/, (_, asset, unit, currency) => `${asset} latest entered price per ${localizePhrase(unit, language)}, ${currency}`],
        [/^(.+) мақсатының сомасы$/, (_, goal) => `${localizePhrase(goal, language)} goal amount`],
        [/^(.+) мақсатының орындалуы$/, (_, goal) => `${localizePhrase(goal, language)} goal progress`],
        [/^Ескеріңіз: (.+)$/, (_, risk) => `Watch out: ${localizePhrase(risk, language)}`],
        [/^(.+)\. Алдыңғы модуль тестінен соң ашылады\.$/, (_, title) => `${localizePhrase(title, language)}. Unlocks after the previous module’s quiz.`],
        [/^(.+) Есеп (\S+)–(\S+) аралығындағы нақты жабылу бағаларына негізделген\. Соңғы қолжетімді жабылу бағасы: (\S+)\. Өткен нәтиже болашақ кіріске кепілдік бермейді\.$/, (_, factors, from, to, price) => `${localizePhrase(factors, language)} Based on real closing prices from ${from} to ${to}. Latest available close: ${price}. Past performance does not guarantee future returns.`],
        [/^Осы тарихи кезеңдегі CAGR (\S+), жылдық құбылмалылық (\S+), ең терең төмендеу (\S+)\. Бұл өткен деректің есебі, болашақ нәтижесінің болжамы емес\.$/, (_, cagr, vol, drawdown) => `Over this historical period: CAGR ${cagr}, annual volatility ${vol}, maximum drawdown ${drawdown}. This is a calculation on past data, not a forecast.`],
        [/^Қайта ойланып көр\. (.+)$/, (_, text) => `Think again. ${localizePhrase(`Дұрыс. ${text}`, language).replace(/^Correct\.\s*/, '')}`]
      ];
    const matchPattern = patterns.find(([pattern]) => pattern.test(value));
    return matchPattern ? value.replace(matchPattern[0], matchPattern[1]) : value;
  }
  function localizeTextNode(node, language) {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const trimmed = original.trim();
    if (!trimmed) return;
    const leading = original.slice(0, original.indexOf(trimmed));
    const trailing = original.slice(original.lastIndexOf(trimmed) + trimmed.length);
    node.nodeValue = `${leading}${localizePhrase(trimmed, language)}${trailing}`;
  }
  function localizeElementAttributes(element, language) {
    const attributes = ['placeholder', 'title', 'aria-label', 'alt', 'data-ai-prompt'];
    let originals = originalAttributeValues.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributeValues.set(element, originals);
    }
    attributes.forEach((name) => {
      if (!element.hasAttribute(name) || (name === 'placeholder' && element.hasAttribute('data-i18n-placeholder'))) return;
      if (!originals.has(name)) originals.set(name, element.getAttribute(name));
      const original = originals.get(name);
      element.setAttribute(name, localizePhrase(original, language));
    });
  }
  function localizeTree(root, language) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (root.parentElement && !root.parentElement.closest('[data-i18n],script,style,textarea')) {
        localizeTextNode(root, language);
      }
      return;
    }
    const elements = [];
    if (root.nodeType === Node.ELEMENT_NODE) {
      elements.push(root, ...root.querySelectorAll('*'));
    }
    elements.forEach((element) => {
      localizeElementAttributes(element, language);
      if (element.hasAttribute('data-i18n-placeholder')) {
        const key = element.dataset.i18nPlaceholder;
        const placeholder = translations[language][key];
        if (placeholder) element.setAttribute('placeholder', placeholder);
      }
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (!node.parentElement.closest('[data-i18n],script,style,textarea')) {
        localizeTextNode(node, language);
      }
      node = walker.nextNode();
    }
  }
  try {
    const savedPreferences = window.localStorage.getItem(uiPreferencesKey);
    if (savedPreferences) {
      const parsedPreferences = JSON.parse(savedPreferences);
      if (parsedPreferences && ['kk', 'ru', 'en'].includes(parsedPreferences.language)
        && ['light', 'dark'].includes(parsedPreferences.theme)) {
        uiPreferences = parsedPreferences;
      } else {
        throw new Error('Сақталған тіл немесе түс параметрі жарамсыз.');
      }
    }
  } catch (error) {
    preferenceStatus.textContent = `Тіл/түс параметрлерін оқу мүмкін болмады: ${error.message}`;
  }
  function applyUiPreferences() {
    const language = translations[uiPreferences.language] ? uiPreferences.language : 'kk';
    const isDark = uiPreferences.theme === 'dark';
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    siteLanguageSelect.value = language;
    siteLanguageSelect.setAttribute('aria-label', translations[language]['language.label']);
    welcomeLanguageSelect.value = language;
    welcomeLanguageSelect.setAttribute('aria-label', translations[language]['language.label']);
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const text = translations[language][element.dataset.i18n];
      if (text) element.textContent = text;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const placeholder = translations[language][element.dataset.i18nPlaceholder];
      if (placeholder) element.setAttribute('placeholder', placeholder);
    });
    localizeTree(document.body, language);
    const toggleLabel = translations[language][isDark ? 'theme.light' : 'theme.dark'];
    themeToggle.setAttribute('aria-label', toggleLabel);
    themeToggle.title = toggleLabel;
    themeToggle.setAttribute('aria-pressed', String(isDark));
  }
  function saveUiPreferences() {
    try {
      window.localStorage.setItem(uiPreferencesKey, JSON.stringify(uiPreferences));
      preferenceStatus.textContent = '';
    } catch (error) {
      preferenceStatus.textContent = `Тіл/түс параметрлерін сақтау мүмкін болмады: ${error.message}`;
    }
  }
  applyUiPreferences();
  const languageChangeHandler = (event) => {
    uiPreferences.language = event.currentTarget.value;
    applyUiPreferences();
    saveUiPreferences();
  };
  siteLanguageSelect.addEventListener('change', languageChangeHandler);
  welcomeLanguageSelect.addEventListener('change', languageChangeHandler);
  const localizationObserver = new MutationObserver((records) => {
    records.forEach((record) => {
      record.addedNodes.forEach((node) => localizeTree(node, uiPreferences.language));
    });
  });
  localizationObserver.observe(document.body, { childList: true, subtree: true });
  themeToggle.addEventListener('click', () => {
    const switchTheme = () => {
      uiPreferences.theme = uiPreferences.theme === 'dark' ? 'light' : 'dark';
      applyUiPreferences();
      saveUiPreferences();
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      switchTheme();
      return;
    }
    if (typeof document.startViewTransition === 'function') {
      // Жаңа тақырып батырманың орнынан шеңбер болып жайылады.
      const box = themeToggle.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--fp-reveal-x', `${x}px`);
      rootStyle.setProperty('--fp-reveal-y', `${y}px`);
      rootStyle.setProperty('--fp-reveal-r', `${radius}px`);
      document.startViewTransition(switchTheme);
      return;
    }
    document.documentElement.classList.add('fp-theme-fallback');
    switchTheme();
    window.setTimeout(() => document.documentElement.classList.remove('fp-theme-fallback'), 400);
  });
  const researchForm = document.querySelector('#research-form');
  const assetSelect = document.querySelector('#asset-select');
  const monteCarloButton = document.querySelector('#monte-carlo-button');
  const fisherForm = document.querySelector('#fisher-form');
  const tradingViewContainer = document.querySelector('#tradingview-chart');
  const chartSizeSmaller = document.querySelector('#chart-size-smaller');
  const chartSizeLarger = document.querySelector('#chart-size-larger');
  const chartSizeValue = document.querySelector('#chart-size-value');
  const portfolioForm = document.querySelector('#portfolio-form');
  const portfolioList = document.querySelector('#portfolio-list');
  const portfolioStatus = document.querySelector('#portfolio-status');
  const compoundForm = document.querySelector('#compound-form');
  const compoundUsePortfolioButton = document.querySelector('#compound-use-portfolio');
  const compoundHistoricalButton = document.querySelector('#compound-historical-button');
  const investmentProgressKey = 'finpath-investment-progress-v1';
  const investmentNotebookKey = 'finpath-investment-notebook-v1';
  const investmentPathways = document.querySelector('#investment-pathways');
  const investmentLessonPanel = document.querySelector('#investment-lesson-panel');
  const investmentProgressStatus = document.querySelector('#investment-progress-status');
  const academyOverview = document.querySelector('#academy-overview');
  const generalInvestmentContent = document.querySelector('#general-investment-content');
  const portfolioStorageKey = 'finpath-portfolio-v1';
  const portfolioFxStorageKey = 'finpath-portfolio-usd-kzt-v1';
  const goalTargetsStorageKey = 'finpath-goal-targets-v1';
  let goalTargets = { car: null, home: null, retirement: null, education: null, phone: null };
  let goalTargetStatus = '';
  const portfolioAssets = {
    tesla: 'Tesla',
    apple: 'Apple',
    nvidia: 'NVIDIA',
    gold: 'Gold',
    sp500: 'S&P 500',
    nasdaq: 'NASDAQ 100',
    bitcoin: 'Bitcoin',
    eurusd: 'EUR/USD',
    deposit: 'Депозит'
  };
  const portfolioAssetAliases = {
    tesla: 'tesla',
    tsla: 'tesla',
    apple: 'apple',
    aapl: 'apple',
    nvidia: 'nvidia',
    nvda: 'nvidia'
  };
  const normalizePortfolioAsset = (asset) => portfolioAssetAliases[String(asset || '').trim().toLowerCase()] || String(asset || '').trim().toLowerCase();
  const portfolioAssetCurrencies = {
    tesla: 'USD',
    apple: 'USD',
    nvidia: 'USD',
    gold: 'USD / трой унция',
    sp500: 'USD / индекс бірлігі',
    nasdaq: 'USD / индекс бірлігі',
    bitcoin: 'USD / BTC',
    eurusd: 'EUR / USD',
    deposit: 'KZT'
  };
  const portfolioAssetUnits = {
    tesla: { unit: 'акция', priceUnit: 'акция' },
    apple: { unit: 'акция', priceUnit: 'акция' },
    nvidia: { unit: 'акция', priceUnit: 'акция' },
    gold: { unit: 'трой унция', priceUnit: 'трой унция' },
    sp500: { unit: 'индекс бірлігі', priceUnit: 'индекс бірлігі' },
    nasdaq: { unit: 'индекс бірлігі', priceUnit: 'индекс бірлігі' },
    bitcoin: { unit: 'BTC', priceUnit: 'BTC' },
    eurusd: { unit: 'EUR', priceUnit: 'EUR' },
    deposit: { unit: 'бірлік', priceUnit: 'бірлік' }
  };
  const portfolioGoals = {
    car: 'Көлік',
    home: 'Үй',
    phone: 'Телефон',
    retirement: 'Зейнет',
    education: 'Білім',
    reserve: 'Қаржылық қор',
    other: 'Басқа'
  };
  const investmentLessons = [
    {
      id: 'foundations',
      title: 'Инвестиция негіздері',
      description: 'Жинақ, инфляция, тәуекел және кірістіліктің байланысын түсін.',
      icon: '01',
      topics: ['Инвестиция деген не?', 'Ақша жинау және инфляция', 'Тәуекел мен кіріс'],
      lessonTitle: 'Ақша неге уақыт өте құнын жоғалтады?',
      explanation: 'Инвестиция — болашақта құн немесе кіріс алу мақсатымен қаражатты активке орналастыру. Ақшаны жай сақтау инфляция кезінде оның сатып алу қабілетін төмендетуі мүмкін.',
      terms: [['Инфляция', 'тауарлар мен қызметтердің орташа бағасының өсуі'], ['Нақты кіріс', 'инфляциядан кейінгі сатып алу қабілетінің өзгерісі']],
      example: 'Мысалы, 100 000 ₸ жылына 8% өссе, ал инфляция 6% болса, нақты өсім шамамен 1,9% болады. Бұл — тек есептік мысал.',
      question: 'Инвестицияның нақты кірісін бағалағанда нені ескеру керек?',
      answers: ['Тек бастапқы салымды', 'Инфляцияны да', 'Актив атауын ғана'],
      correctAnswer: 1,
      explanationAnswer: 'Дұрыс. Номиналды кірістілікті инфляциямен салыстыру ақшаның сатып алу қабілеті қалай өзгергенін көрсетеді.',
      sections: [
        { heading: 'Инвестицияның мақсаты неде?', text: 'Инвестиция — ақшаңызды белгілі бір мерзімге активке орналастыру. Адамдар оны ұзақ мерзімді мақсатына жету, капиталын өсіру немесе ықтимал кіріс алу үшін қарастырады. Алдымен мақсат, мерзім және осы ақша қажет болатын уақытты анықтаған дұрыс.' },
        { heading: 'Жинақ пен инвестицияны шатастырмаңыз', text: 'Қаржы резерві күтпеген шығындарға арналған және қолжетімді болуы керек. Инвестиция құны өсуі де, төмендеуі де мүмкін, сондықтан күнделікті қажет ақшаға қысқа мерзімді тәуекел қабылдау орынды болмауы мүмкін.' },
        { heading: 'Номиналды және нақты кіріс', text: 'Номиналды кіріс шоттағы соманың қаншаға өзгергенін көрсетеді. Нақты кіріс инфляцияны ескеріп, сатып алу қабілетінің өзгерісін жуықтайды. Нақты байланыс: (1 + номиналды кіріс) / (1 + инфляция) − 1. Мысалы, 8% кіріс және 6% инфляция кезінде нақты кіріс шамамен 1,9% болады.' },
        { heading: 'Тәуекел мен уақыт', text: 'Кірістің өсу мүмкіндігімен бірге белгісіздік те болады: нарық бағасы ауытқиды, компанияның жағдайы өзгеруі мүмкін. Уақыт көкжиегі мен шығынды көтере алу қабілеті бірдей емес; әр адам оларды жеке бағалауы қажет.' }
      ],
      visual: { type: 'purchasing-power', title: 'Инфляция сатып алу қабілетіне қалай әсер етеді?', caption: 'Инфляция жылына 6% болса, 10 жылдан кейін 100 000 ₸ бүгінгі шамамен 55 800 ₸-ге ғана тең болады.' },
      takeaways: ['Мақсат пен мерзімді ақша салудан бұрын анықтаңыз.', 'Номиналды өсімді инфляциямен салыстырыңыз.', 'Инвестициялық актив құны төмендеуі мүмкін екенін ескеріңіз.'],
      activity: { heading: 'Ойлануға арналған тапсырма', text: '100 000 ₸ бір жылда 8% өсті делік. Инфляция 6% болса, тек номиналды өсімге қарап сатып алу қабілеті де 8% артты деп айтуға бола ма?' },
      deepDive: { heading: 'Мақсатты шешімге айналдыру', text: 'Мақсат сомасын, оған дейінгі уақытты және жолда ақша қажет болуы мүмкін жағдайларды бөлек жазыңыз. Номиналды өсімнен кейін комиссия мен инфляцияны есептеңіз: мысалы, 8% кіріс пен 6% инфляция нақты сатып алу қабілетін шамамен 1,9% арттырады. Бұл есепте салық, комиссия және нақты кірістің тұрақсыздығы кірмеген; сондықтан бір ғана болжамға сүйенбей, бірнеше жағдайды салыстырыңыз.' }
    },
    {
      id: 'asset-types',
      title: 'Инвестиция түрлері',
      description: 'Акция, облигация, ETF, алтын, жылжымайтын мүлік және криптоактив ерекшеліктері.',
      icon: '02',
      topics: ['Акциялар мен облигациялар', 'ETF және әртараптандыру', 'Алтын, мүлік, крипто'],
      lessonTitle: 'Акция мен облигацияның айырмасы',
      explanation: 'Акция компаниядағы үлесті білдіреді, ал облигация — ұйымға немесе мемлекетке берілген қарызды растайтын құрал. Олардың табыс көзі мен тәуекелі әртүрлі.',
      terms: [['Акция', 'компания капиталының үлесі'], ['Облигация', 'қарызға берілген қаражатты растайтын бағалы қағаз']],
      example: 'Акционер компания құны өскенде пайда көруі мүмкін, бірақ акция бағасы төмендеуі де ықтимал. Облигацияда төлем шарттары алдын ала белгіленуі мүмкін, алайда эмитент тәуекелі сақталады.',
      question: 'Компаниядағы меншік үлесін қай құрал білдіреді?',
      answers: ['Облигация', 'Акция', 'Депозит'],
      correctAnswer: 1,
      explanationAnswer: 'Дұрыс. Акция иесіне компаниядағы үлесті береді; ол тұрақты кіріске кепілдік бермейді.',
      sections: [
        { heading: 'Акция және облигация', text: 'Акция компаниядағы үлесті білдіреді. Бағасы компанияның нәтижесі мен нарық күтулеріне байланысты өзгеруі мүмкін; дивиденд төленетініне кепіл жоқ. Облигация — эмитенттің қарыз міндеттемесі: төлем кестесі болуы мүмкін, бірақ эмитент төлемей қалу тәуекелі бар.' },
        { heading: 'ETF дегеніміз не?', text: 'ETF — биржада саудаланатын қор. Бір ETF бірнеше бағалы қағазға немесе белгілі бір нарық индексіне экспозиция бере алады. Қордың құрамын, комиссиясын, әдістемесін және валюталық тәуекелін оқып түсіну маңызды.' },
        { heading: 'Басқа активтер', text: 'Алтынға баға, валюта және сұраныс әсер етеді; ол пайыздық кіріс төлемейді. Жылжымайтын мүлік жалға беру кірісін беруі мүмкін, бірақ сатып алу, жөндеу және сату шығындары бар. Криптоактивтер қатты құбылуы мүмкін және сақтау/платформа тәуекелін де қамтиды.' },
        { heading: 'Бір құрал бәріне бірдей емес', text: 'Активтерді мақсат, мерзім, өтімділік, комиссия, салық және түсіну деңгейі бойынша салыстырыңыз. Тек өткен нәтижеге қарап болашақ табысты болжауға болмайды.' }
      ],
      visual: { type: 'asset-map', title: 'Актив түрлері: неге иелік етесіз және қандай тәуекел бар?', caption: 'Түсіндірмелік салыстыру. Тәуекел деңгейлері жалпы сипатта берілген, нақты активке кепілдік емес.' },
      takeaways: ['Акция — меншік үлесі, облигация — қарыз міндеттемесі.', 'ETF құрамын және шығындарын тексеріңіз.', 'Активтер табыс пен тәуекелдің әртүрлі түрлерін береді.'],
      activity: { heading: 'Салыстырып көріңіз', text: 'Ұзақ мерзімді мақсат үшін екі құралды салыстырғанда, олардың бағасы қалай өзгеруі мүмкін, ақшаңызды қашан қайтара аласыз және қандай шығындар бар екенін қарастырыңыз.' },
      deepDive: { heading: 'Активті зерттеудің төрт сұрағы', text: '1) Құрал нені білдіреді: компаниядағы үлес пе, қарыз ба, әлде активтер қоржыны ма? 2) Кіріс қайдан пайда болуы мүмкін және оған кепіл бар ма? 3) Баға төмендесе немесе ақша ертерек керек болса не болады? 4) Комиссия, валюта, сақтау және салық шығыны қандай? Мысалы, ETF бірнеше қағазға таралғанымен, бір секторға шоғырлануы мүмкін; атауының өзінен әртараптандырылған деп қорытынды жасамаңыз.' }
    },
    {
      id: 'markets-brokers',
      title: 'Биржалар мен брокерлер',
      description: 'Биржа, брокер, өтінім және Қазақстан мен халықаралық нарықтардың негіздері.',
      icon: '03',
      topics: ['Биржаның қызметі', 'Брокер не істейді?', 'Нарық пен өтінімдер'],
      lessonTitle: 'Инвестор мен биржаның арасындағы брокер',
      explanation: 'Биржа — сатып алушылар мен сатушылардың өтінімдері кездесетін реттелген нарық. Брокер клиенттің тапсырмаларын орындауға мүмкіндік беретін делдал және қызмет көрсетуші.',
      terms: [['Биржа', 'қаржы құралдарымен сауда ұйымдастырылатын нарық'], ['Брокер', 'клиентке сауда инфрақұрылымын ұсынатын лицензияланған делдал']],
      example: 'Инвестор брокер қосымшасында сатып алу өтінімін жібереді. Брокер оны тиісті нарыққа жеткізеді; мәміленің орындалуы баға мен өтімділікке байланысты.',
      question: 'Жеке инвестордың биржаға өтінім жіберуіне көбіне кім көмектеседі?',
      answers: ['Брокер', 'Инфляция', 'ETF'],
      correctAnswer: 0,
      explanationAnswer: 'Дұрыс. Брокер сауда инфрақұрылымына қолжеткізу мен өтінім беруге көмектеседі. Қызмет шартын және рұқсаттарын тексеру қажет.',
      sections: [
        { heading: 'Биржа не істейді?', text: 'Биржа сатып алушы мен сатушының өтінімдерін белгілі ережелер бойынша сәйкестендіреді. Баға сұраныс пен ұсынысқа қарай қалыптасады. Нарықта әрдайым мәміле болатынына немесе қажетті бағамен бірден орындалатынына кепіл жоқ.' },
        { heading: 'Брокердің рөлі', text: 'Брокер клиентке сауда шотын және өтінім беру құралын ұсынады. Брокер биржаның өзі емес. Қызмет ақысын, валютаны айырбастау шартын, активтерді сақтау мен аудару тәртібін және реттеушінің ресми тізілімін тексеріңіз.' },
        { heading: 'Өтінім қалай өтеді?', text: 'Инвестор құрал, бағыт және мөлшерді таңдап өтінім береді. Брокер оны нарыққа жібереді. Өтінім орындалуы қарсы өтінімнің болуына, баға шегіне, өтімділік пен сауда уақытына тәуелді.' },
        { heading: 'Қауіпсіздік тексеруі', text: 'Шотты ашпас бұрын лицензия/рұқсатты ресми тізілімнен тексеріңіз, тарифті оқыңыз, екі факторлы қорғауды қосыңыз және құпиясөзді ешкімге бермеңіз. Жоғары табысқа кепілдік беретін хабарламаларға сақ болыңыз.' }
      ],
      visual: { type: 'market-flow', title: 'Өтінім инвестордан биржаға қалай барады?', caption: 'Жалпы түсіндірме схема: нақты брокердің рәсімдері мен нарық ережелері әртүрлі болуы мүмкін.' },
      takeaways: ['Биржа өтінімдерді нарық ережесімен сәйкестендіреді.', 'Брокер саудаға қолжеткізу инфрақұрылымын ұсынады.', 'Лицензия, тариф және шот қауіпсіздігін алдын ала тексеріңіз.'],
      activity: { heading: 'Брокерді тексеру тізімі', text: 'Ресми рұқсаттары, комиссиясы, валютаны айырбастау бағамы және активтерді шығару ережелері туралы ақпаратты тауып, әрқайсысына “тексерілді/тексерілмеді” деп белгілеңіз.' },
      deepDive: { heading: 'Өтінім берер алдындағы тексеріс', text: 'Нарықтық өтінім әдетте қолжетімді бағада орындалуға тырысады, бірақ бағаны бекітпейді. Лимиттік өтінім ең жоғары сатып алу не ең төмен сату бағасын шектейді, алайда мүлде орындалмауы мүмкін. Сатып алу мен сату бағасының айырмасы (спред), комиссия және айырбастау шығыны түпкі нәтижеге әсер етеді. Қосымшадағы актив атауын, валюта мен мөлшерді растаңыз; брокер шарттарын және лицензиясын ресми көзден өзіңіз тексеріңіз.' }
    },
    {
      id: 'strategies',
      title: 'Инвестициялық стратегиялар',
      description: 'Күрделі пайыз, DCA, әртараптандыру және ұзақ мерзімді жоспар.',
      icon: '04',
      topics: ['Күрделі пайыз', 'DCA тәсілі', 'Портфельді әртараптандыру'],
      lessonTitle: 'DCA: тұрақты сомамен жүйелі инвестициялау',
      explanation: 'DCA тәсілінде адам белгіленген кестемен бірдей ақша салады. Баға өзгерген сайын сол ақшаға сатып алынатын актив саны өзгереді. Бұл уақытты дәл таңдаудың қысымын азайтуы мүмкін, бірақ шығыннан қорғамайды.',
      terms: [['DCA', 'тұрақты аралықпен бірдей соманы инвестициялау тәсілі'], ['Әртараптандыру', 'қаражатты әртүрлі активтерге бөлу']],
      example: 'Ай сайын 20 000 ₸ салсаңыз, баға төмен айда көбірек, жоғары айда азырақ үлес сатып алынуы мүмкін. Комиссия мен салық нәтижеге әсер етеді.',
      question: 'DCA тәсілінің негізгі ерекшелігі қандай?',
      answers: ['Нарық бағасын әрдайым дәл болжау', 'Белгілі кестемен тұрақты сома салу', 'Тәуекелді толық жою'],
      correctAnswer: 1,
      explanationAnswer: 'Дұрыс. DCA тұрақты кесте мен соманы қолданады; тәуекелді жоймайды және пайдаға кепілдік бермейді.',
      sections: [
        { heading: 'Күрделі пайыздың әсері', text: 'Кіріс бастапқы салымға ғана емес, бұрын есептелген кіріске де есептелсе, күрделі өсім пайда болады. Нәтиже кірістілікке, уақытқа, салымдарға, шығындарға және салыққа тәуелді; тұрақты бір пайызбен өсуге кепіл жоқ.' },
        { heading: 'DCA: бірдей сомамен жүйелі салым', text: 'DCA тәсілінде жоспар бойынша белгіленген мерзім сайын бірдей ақша салынады. Баға төмен кезде сол ақша көбірек үлес, жоғары кезде азырақ үлес алуы мүмкін. Бұл нарық уақытын дәл табуға тәуелділікті азайтады, бірақ нарық құлдырауы мен шығын қаупін жоймайды.' },
        { heading: 'Әртараптандыру', text: 'Қаражатты әртүрлі компания, сала немесе актив түріне бөлу бір ғана инвестицияға тәуелділікті азайтуы мүмкін. Бірақ барлық активтер бірге төмендесе, әртараптандыру шығыннан толық қорғамайды.' },
        { heading: 'Жоспарды орындау', text: 'Салым сомасы күнделікті қажетті шығын мен қаржы резервіне кедергі келтірмеуі керек. Комиссиялар шағын тұрақты салымдарға әсер етуі мүмкін. Шешім қабылдамас бұрын шарт пен нақты шығындарды салыстырыңыз.' }
      ],
      visual: { type: 'dca-chart', title: 'DCA кезінде бірдей ақшаға әртүрлі үлес алынады', caption: 'Бағалар шартты: мысал DCA тәсілінің қалай жұмыс істейтінін ғана көрсетеді.' },
      takeaways: ['Күрделі өсім үшін уақыт пен қайта инвестицияланған кіріс маңызды.', 'DCA — тұрақты кесте, бірақ пайдаға кепіл емес.', 'Әртараптандыру тәуекелді азайтуы мүмкін, бірақ жоймайды.'],
      activity: { heading: 'Өзіңіз тексеріңіз', text: 'Ай сайын 20 000 ₸ салғанда, шартты баға 10 000 ₸ болса қанша үлес аласыз? Баға 8 000 ₸ болса, комиссияны есептемегенде қанша болады?' },
      deepDive: { heading: 'Стратегияны шынайы өмірге бейімдеу', text: 'Мысалы, 20 000 ₸ тұрақты салым шартты 10 000 ₸ бағамен 2 үлес, ал 8 000 ₸ бағамен 2,5 үлес алуға жетеді (бөлшек үлеске рұқсат бар деп есептейік). Бұл орташа сатып алу бағасын өзгертуі мүмкін, бірақ актив арзандаса портфель де құн жоғалтады. Салым кестесін бюджетке сай қойыңыз, комиссияны есептеңіз, ал портфель үлестері жоспардан ауытқыса қайта теңгеру ережесін алдын ала зерттеңіз.' }
    },
    {
      id: 'mathematics',
      title: 'Математикалық әдістер',
      description: 'Monte Carlo, тәуекел/табыс көрсеткіштері және Fisher теңдеуі.',
      icon: '05',
      topics: ['Monte Carlo сценарийлері', 'Құбылмалылық және тәуекел', 'Нақты кіріс формуласы'],
      lessonTitle: 'Monte Carlo нені көрсетеді?',
      explanation: 'Monte Carlo симуляциясы болжамдарға сүйеніп көптеген ықтимал жолдарды есептейді. Ол болашақты айтпайды: нәтиже параметрлер мен кездейсоқ сценарийлерге тәуелді.',
      terms: [['Құбылмалылық', 'бағаның немесе кірістіліктің ауытқу деңгейі'], ['Процентиль', 'нәтижелер үлестіріміндегі белгілі бір шек']],
      example: 'Симуляцияның 5-процентилі — модельдік жолдардың 5%-ы сол мәннен төмен аяқталғанын білдіреді; бұл ең үлкен ықтимал шығынға кепіл емес.',
      question: 'Monte Carlo нәтижесін қалай түсіну керек?',
      answers: ['Нақты болашақ бағасы ретінде', 'Болжамдарға тәуелді ықтимал сценарийлер ретінде', 'Кепілдендірілген пайда ретінде'],
      correctAnswer: 1,
      explanationAnswer: 'Дұрыс. Симуляция модель болжамдарын зерттейді, бірақ болашақ нәтижені кепілдемейді.',
      sections: [
        { heading: 'Күтілетін кіріс пен құбылмалылық', text: 'Күтілетін кіріс — болжамдарға сүйенген орташа нәтиже, кепілденген табыс емес. Құбылмалылық кірістіліктің орташа мәннен ауытқу деңгейін көрсетеді; стандарттық ауытқу соны өлшеудің кең тараған тәсілі. Жоғары құбылмалылық тәуекелдің барлық түрін қамтымайды.' },
        { heading: 'VaR және ең үлкен төмендеу', text: 'Value at Risk (VaR) белгілі кезең мен сенімділік деңгейіне арналған модельдік шығын шегін бағалайды; одан да үлкен шығын болуы мүмкін. Maximum Drawdown — шыңнан кейінгі ең үлкен төмендеу. Бұл өткен құлдырауды сипаттайды, ал болашақтың кепілді шегі емес.' },
        { heading: 'Sharpe және тәуекел/сыйақы', text: 'Sharpe Ratio жуық түрде (портфель кірісі − тәуекелсіз мөлшерлеме) / кірістіліктің стандарттық ауытқуы деп есептеледі. Тәуекел/сыйақы қатынасы жоспарланған ықтимал табысты ықтимал шығынмен салыстырады. Екеуі де болжам мен бастапқы дерекке тәуелді; бір көрсеткішпен шешім қабылдамаңыз.' },
        { heading: 'Monte Carlo симуляциясы', text: 'Модель кірістілік пен құбылмалылық туралы енгізілген болжамнан көптеген ықтимал жол құрады. 5-процентиль нәтижелердің төменгі бөлігіндегі шекті, 50-процентиль ортасын, 95-процентиль жоғарғы бөлігін көрсетеді. Модельге кірмеген оқиғаларды ол болжай алмайды.' },
        { heading: 'Фишер теңдеуі', text: 'Номиналды кіріс, нақты кіріс және инфляцияның дәл байланысы: 1 + i = (1 + r)(1 + π). Сондықтан нақты кіріс r = (1 + i) / (1 + π) − 1. Жуық есептеуде r ≈ i − π қолданылады. Мысалы, 12% номиналды кіріс пен 8% инфляция шамамен 3,70% нақты кіріс береді.' }
      ],
      visual: { type: 'risk-distribution', title: 'Сценарийлердің үлестірімі — бір ғана нүктелік болжам емес', caption: 'Түсіндірмелік үлгі: 5%, 50% және 95% нүктелері ықтимал нәтижелер диапазонын сипаттайды, кепіл емес.' },
      takeaways: ['Әр тәуекел көрсеткішінің өз шектеуі мен есептеу кезеңі бар.', 'Monte Carlo нәтижесі енгізілген болжамдарға тәуелді.', 'Нақты кіріс инфляцияны ескереді; 12% және 8% мысалы шамамен 3,70% береді.'],
      activity: { heading: 'Фишер теңдеуін қолданып көріңіз', text: 'Номиналды кіріс 10%, инфляция 7% болса, жуық нақты кірісті r ≈ i − π арқылы және дәл формуламен есептеп салыстырыңыз.' },
      deepDive: { heading: 'Сандар модельдің жауабы, болашақтың уәдесі емес', text: 'Сценарийді оқығанда мерзімін, валюта бірлігін, кіріс пен құбылмалылық жорамалдарын, комиссияның есепке алынған-алынбағанын тексеріңіз. 5-процентиль шығынның ең нашар мүмкін шегін көрсетпейді: үлестірімнен тыс нәтиже де болуы мүмкін. Fisher теңдеуінде инфляция нақты кірісті өзгертеді; нақты кіріс теріс болса, шоттағы номиналды сома өскенімен сатып алу қабілеті азаюы ықтимал. Үш түрлі болжамды салыстыру бір санға байланып қалмауға көмектеседі.' }
    },
    {
      id: 'psychology',
      title: 'Инвестор психологиясы',
      description: 'Эмоция, FOMO, шығыннан қорқу және шешім тәртібі.',
      icon: '06',
      topics: ['FOMO және асығыс әрекет', 'Шығыннан қорқу', 'Жеке ереже мен жоспар'],
      lessonTitle: 'FOMO кезінде жоспарды сақтау',
      explanation: 'FOMO — өзгелер пайда көріп жатқандай сезініп, мүмкіндікті жіберіп аламын деп қорқу. Мұндай қысым жоспарсыз сатып алу немесе шамадан тыс тәуекелге итермелеуі мүмкін.',
      terms: [['FOMO', 'мүмкіндікті жіберіп алудан қорқу'], ['Тәуекел жоспары', 'алдын ала анықталған шектеулер мен әрекет тәртібі']],
      example: 'Актив бағасы күрт өскенін көргенде, бірден сатып алмай, мақсатыңызды, ықтимал шығынды және портфельдегі үлесін қайта тексеріңіз.',
      question: 'FOMO сезімі туғанда ең пайдалы алғашқы қадам?',
      answers: ['Жоспарды тексеріп, шешімді кідірту', 'Барлық жинақты бір активке салу', 'Тәуекелді елемеу'],
      correctAnswer: 0,
      explanationAnswer: 'Дұрыс. Үзіліс жасап, алдын ала жазылған жоспар мен тәуекел шегін қайта қарау эмоциялық шешімді азайтады.',
      sections: [
        { heading: 'Эмоция шешімге неліктен әсер етеді?', text: 'Баға жылдам өскенде мүмкіндікті жіберіп аламын деген сезім тууы мүмкін. Ал баға төмендегенде қорқыныш асығыс сатуға итермелеуі ықтимал. Біз өз шешімімізді өзгелердің сәтті көрінген нәтижесімен салыстырып, ықтимал шығынды асыра бағалауымыз мүмкін.' },
        { heading: 'FOMO және шығыннан қашу', text: 'FOMO (мүмкіндікті жіберіп алудан қорқу) шешімді шұғылдатуы мүмкін. Шығыннан қашу баға төмендегенде жоспарды қайта қарамай, асығыс әрекетке итермелеуі ықтимал. Екеуі де тәуекелді бағалауды қиындатады.' },
        { heading: 'Қарапайым шешім тәртібі', text: 'Әрекет етпес бұрын үзіліс жасаңыз, ақпарат көзін тексеріңіз, шешімнің мақсатқа сәйкестігін, портфельдегі үлесін және ең қолайсыз ықтимал нәтижені ойлаңыз. Алдын ала жазылған ережені ұстану эмоция әсерін азайтуы мүмкін.' },
        { heading: 'Өзіңізге сұрақ қойыңыз', text: '“Осы ақпаратты көрмеген болсам да, бұл шешімді қабылдар ма едім?”, “Қандай дерек менің пікірімді өзгертер еді?” және “Шығын болса, қаржылық жоспарым бұзыла ма?” деген сұрақтар асығыстықты тоқтатуға көмектеседі.' }
      ],
      visual: { type: 'decision-checklist', title: 'Эмоциялық түрткі мен саналы әрекеттің арасындағы үзіліс', caption: 'Оқу схемасы эмоцияны толық жоюды емес, шешімді тексеру дағдысын көрсетеді.' },
      takeaways: ['FOMO мен шығыннан қорқу шешімді асықтыруы мүмкін.', 'Шешім алдында мақсат, дерек және ықтимал шығынды тексеріңіз.', 'Жоспарды алдын ала жазу эмоция әсерін шектей алады.'],
      activity: { heading: 'Жеке ережеңізді жазыңыз', text: 'Нарық туралы ақпарат көргенде бірден әрекет етпес бұрын орындайтын үш қадамды белгілеңіз: үзіліс, ақпаратты тексеру, тәуекел лимитін салыстыру.' },
      deepDive: { heading: 'Шешім күнделігін жүргізу', text: 'Маңызды шешім алдында күнін, мақсатын, сүйенген дерегіңізді, ықтимал шығынды және шешім қабылдаған көңіл күйіңізді қысқаша жазыңыз. Кейін нәтиже қандай болғанын қосыңыз. Бұл “дұрыс/бұрыс” деп өзіңізді жазғыру үшін емес, шешім қабылдау тәсіліндегі қайталанатын әдеттерді байқау үшін қажет. Әлеуметтік желідегі бір сәттік жетістікті толық нәтиже деп қабылдамаңыз: шығын мен тәуекел туралы ақпаратты да іздеңіз.' }
    },
    {
      id: 'final-plan',
      title: 'Қорытынды тест және жеке оқу жоспары',
      description: 'Негізгі ұғымдарды қайталап, келесі оқу қадамын анықта.',
      icon: '07',
      topics: ['Білімді қайталау', 'Мақсат пен мерзім', 'Келесі қадам'],
      lessonTitle: 'Жеке инвестициялық оқу жоспары',
      explanation: 'Жоспарды мақсаттан бастаңыз: не үшін жинайсыз, қашан қажет болады және қандай ауытқуға дайынсыз? Содан кейін қаржы қорын, уақыт көкжиегін және түсінікті құралдарды зерттеңіз.',
      terms: [['Уақыт көкжиегі', 'мақсатқа дейінгі жоспарланған мерзім'], ['Тәуекелге төзімділік', 'қаржы ауытқуын көтере алу деңгейі']],
      example: 'Қысқа мерзімде керек ақшаға құбылмалы актив таңдау мақсатқа сай келмеуі мүмкін. Алдымен қажеттілік пен мерзімді бағалау маңызды.',
      question: 'Жеке оқу/инвестиция жоспарын неден бастаған дұрыс?',
      answers: ['Мақсат, мерзім және тәуекелді анықтаудан', 'Басқаның активін қайталаудан', 'Табысты кепілді деп қабылдаудан'],
      correctAnswer: 0,
      explanationAnswer: 'Дұрыс. Мақсат, мерзім және тәуекел мүмкіндігі келесі білім мен шешімдерді таңдауға негіз болады.',
      sections: [
        { heading: '1-қадам: мақсат пен мерзім', text: 'Мақсатты нақты сипаттаңыз: не үшін ақша жинайсыз, шамамен қашан қажет болады және мақсат құны өзгеруі мүмкін бе? Мерзім қысқа болса, ақшаның құбылуын көтеруге уақыт аз болуы мүмкін.' },
        { heading: '2-қадам: қаржылық негіз', text: 'Кіріс пен шығысты есептеп, күтпеген жағдайға арналған қолжетімді резервті қарастырыңыз. Жоғары пайызды қарыздар мен күнделікті қажет қаражатты инвестициялық жоспардан бөлек бағалаңыз.' },
        { heading: '3-қадам: білім мен құрал', text: 'Түсінетін активтерден бастаңыз. Шығын, өтімділік, валюта, эмитент және нарық тәуекелдерін оқыңыз. Жеке жағдайды білмейінше, бір ғана активке немесе басқа адамның шешіміне көшірмеңіз.' },
        { heading: '4-қадам: қайта қарау', text: 'Мақсатыңыз бен жағдайыңыз өзгерсе, жоспарыңызды қайта тексеріңіз. Күнделікті баға ауытқуына бола жоспарды асығыс өзгертпеңіз. Нәтижеге кепіл жоқ екенін есте сақтаңыз; күрделі немесе жеке жағдайды лицензиясы бар маманмен талқылауға болады.' }
      ],
      visual: { type: 'learning-roadmap', title: 'Мақсаттан шешімге дейінгі оқу жоспары', caption: 'Жалпы білім беру маршруты. Жеке қаржылық немесе инвестициялық ұсыныс емес.' },
      takeaways: ['Мақсат пен мерзім келесі қаржылық шешімдердің бағытын анықтайды.', 'Резерв пен инвестицияға арналған қаражатты ажыратыңыз.', 'Түсінетін активті ғана зерттеп, жоспарды мерзімді түрде қайта қараңыз.'],
      activity: { heading: 'Өзіңіздің оқу жоспарыңызды құрыңыз', text: 'Бір қаржылық мақсатыңызды, шамамен мерзімін және әлі түсініксіз үш тақырыпты жазыңыз. Осы курстың модульдері сол сұрақтарды зерттеуге көмектеседі.' },
      deepDive: { heading: 'Курстан кейінгі жеке оқу бағыты', text: 'Мақсатты өлшенетін етіп жазыңыз: қандай мақсат, шамамен қанша қаражат және қай уақытқа дейін. Қазір білетін нәрселерді, тексерілуі керек сұрақтарды және келесі аптада орындайтын бір шағын оқу қадамын белгілеңіз. Жоспарды жағдай өзгерген сайын қайта қарап, нақты қаржылық шешім алдында ресми құжаттарды, шығындарды және тәуекелді тексеріңіз. Оқу курсын аяқтау пайдаға немесе кез келген құралдың сізге сәйкестігіне кепіл бермейді.' }
    }
  ];
  const companyLogoUrls = {
    tesla: 'https://cdn.simpleicons.org/tesla/E82127',
    apple: 'https://cdn.simpleicons.org/apple/252C2A',
    nvidia: 'https://cdn.simpleicons.org/nvidia/76B900',
    microsoft: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/microsoft.svg',
    amazon: 'https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/amazon.svg',
    alphabet: 'https://cdn.simpleicons.org/google/4285F4',
    meta: 'https://cdn.simpleicons.org/meta/0866FF',
    broadcom: 'https://cdn.simpleicons.org/broadcom/CC092F',
    walmart: 'https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/walmart.svg'
  };
  let currentChartSymbol = null;
  let tradingViewFallbackTimer = null;
  let portfolioPositions = [];
  let usdKztRate = null;
  let localProfile = null;
  const finpathAiMessages = [];
  let loadedUserStorageKey = null;
  let completedInvestmentLessons = [];
  let pendingPageScrollTarget = null;
  const getUserStorageKey = (key) => `${key}:${localProfile.username.toLowerCase()}`;

  const companyNews = [
    {
      asset: 'apple',
      company: 'Apple',
      date: '2026-11-02',
      headline: 'Apple 2026 қаржы жылының төртінші тоқсанын қорытындылады',
      summary: 'Apple тоқсандық түсімін 114,5 млрд долларға жеткізгенін хабарлады: бұл өткен жылмен салыстырғанда 12% жоғары. Services түсімі жаңа рекордқа жетті, ал акцияға шаққандағы пайда 2,10 доллар болды.',
      image: 'https://www.apple.com/newsroom/images/default/apple-logo-og.jpg',
      imageAlt: 'Apple логотипі',
      impact: 'Рекордтық түсім, Services өсімі және 28 млрд доллар операциялық ақша ағыны компанияның қаржылық тұрақтылығын бағалауға көмектеседі.',
      source: 'Apple Newsroom',
      url: 'https://www.apple.com/newsroom/2026/11/apple-reports-fourth-quarter-results/'
    },
    {
      asset: 'apple',
      company: 'Apple',
      date: '2026-11-03',
      headline: 'Apple Health жаңартуы көбірек тілге қолдау қосты',
      summary: 'Жаңартылған Health қолданбасы Apple Intelligence негізінде жұмыс істейді. Жаңа Insights, For You және Longevity бөлімдері денсаулық көрсеткіштерін жекелендіріп талдауға мүмкіндік береді; жаңарту әзірге iOS 27.3 developer beta нұсқасында.',
      image: 'https://www.apple.com/newsroom/images/2026/11/redesigned-health-app-expands-language-support/tile/Apple-Health-app-language-expansion.jpg.og.jpg',
      imageAlt: 'Apple Health қолданбасының жаңартылған интерфейсі',
      impact: 'Бұл жаңалық Apple экожүйесіндегі қызметтер мен AI мүмкіндіктерінің қолданылуын арттыруы мүмкін, бірақ нақты қаржылық әсері әлі белгісіз.',
      source: 'Apple Newsroom',
      url: 'https://www.apple.com/newsroom/2026/11/redesigned-health-app-expands-language-support/'
    },
    {
      asset: 'nvidia',
      company: 'NVIDIA',
      date: '2026-11-06',
      headline: 'NVIDIA 6G зерттеулеріне арналған ашық құралдардың қолданылуы артқанын хабарлады',
      summary: 'NVIDIA мәліметінше, AI Aerial және Sionna құралдарын әзірлеушілердің қолдануы бір жылда 10 есе өскен, ал 5G/6G ашық құралдары 1 млн-нан көп жүктелген. Платформаларды әлем бойынша 8 000-нан астам зерттеу және академиялық ұйым пайдаланады.',
      image: 'https://iprsoftwaremedia.com/219/files/202611/a27cc51720fd9a8615299143a36e44e0/6aedf9ac3d633293bf8bf12f_telco-promo-pack-brooklyn-6g-summit-corp-blog-1920x1080-1-1/telco-promo-pack-brooklyn-6g-summit-corp-blog-1920x1080-1-1_mid.jpg',
      imageAlt: 'NVIDIA 6G желілеріне арналған технологиялық материал',
      impact: 'Бұл GPU, edge AI және телеком инфрақұрылымы арасындағы ұзақ мерзімді сұранысты көрсетеді; бұл тоқсандық табыс болжамы емес.',
      source: 'NVIDIA Technical Blog',
      url: 'https://blogs.nvidia.com/blog/telco-open-source-tools-research-6g-networks/'
    },
    {
      asset: 'nvidia',
      company: 'NVIDIA',
      date: '2026-10-28',
      headline: 'NVIDIA үшінші тоқсан нәтижелерін 17 қарашада жариялайды',
      summary: 'Компания 2027 қаржы жылының үшінші тоқсаны бойынша есепті 17 қарашада жариялап, сол күні талдау конференциясын өткізетінін хабарлады. Тоқсан 25 қазанда аяқталған.',
      image: 'https://nvidianews.nvidia.com/media/themes/64d081263d633229694ae3db/images/NVIDIA-logo-BL.jpg',
      imageAlt: 'NVIDIA логотипі',
      impact: 'Есеп жарияланғанға дейінгі күту акция құбылмалылығын арттыруы мүмкін. Нақты қорытынды тек компанияның есептерінен кейін жасалады.',
      source: 'NVIDIA Newsroom',
      url: 'https://nvidianews.nvidia.com/news/nvidia-sets-conference-call-for-third-quarter-financial-results-6928873'
    },
    {
      asset: 'apple',
      ticker: 'AAPL',
      company: 'Apple',
      date: '2026-11-11',
      headline: 'Apple акциясына жад чиптерінің бағасы қысым түсірді',
      summary: 'TIKR мақаласында Apple акциясының шамамен 4% төмендегені және компанияның келесі тоқсанға жалпы маржа болжамы 45–46% болғаны жазылған. Мақалада сарапшылар күткен 46,3% деңгейімен салыстырған.',
      image: companyLogoUrls.apple,
      imageAlt: 'Apple компаниясының логотипі',
      imageType: 'logo',
      impact: 'Маржа болжамы — табыс пен шығынды салыстыруға арналған бір көрсеткіш; бұл акцияның келесі бағытын өздігінен анықтамайды.',
      source: 'TIKR · Yahoo Finance арқылы',
      url: 'https://www.tikr.com/blog/apple-slides-4-as-ternus-calls-memory-pricing-unprecedented-despite-a-record-114-5-billion-quarter'
    },
    {
      asset: 'microsoft',
      ticker: 'MSFT',
      company: 'Microsoft',
      date: '2026-11-11',
      headline: 'Anthropic өнімдері Microsoft-тың бағдарламалық бизнесіне бәсеке тудыруы мүмкін',
      summary: 'Yahoo Finance жариялаған материал Anthropic-тің жаңа өнімдерін Microsoft-тың бағдарламалық жасақтама бизнесі үшін ықтимал бәсекелік фактор ретінде қарастырады.',
      image: companyLogoUrls.microsoft,
      imageAlt: 'Microsoft логотипі',
      imageType: 'logo',
      impact: 'Бұл — бәсеке туралы сараптамалық мақала. Нақты ықпалды бағалау үшін Microsoft есептеріндегі Azure және өнімдер түсімін тексеріңіз.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/technology/ai/articles/microsoft-stock-suddenly-anthropic-problem-174400453.html'
    },
    {
      asset: 'nvidia',
      ticker: 'NVDA',
      company: 'NVIDIA',
      date: '2026-11-11',
      headline: 'CoreWeave есебінен кейін NVIDIA мен чип өндірушілерінің акциялары көтерілді',
      summary: 'Yahoo Finance материалы CoreWeave нәтижелері AI инфрақұрылымына жұмсалатын шығынға қатысты алаңдаушылықты азайтып, NVIDIA, AMD және Broadcom акцияларының өсуімен тұспа-тұс келгенін хабарлайды.',
      image: companyLogoUrls.nvidia,
      imageAlt: 'NVIDIA логотипі',
      imageType: 'logo',
      impact: 'Бір күндік нарық қозғалысы ұзақ мерзімді сұранысты дәлелдемейді; компаниялардың есептері мен капиталдық шығындарын жеке тексерген жөн.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/technology/ai/articles/nvidia-amd-broadcom-lead-ai-183708900.html'
    },
    {
      asset: 'amazon',
      ticker: 'AMZN',
      company: 'Amazon',
      date: '2026-11-11',
      headline: 'Amazon Ring желісіндегі үйге арналған ұшатын қауіпсіздік камерасын таныстырды',
      summary: 'Yahoo Finance жариялаған материалда Ring бренді үй мен бизнеске арналған екі автономды қауіпсіздік құрылғысын таныстырғаны айтылады; тақырыпта құрылғы бағасы 250 доллар деп көрсетілген.',
      image: companyLogoUrls.amazon,
      imageAlt: 'Amazon логотипі',
      imageType: 'logo',
      impact: 'Жаңа құрылғы — өнім жаңалығы. Оның сатылымға және Amazon-ның жалпы түсіміне әсері кейінгі есептерден ғана көрінуі мүмкін.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/technology/articles/amazon-unveils-250-flying-home-172650920.html'
    },
    {
      asset: 'alphabet',
      ticker: 'GOOGL',
      company: 'Alphabet · Google',
      date: '2026-11-11',
      headline: 'Google мен Meta онлайн жаңалықтарға қатысты жаңа ережеге қарсы пікір білдірді',
      summary: 'Yahoo Finance материалы қаралып жатқан заң цифрлық платформалардан жаңалық сілтемелерін көрсету үшін баспагерлерге өтемақы төлеуді және жасанды интеллектке қатысты ережелерді енгізуді ұсынатынын түсіндіреді.',
      image: companyLogoUrls.alphabet,
      imageAlt: 'Google логотипі',
      imageType: 'logo',
      impact: 'Бұл — реттеу туралы талқылау; шешімнің нәтижесі әлі белгісіз. Заң жобасының кейінгі мәртебесін дереккөзден тексеріңіз.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/technology/articles/google-meta-fight-rule-could-173528327.html'
    },
    {
      asset: 'meta',
      ticker: 'META',
      company: 'Meta',
      date: '2026-11-11',
      headline: 'Meta компаниясының инфрақұрылым жетекшісі 2027 жылдың басында қызметтен кетеді',
      summary: 'Bloomberg дерегіне сүйенген материалда Meta-ның инфрақұрылым жетекшісі әрі инженерлік бөлімнің тең басшысы Сантос Джанарджан 2027 жылдың басында қызметтен кетіп, операциялық міндеттерді Дэйв Браунға тапсыратыны хабарланған.',
      image: companyLogoUrls.meta,
      imageAlt: 'Meta логотипі',
      imageType: 'logo',
      impact: 'Жетекшілік ауысуы AI инфрақұрылымына салынатын шығынды басқаруға қатысты; компанияның алдағы есептері шығын мен жоспардың өзгерісін нақтылайды.',
      source: 'Bloomberg · Yahoo Finance арқылы',
      url: 'https://finance.yahoo.com/technology/ai/articles/meta-infrastructure-chief-santosh-janardhan-165630956.html'
    },
    {
      asset: 'tesla',
      ticker: 'TSLA',
      company: 'Tesla',
      date: '2026-11-11',
      headline: 'Финляндия Tesla жүргізушіге көмек жүйесін мақұлдады; ЕО шешімі әлі күтілуде',
      summary: '24/7 Wall St. материалы Финляндия Tesla-ның жүргізушіге көмек көрсету жүйесін мақұлдағанын, ал Еуропалық Одақ деңгейіндегі дауыс беру әлі күтіліп отырғанын хабарлайды.',
      image: companyLogoUrls.tesla,
      imageAlt: 'Tesla логотипі',
      imageType: 'logo',
      impact: 'Бір елдің мақұлдауы бүкіл Еуропалық Одаққа автоматты түрде таралмайды. Нарық мүмкіндігін бағалағанда келесі реттеуші шешімдерді тексеріңіз.',
      source: '24/7 Wall St. · Yahoo Finance арқылы',
      url: 'https://247wallst.com/investing/2026/11/11/tesla-rises-4-as-finland-clears-its-driver-assistance-system-ahead-of-eu-vote-lucid-slides-2-after-citi-cut-rivian-dips/'
    },
    {
      asset: 'broadcom',
      ticker: 'AVGO',
      company: 'Broadcom',
      date: '2026-11-11',
      headline: 'Broadcom акциясы чиптерге қатысты сараптамалық пікірден кейін көтерілді',
      summary: 'Yahoo Finance материалында Goldman Sachs Broadcom бағасын талқылағаны және компанияның Anthropic-ке қатысты инвестициялық жоспар туралы мәлімдегені баяндалады.',
      image: companyLogoUrls.broadcom,
      imageAlt: 'Broadcom логотипі',
      imageType: 'logo',
      impact: 'Сарапшылардың бағалауы мен компания мәлімдемесін ажыратыңыз; мақаладағы пікір акцияның болашақ кірісіне кепіл болмайды.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/markets/stocks/articles/broadcom-stocks-climb-5-18-165920759.html'
    },
    {
      asset: 'walmart',
      ticker: 'WMT',
      company: 'Walmart',
      date: '2026-11-11',
      headline: 'Bank of America Walmart бойынша баға межесін көтерді',
      summary: 'Proactive Investors мәліметінше, Bank of America Walmart акциясының нысаналы бағасын 126-дан 139 долларға көтеріп, нарық үлесі мен пайданың өсу мүмкіндігін атаған.',
      image: companyLogoUrls.walmart,
      imageAlt: 'Walmart логотипі',
      imageType: 'logo',
      impact: 'Нысаналы баға — банк сарапшысының болжамы, нақты баға немесе компанияның уәдесі емес.',
      source: 'Proactive Investors',
      url: 'https://www.proactiveinvestors.com/companies/news/1101616/walmart-s-ai-and-advertising-businesses-strengthen-bank-of-america-s-bullish-case-1101616.html'
    },
    {
      asset: 'berkshire',
      ticker: 'BRK.B',
      company: 'Berkshire Hathaway',
      date: '2026-11-11',
      headline: 'Berkshire есебінде бас директордың капитал бөлу тәсілі талданды',
      summary: 'Yahoo Finance материалында Berkshire Hathaway-дің қаржылық есебі мен Грег Абельдің капитал бөлу стратегиясы қарастырылған.',
      image: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/berkshire-hathaway.svg',
      imageAlt: 'Berkshire Hathaway атауы',
      imageType: 'logo',
      impact: 'Конгломераттың көрсеткішін бағалағанда оның әртүрлі бизнес бөлімдерінің нәтижесі мен капитал бөлу шешімдерін бірге қараңыз.',
      source: 'Yahoo Finance',
      url: 'https://finance.yahoo.com/m/4474931d-c39c-3c2e-958e-d363308f0a3a/how-berkshire-hathaway.html'
    },
  ];

  const assets = {
    tesla: { name: 'Tesla', symbol: 'NASDAQ:TSLA', yahooSymbol: 'TSLA', factors: 'Tesla: компания есептері, электр көлігі нарығы және технологиялық сектор факторлары.' },
    apple: { name: 'Apple', symbol: 'NASDAQ:AAPL', yahooSymbol: 'AAPL', factors: 'Apple: құрылғылар сатылымы, қызметтер сегменті және компания есептері.' },
    nvidia: { name: 'NVIDIA', symbol: 'NASDAQ:NVDA', yahooSymbol: 'NVDA', factors: 'NVIDIA: чиптерге сұраныс, дата-орталықтар және технологиялық сектор факторлары.' },
    gold: { name: 'Gold', symbol: 'OANDA:XAUUSD', yahooSymbol: 'GC=F', factors: 'Gold: мөлшерлеме, доллар және инфляция — бағасына ықпал ететін факторлар.' },
    sp500: { name: 'S&P 500', symbol: 'SP:SPX', yahooSymbol: '^GSPC', factors: 'S&P 500: компания табысы, пайыздық мөлшерлеме және экономикалық өсім — негізгі факторлар.' },
    nasdaq: { name: 'NASDAQ 100', symbol: 'NASDAQ:NDX', yahooSymbol: '^NDX', factors: 'NASDAQ 100: технология секторындағы өзгерістер мен пайыздық мөлшерлеме — негізгі факторлар.' },
    bitcoin: { name: 'Bitcoin', symbol: 'BINANCE:BTCUSDT', yahooSymbol: 'BTC-USD', factors: 'Bitcoin: жоғары құбылмалылық пен цифрлық активтер нарығының өзгерістері.' },
    eurusd: { name: 'EUR/USD', symbol: 'FX:EURUSD', yahooSymbol: 'EURUSD=X', factors: 'EUR/USD: орталық банктердің шешімдері мен валюталық нарық қозғалысы.' }
  };
  const historicalDataCache = new Map();
  let researchRequestId = 0;

  const readNumber = (id) => Number(document.querySelector(`#${id}`).value);
  const formatMoney = (value) => `${Math.round(value).toLocaleString('kk-KZ')} ₸`;
  const formatUsd = (value) => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
  const getUsdKztRate = () => Number.isFinite(usdKztRate) ? usdKztRate : 0;
  const formatAssetCurrency = (value, assetKey) => {
    const currency = assetKey === 'eurusd' ? 'EUR' : assetKey === 'deposit' ? 'KZT' : 'USD';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };
  const formatPositionMoney = (value, assetKey) => `${formatAssetCurrency(value, assetKey)} · ${getAssetCurrencyLabel(assetKey)}`;
  const getAssetCurrencyLabel = (assetKey) => portfolioAssetCurrencies[assetKey] || 'USD';
  const formatMoneyPair = (usdValue) => `${formatUsd(usdValue)} · ${formatMoney(usdValue * getUsdKztRate())}`;
  const formatPercent = (value) => `${value.toFixed(2)}%`;
  const normalRandom = () => {
    const first = Math.max(Math.random(), Number.EPSILON);
    const second = Math.random();
    return Math.sqrt(-2 * Math.log(first)) * Math.cos(2 * Math.PI * second);
  };

  function calculateCompoundInterest() {
    const initial = readNumber('compound-initial');
    const monthly = readNumber('compound-monthly');
    const annualRate = readNumber('compound-rate');
    const years = readNumber('compound-years');
    if (![initial, monthly, annualRate, years].every(Number.isFinite)
      || initial < 0 || monthly < 0 || annualRate < 0 || annualRate > 100
      || years < 1 || years > 50 || !Number.isInteger(years)) {
      throw new Error('Мәндерді тексеріңіз: пайыз 0–100%, мерзім 1–50 жыл аралығында болуы керек.');
    }

    const monthlyRate = (1 + annualRate / 100) ** (1 / 12) - 1;
    const balances = [initial];
    const contributions = [initial];
    let balance = initial;
    let investedToDate = initial;
    const yearlyBreakdown = [{ year: 0, balance: initial, invested: initial, growth: 0 }];
    for (let month = 1; month <= years * 12; month += 1) {
      balance *= 1 + monthlyRate;
      balance += monthly;
      investedToDate += monthly;
      if (month % 12 === 0) {
        balances.push(balance);
        contributions.push(investedToDate);
        yearlyBreakdown.push({ year: month / 12, balance, invested: investedToDate, growth: balance - investedToDate });
      }
    }

    const invested = initial + monthly * years * 12;
    const interest = balance - invested;
    document.querySelector('#compound-final-value').textContent = formatMoney(balance);
    document.querySelector('#compound-calculator').classList.add('has-result');
    document.querySelector('#compound-contributions').textContent = formatMoney(invested);
    document.querySelector('#compound-interest').textContent = formatMoney(interest);
    document.querySelector('#compound-error').hidden = true;
    document.querySelector('#compound-chart-rate-label').textContent =
      `${annualRate.toFixed(1)}% жылдық модель · ай сайын салым және капиталдандыру`;

    const breakdown = document.querySelector('#compound-breakdown-list');
    breakdown.replaceChildren();
    yearlyBreakdown.forEach(({ year, balance: yearBalance, invested: yearInvested, growth: yearGrowth }) => {
      const row = document.createElement('div');
      row.className = 'compound-breakdown-row';
      row.innerHTML = `<span>${year === 0 ? 'Қазір' : `${year}-жыл соңы`}</span><strong>${formatMoney(yearBalance)}</strong><span>Өз салымы: ${formatMoney(yearInvested)}</span><span class="${yearGrowth >= 0 ? 'compound-growth-positive' : 'compound-growth-negative'}">Өсім: ${yearGrowth >= 0 ? '+' : ''}${formatMoney(yearGrowth)}</span>`;
      breakdown.append(row);
    });

    const width = 1000;
    const height = 260;
    const left = 76;
    const right = 18;
    const top = 16;
    const bottom = 32;
    const maximum = Math.max(...balances, ...contributions, 1);
    const chartHeight = height - top - bottom;
    const chartWidth = width - left - right;
    const pointsFor = (series) => series.map((value, index) => {
      const x = left + (index / Math.max(1, series.length - 1)) * chartWidth;
      const y = height - bottom - (value / maximum) * chartHeight;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const totalPoints = pointsFor(balances);
    const investedPoints = pointsFor(contributions);
    const firstX = totalPoints[0].split(',')[0];
    const lastX = totalPoints[totalPoints.length - 1].split(',')[0];
    const baseline = height - bottom;
    document.querySelector('#compound-chart-line').setAttribute('points', totalPoints.join(' '));
    document.querySelector('#compound-chart-invested-line').setAttribute('points', investedPoints.join(' '));
    document.querySelector('#compound-chart-area').setAttribute('d', `M ${firstX} ${baseline} L ${totalPoints.join(' L ')} L ${lastX} ${baseline} Z`);
    const grid = document.querySelector('#compound-chart-grid');
    grid.replaceChildren();
    for (let step = 0; step <= 4; step += 1) {
      const y = top + (chartHeight / 4) * step;
      const value = maximum * (1 - step / 4);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(left));
      line.setAttribute('x2', String(width - right));
      line.setAttribute('y1', y.toFixed(1));
      line.setAttribute('y2', y.toFixed(1));
      line.setAttribute('class', 'compound-chart-gridline');
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', String(left - 8));
      label.setAttribute('y', String(y + 4));
      label.setAttribute('text-anchor', 'end');
      label.setAttribute('class', 'compound-chart-label');
      label.textContent = `${Math.round(value).toLocaleString('kk-KZ')} ₸`;
      grid.append(line, label);
    }
    document.querySelector('#compound-chart-start').textContent = '0 жыл';
    document.querySelector('#compound-chart-end').textContent = `${years} жыл`;
  }

  async function calculateHistoricalCompound() {
    const initial = readNumber('compound-initial');
    const monthly = readNumber('compound-monthly');
    const years = readNumber('compound-years');
    const assetKey = document.querySelector('#compound-asset').value;
    const asset = assets[assetKey];
    const status = document.querySelector('#compound-historical-status');
    if (![initial, monthly, years].every(Number.isFinite) || initial < 0 || monthly < 0 || years < 1 || years > 10 || !Number.isInteger(years)) {
      throw new Error('Нақты тарихи есеп үшін мерзімді 1–10 жыл аралығында енгізіңіз.');
    }
    if (!Number.isFinite(usdKztRate) || usdKztRate <= 0) throw new Error('USD/KZT нақты бағамы әлі жүктелмеді.');
    status.textContent = `${asset.name} бойынша тарихи бағалар жүктелуде...`;
    if (!marketApiAvailable) throw new Error('Нарық деректері тек жергілікті серверде қолжетімді (npm start).');
    const response = await fetch(`/api/market?symbol=${encodeURIComponent(asset.yahooSymbol)}&range=10y&interval=1mo`, { cache: 'no-store' });
    if (response.status === 404) throw new Error('Нарық деректері тек жергілікті серверде қолжетімді (npm start).');
    if (!response.ok) throw new Error('Тарихи нарық деректері алынбады.');
    const payload = await response.json();
    const result = payload.chart?.result?.[0];
    const timestamps = result?.timestamp || [];
    const closes = result?.indicators?.adjclose?.[0]?.adjclose || result?.indicators?.quote?.[0]?.close || [];
    const series = timestamps.map((timestamp, index) => ({ timestamp, close: Number(closes[index]) }))
      .filter((point) => Number.isFinite(point.close) && point.close > 0)
      .slice(-(years * 12 + 1));
    if (series.length < years * 12) throw new Error('Таңдалған мерзімге тарихи дерек жеткіліксіз.');

    let shares = initial / usdKztRate / series[0].close;
    let invested = initial;
    let balance = initial;
    const balances = [initial];
    const contributions = [initial];
    const yearlyBreakdown = [{ year: 0, balance: initial, invested: initial, growth: 0 }];
    series.slice(1).forEach((point, index) => {
      const month = index + 1;
      const contribution = monthly / usdKztRate;
      shares += contribution / point.close;
      invested += monthly;
      balance = shares * point.close * usdKztRate;
      balances.push(balance);
      contributions.push(invested);
      if (month % 12 === 0) yearlyBreakdown.push({ year: month / 12, balance, invested, growth: balance - invested });
    });

    document.querySelector('#compound-final-value').textContent = formatMoney(balance);
    document.querySelector('#compound-calculator').classList.add('has-result');
    document.querySelector('#compound-contributions').textContent = formatMoney(invested);
    document.querySelector('#compound-interest').textContent = formatMoney(balance - invested);
    document.querySelector('#compound-chart-rate-label').textContent = `${asset.name} · нақты айлық тарихи баға · ${series.length - 1} ай`;
    document.querySelector('#compound-error').hidden = true;
    status.textContent = `${asset.name}: бастапқы ақшаға акция алынды, әр ай сайын ${formatMoney(monthly)} қосылып, сол айдағы тарихи жабылу бағасымен қайта акция алынды. Соңғы нәтиже соңғы нақты бағаға бағаланды.`;

    const breakdown = document.querySelector('#compound-breakdown-list');
    breakdown.replaceChildren();
    yearlyBreakdown.forEach(({ year, balance: yearBalance, invested: yearInvested, growth: yearGrowth }) => {
      const row = document.createElement('div');
      row.className = 'compound-breakdown-row';
      row.innerHTML = `<span>${year === 0 ? 'Қазір' : `${year}-жыл соңы`}</span><strong>${formatMoney(yearBalance)}</strong><span>Өз салымы: ${formatMoney(yearInvested)}</span><span class="${yearGrowth >= 0 ? 'compound-growth-positive' : 'compound-growth-negative'}">Өзгеріс: ${yearGrowth >= 0 ? '+' : ''}${formatMoney(yearGrowth)}</span>`;
      breakdown.append(row);
    });

    const width = 1000;
    const height = 260;
    const left = 76;
    const right = 18;
    const top = 16;
    const bottom = 32;
    const maximum = Math.max(...balances, ...contributions, 1);
    const chartHeight = height - top - bottom;
    const chartWidth = width - left - right;
    const pointsFor = (values) => values.map((value, index) => {
      const x = left + (index / Math.max(1, values.length - 1)) * chartWidth;
      const y = height - bottom - (value / maximum) * chartHeight;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const totalPoints = pointsFor(balances);
    const investedPoints = pointsFor(contributions);
    document.querySelector('#compound-chart-line').setAttribute('points', totalPoints.join(' '));
    document.querySelector('#compound-chart-invested-line').setAttribute('points', investedPoints.join(' '));
    const firstX = totalPoints[0].split(',')[0];
    const lastX = totalPoints[totalPoints.length - 1].split(',')[0];
    document.querySelector('#compound-chart-area').setAttribute('d', `M ${firstX} ${height - bottom} L ${totalPoints.join(' L ')} L ${lastX} ${height - bottom} Z`);
    document.querySelector('#compound-chart-start').textContent = 'Бастау';
    document.querySelector('#compound-chart-end').textContent = `${years} жыл`;
  }

  function updateCompoundInterest() {
    const error = document.querySelector('#compound-error');
    const fields = [...compoundForm.querySelectorAll('input')];
    if (fields.every((input) => input.value.trim() === '')) {
      // Пайдаланушы әлі ештеңе енгізбеген: қате көрсетпейміз.
      error.hidden = true;
      return;
    }
    if (!compoundForm.checkValidity()) {
      error.textContent = 'Енгізілген мәндерді тексеріңіз.';
      error.hidden = false;
      return;
    }
    try {
      calculateCompoundInterest();
    } catch (exception) {
      error.textContent = exception.message;
      error.hidden = false;
    }
  }

  function showWelcomeStep(step) {
    document.querySelectorAll('[data-welcome-step]').forEach((section) => {
      section.hidden = section.dataset.welcomeStep !== step;
    });
    window.scrollTo(0, 0);
  }

  function updateRegistrationUI() {
    signupStatus.replaceChildren(avatarElement('topbar-avatar'), document.createTextNode(`Аккаунт: ${localProfile.username}`));
    signupStatus.hidden = false;
    signupOpenButton.hidden = true;
    accountLogoutButton.hidden = false;
  }

  function loadGoalTargets() {
    goalTargets = { car: null, home: null, retirement: null, education: null, phone: null };
    goalTargetStatus = '';
    try {
      const storedTargets = window.localStorage.getItem(getUserStorageKey(goalTargetsStorageKey));
      if (!storedTargets) return;
      const parsedTargets = JSON.parse(storedTargets);
      if (!parsedTargets || typeof parsedTargets !== 'object' || Array.isArray(parsedTargets)) {
        throw new Error('Мақсат сомаларының сақталған пішімі дұрыс емес.');
      }
      Object.keys(goalTargets).forEach((key) => {
        const target = parsedTargets[key];
        if (target === null || target === undefined) return;
        if (Number.isFinite(target) && target > 0) goalTargets[key] = target;
        else throw new Error('Мақсат сомасының сақталған мәні жарамсыз.');
      });
    } catch (error) {
      goalTargetStatus = `Мақсат сомаларын оқу мүмкін болмады: ${error.message}`;
    }
  }

  function initializeUserData() {
    const userStorageKey = localProfile.username.toLowerCase();
    if (loadedUserStorageKey === userStorageKey) return;
    loadedUserStorageKey = userStorageKey;
    loadGoalTargets();
    loadPortfolio();
    renderPortfolio();
    showSavedUsdKztRate();
    loadInvestmentProgress();
    loadAcademyState();
    renderInvestmentProgress();
    renderInvestmentPathways();
    loadInvestmentNotebook();
    document.querySelector('#portfolio-asset').dispatchEvent(new Event('change'));
    renderGoals();
    renderDashboard();
  }

  function showAuthenticatedUser(user) {
    localProfile = user;
    welcomeScreen.hidden = true;
    appShell.hidden = false;
    welcomeError.hidden = true;
    updateRegistrationUI();
    initializeUserData();
    renderDashboard();
  }

  function getLocalAccounts() {
    const stored = window.localStorage.getItem(localAccountsKey);
    if (!stored) return [];
    const accounts = JSON.parse(stored);
    if (!Array.isArray(accounts)) throw new Error('Осы браузердегі аккаунт деректері жарамсыз.');
    return accounts;
  }

  function bytesToHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  function hexToBytes(hex) {
    if (typeof hex !== 'string' || !/^(?:[0-9a-f]{2})+$/i.test(hex)) throw new Error('Құпиясөз хэші жарамсыз.');
    return Uint8Array.from(hex.match(/.{2}/g), (byte) => Number.parseInt(byte, 16));
  }

  async function hashLocalPassword(password, salt, iterations = PASSWORD_ITERATIONS) {
    if (!window.crypto?.subtle) {
      throw new Error('Құпиясөзді осы браузерде қауіпсіз өңдеу мүмкін болмады. Сайтты HTTPS арқылы ашыңыз.');
    }
    const key = await window.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const hash = await window.crypto.subtle.deriveBits({
      name: 'PBKDF2',
      salt,
      iterations,
      hash: 'SHA-256'
    }, key, 256);
    return new Uint8Array(hash);
  }

  async function createLocalAccount({ name, username, password, interest, plan, role = 'student' }) {
    const normalizedUsername = username.trim().toLowerCase();
    if (cloud()) {
      try {
        await cloud().connect(normalizedUsername, password, name.trim());
      } catch (error) {
        if (/already|registered|exists/i.test(error.message)) throw new Error('Бұл логин бос емес. Басқа логин таңдаңыз.');
      }
    }
    const accounts = getLocalAccounts();
    if (accounts.some((account) => account.username === normalizedUsername)) {
      throw new Error('Бұл логин осы браузерде қолданылып тұр. Басқа логин таңдаңыз.');
    }
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const passwordHash = await hashLocalPassword(password, salt);
    const account = {
      username: normalizedUsername,
      name: name.trim(),
      interest,
      role: ['student', 'teacher', 'adult'].includes(role) ? role : 'student',
      plan: plan.trim(),
      salt: bytesToHex(salt),
      iterations: PASSWORD_ITERATIONS,
      passwordHash: bytesToHex(passwordHash),
      createdAt: new Date().toISOString()
    };
    accounts.push(account);
    window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
    startLocalSession(normalizedUsername);
    window.setTimeout(syncFromCloud, 0);
    return account;
  }

  function startLocalSession(username) {
    window.localStorage.setItem(localSessionKey, JSON.stringify({ username, expires: Date.now() + SESSION_TTL_MS }));
  }

  function readLoginGuard() {
    try {
      const guard = JSON.parse(window.localStorage.getItem(loginGuardKey) || '{}');
      return guard && typeof guard === 'object' ? guard : {};
    } catch {
      return {};
    }
  }

  function recordLoginFailure(username) {
    const guard = readLoginGuard();
    const entry = guard[username] || { fails: 0, lockedUntil: 0 };
    entry.fails += 1;
    if (entry.fails >= LOGIN_FREE_ATTEMPTS) {
      // 5-ші қатеден кейін күту уақыты екі есеге өседі: 30 с, 60 с ... 15 минутқа дейін.
      const delay = Math.min(30000 * 2 ** (entry.fails - LOGIN_FREE_ATTEMPTS), 15 * 60 * 1000);
      entry.lockedUntil = Date.now() + delay;
    }
    guard[username] = entry;
    window.localStorage.setItem(loginGuardKey, JSON.stringify(guard));
  }

  function constantTimeEqual(left, right) {
    if (left.length !== right.length) return false;
    let difference = 0;
    for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
    return difference === 0;
  }

  async function loginLocalAccount(username, password) {
    const normalizedUsername = username.trim().toLowerCase();
    const guard = readLoginGuard()[normalizedUsername];
    if (guard && guard.lockedUntil > Date.now()) {
      throw new Error('Тым көп сәтсіз әрекет болды. Біраз уақыттан кейін қайталаңыз.');
    }
    const accounts = getLocalAccounts();
    const account = accounts.find((item) => item.username === normalizedUsername);
    if (!account) {
      const restored = await restoreAccountFromCloud(normalizedUsername, password);
      if (restored) return restored;
    }
    const iterations = Number.isInteger(account?.iterations) ? account.iterations : LEGACY_PASSWORD_ITERATIONS;
    // Аккаунт жоқ болса да хэш есептеледі: жауап уақыты логиннің бар-жоғын білдірмейді.
    const salt = account ? hexToBytes(account.salt) : new Uint8Array(16);
    const passwordHash = await hashLocalPassword(password, salt, iterations);
    if (!account || !constantTimeEqual(passwordHash, hexToBytes(account.passwordHash))) {
      recordLoginFailure(normalizedUsername);
      throw new Error('Логин немесе құпиясөз қате. Аккаунт тек ол ашылған браузерде сақталады.');
    }
    const cleanGuard = readLoginGuard();
    delete cleanGuard[normalizedUsername];
    window.localStorage.setItem(loginGuardKey, JSON.stringify(cleanGuard));
    if (iterations < PASSWORD_ITERATIONS) {
      // Ескі аккаунттың хэшін жаңа, күштірек параметрмен қайта жазамыз.
      const newSalt = window.crypto.getRandomValues(new Uint8Array(16));
      account.salt = bytesToHex(newSalt);
      account.passwordHash = bytesToHex(await hashLocalPassword(password, newSalt, PASSWORD_ITERATIONS));
      account.iterations = PASSWORD_ITERATIONS;
      window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
    }
    startLocalSession(normalizedUsername);
    window.setTimeout(() => connectCloud(normalizedUsername, password, account.name), 0);
    return account;
  }

  function openSignup() {
    signupError.hidden = true;
    signupForm.reset();
    signupDialog.showModal();
  }

  function restoreSession() {
    try {
      const storedSession = window.localStorage.getItem(localSessionKey);
      if (!storedSession) return;
      let username = storedSession;
      if (storedSession.startsWith('{')) {
        const session = JSON.parse(storedSession);
        if (!session || typeof session.username !== 'string' || !(session.expires > Date.now())) {
          window.localStorage.removeItem(localSessionKey);
          if (cloud()) cloud().signOut();
          return;
        }
        username = session.username;
      }
      const account = getLocalAccounts().find((item) => item.username === username);
      if (account) {
        startLocalSession(account.username);
        showAuthenticatedUser(account);
        window.setTimeout(syncFromCloud, 0);
        return;
      }
      window.localStorage.removeItem(localSessionKey);
    } catch (error) {
      welcomeError.textContent = `Аккаунтты осы браузерден оқу мүмкін болмады: ${error.message}`;
      welcomeError.hidden = false;
    }
  }

  function setPortfolioStatus(message, isError = false) {
    if (!portfolioStatus) return;
    portfolioStatus.textContent = message;
    portfolioStatus.classList.toggle('status-error', isError);
  }

  function showSavedUsdKztRate() {
    const input = document.querySelector('#portfolio-fx-rate');
    const status = document.querySelector('#portfolio-fx-status');
    input.value = Number.isFinite(usdKztRate) && usdKztRate > 0 ? usdKztRate.toFixed(2) : '';
    status.textContent = Number.isFinite(usdKztRate) && usdKztRate > 0
      ? 'Сақталған бағам. Өзгерсе, мұнда жаңартыңыз.'
      : 'Теңгедегі есептер үшін USD/KZT бағамын қолмен енгізіңіз.';
  }

  function loadPortfolio() {
    try {
      usdKztRate = null;
      document.querySelector('#portfolio-fx-rate').value = '';
      const fxRate = window.localStorage.getItem(getUserStorageKey(portfolioFxStorageKey));
      if (fxRate !== null) {
        const parsedFxRate = Number(fxRate);
        if (!Number.isFinite(parsedFxRate) || parsedFxRate < 1 || parsedFxRate > 1000000) {
          usdKztRate = null;
          window.localStorage.removeItem(getUserStorageKey(portfolioFxStorageKey));
          setPortfolioStatus('Сақталған USD/KZT бағамы жарамсыз болды. Нақты бағам қайта жүктелуде.', true);
          document.querySelector('#portfolio-fx-rate').value = '';
        } else {
          usdKztRate = parsedFxRate;
          document.querySelector('#portfolio-fx-rate').value = String(parsedFxRate);
        }
      }
      const rate = getUsdKztRate();
      const stored = window.localStorage.getItem(getUserStorageKey(portfolioStorageKey));
      if (!stored) {
        portfolioPositions = [];
        return;
      }
      let parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) throw new Error('Сақталған портфель деректерінің пішімі дұрыс емес.');
      let migrated = false;
      const demoPositionIds = new Set(['mansur-tsla-demo', 'mansur-aapl-demo', 'mansur-nvda-demo']);
      const userPositions = parsed.filter((position) => !position || !demoPositionIds.has(position.id));
      if (userPositions.length !== parsed.length) {
        parsed = userPositions;
        migrated = true;
      }
      parsed.forEach((position) => {
        if (!position || typeof position !== 'object') throw new Error('Сақталған позиция пішімі дұрыс емес.');
        const normalizedAsset = normalizePortfolioAsset(position.asset);
        if (normalizedAsset !== position.asset) {
          position.asset = normalizedAsset;
          migrated = true;
        }
        if (!Number.isFinite(position.priceUsd) && Number.isFinite(position.price) && position.price > 0) {
          position.priceUsd = position.price / rate;
          position.marketPriceUsd = (position.marketPrice || position.price) / rate;
          delete position.price;
          delete position.marketPrice;
          migrated = true;
        }
      });
      const valid = parsed.every((position) =>
        typeof position.id === 'string' &&
        Object.hasOwn(portfolioAssets, position.asset) &&
        Object.hasOwn(portfolioGoals, position.goal) &&
        Number.isFinite(position.quantity) && position.quantity > 0 &&
        Number.isFinite(position.priceUsd) && position.priceUsd > 0 &&
        Number.isFinite(position.marketPriceUsd) && position.marketPriceUsd > 0 &&
        Number.isFinite(position.createdAt)
      );
      if (!valid) throw new Error('Сақталған портфель деректерінің пішімі дұрыс емес.');
      portfolioPositions = parsed;
      if (migrated) savePortfolio();
    } catch (error) {
      setPortfolioStatus(`Портфель браузерден оқылмады: ${error.message}`, true);
    }
  }

  function savePortfolio() {
    try {
      window.localStorage.setItem(getUserStorageKey(portfolioStorageKey), JSON.stringify(portfolioPositions));
      setPortfolioStatus('Позиция осы браузерде сақталды. USD бағалары мен бағамды қолмен жаңартыңыз; брокерге қосылмаған.');
    } catch (error) {
      setPortfolioStatus(`Өзгерістер осы бет ашық тұрғанша ғана сақталады: ${error.message}`, true);
    }
  }

  function formatQuantity(quantity) {
    return new Intl.NumberFormat('kk-KZ', { maximumFractionDigits: 6 }).format(quantity);
  }

  function createPositionElement(position, hasFxRate) {
    const item = document.createElement('article');
    item.className = 'position-item';

    const heading = document.createElement('div');
    heading.className = 'position-item-heading';
    const assetName = document.createElement('strong');
    assetName.textContent = portfolioAssets[position.asset];
    const logo = document.createElement('span');
    logo.className = `position-logo holding-logo-${position.asset}`;
    const ticker = { tesla: 'T', apple: 'A', nvidia: 'N' }[position.asset] || portfolioAssets[position.asset].slice(0, 2).toUpperCase();
    logo.textContent = ticker;
    if (companyLogoUrls[position.asset]) {
      const image = document.createElement('img');
      image.src = companyLogoUrls[position.asset];
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      image.addEventListener('load', () => logo.classList.add('has-image'), { once: true });
      image.addEventListener('error', () => image.remove(), { once: true });
      logo.append(image);
    }
    const nameRow = document.createElement('div');
    nameRow.className = 'position-name-row';
    nameRow.append(logo, assetName);

    const valueDetails = document.createElement('div');
    valueDetails.className = 'position-value';
    const totalValue = document.createElement('strong');
    totalValue.textContent = formatPositionMoney(position.quantity * position.marketPriceUsd, position.asset);
    const convertedValue = document.createElement('span');
    convertedValue.textContent = hasFxRate ? formatMoney(position.quantity * position.marketPriceUsd * getUsdKztRate()) : 'USD/KZT бағамы енгізілмеген';
    const investedValue = document.createElement('span');
    investedValue.textContent = `${formatPositionMoney(position.quantity * position.priceUsd, position.asset)} салынған`;
    valueDetails.append(totalValue, convertedValue, investedValue);

    const removeButton = document.createElement('button');
    removeButton.className = 'position-delete';
    removeButton.type = 'button';
    removeButton.dataset.positionId = position.id;
    removeButton.setAttribute('aria-label', `${portfolioAssets[position.asset]} позициясын өшіру`);
    removeButton.textContent = '×';
    heading.append(nameRow, valueDetails, removeButton);

    const details = document.createElement('div');
    details.className = 'position-item-details';
    const assetQuantity = document.createElement('div');
    assetQuantity.className = 'position-quantity';
    const quantity = document.createElement('strong');
    quantity.textContent = `${formatQuantity(position.quantity)} ${portfolioAssetUnits[position.asset].unit}`;
    const goal = document.createElement('span');
    goal.className = 'goal-chip';
    goal.textContent = position.goal === 'other' && position.customGoal
      ? position.customGoal
      : portfolioGoals[position.goal];
    assetQuantity.append(quantity, goal);

    const unitPrice = document.createElement('span');
    unitPrice.className = 'position-unit-price';
    unitPrice.textContent = `Сатып алу ${formatAssetCurrency(position.priceUsd, position.asset)} / ${portfolioAssetUnits[position.asset].priceUnit}`;

    const livePrice = document.createElement('label');
    livePrice.className = 'position-live-price';
    const livePriceLabel = document.createElement('span');
    livePriceLabel.textContent = `Соңғы енгізілген баға, ${getAssetCurrencyLabel(position.asset)}`;
    const livePriceInput = document.createElement('input');
    livePriceInput.type = 'number';
    livePriceInput.min = '0.01';
    livePriceInput.max = '1000000000';
    livePriceInput.step = '0.01';
    livePriceInput.value = String(position.marketPriceUsd);
    livePriceInput.dataset.positionPrice = position.id;
    livePriceInput.setAttribute('aria-label', `${portfolioAssets[position.asset]} ${portfolioAssetUnits[position.asset].unit} соңғы енгізілген бағасы ${getAssetCurrencyLabel(position.asset)}`);
    livePrice.append(livePriceLabel, livePriceInput);

    const change = position.quantity * (position.marketPriceUsd - position.priceUsd);
    const returnValue = document.createElement('span');
    returnValue.className = `position-return ${change >= 0 ? 'positive' : 'negative'}`;
    const percentage = (change / (position.quantity * position.priceUsd)) * 100;
    returnValue.textContent = `${change >= 0 ? '+' : ''}${formatPositionMoney(change, position.asset)} · ${percentage >= 0 ? '+' : ''}${percentage.toFixed(2)}%`;

    details.append(assetQuantity, unitPrice, livePrice, returnValue);
    item.append(heading, details);
    return item;
  }

  function renderGoals() {
    const hasFxRate = Number.isFinite(usdKztRate) && usdKztRate > 0;
    const goalDefinitions = [
      { key: 'car', title: 'Көлік', target: goalTargets.car, visual: '<svg viewBox="0 0 180 120" aria-hidden="true"><path d="M22 78h136v22H22z" fill="#16875e"/><path d="m45 78 13-29a10 10 0 0 1 9-6h47a10 10 0 0 1 9 6l13 29" fill="#20b879"/><path d="M67 64h50l-7-15H74z" fill="#d8f3e5"/><circle cx="53" cy="101" r="13" fill="#173b2d"/><circle cx="127" cy="101" r="13" fill="#173b2d"/><circle cx="53" cy="101" r="5" fill="#f3fff8"/><circle cx="127" cy="101" r="5" fill="#f3fff8"/><circle cx="145" cy="28" r="15" fill="#f5c967"/></svg>', description: 'Алғашқы көлікке немесе отбасылық автокөлікке қор жинау.', action: 'Көлікке актив қосу' },
      { key: 'home', title: 'Үй', target: goalTargets.home, visual: '<svg viewBox="0 0 180 120" aria-hidden="true"><circle cx="145" cy="25" r="15" fill="#f5c967"/><path d="m30 61 60-43 60 43v49H30z" fill="#e7f5eb" stroke="#16875e" stroke-width="6"/><path d="M75 110V75h30v35M49 66h20v18H49zm62 0h20v18h-20z" fill="#abdcc1" stroke="#16875e" stroke-width="4"/><path d="M20 111h140" stroke="#48a878" stroke-width="5" stroke-linecap="round"/></svg>', description: 'Баспанаға бастапқы жарна немесе үй қорын қалыптастыру.', action: 'Үйге актив қосу' },
      { key: 'retirement', title: 'Зейнет', target: goalTargets.retirement, visual: '<svg viewBox="0 0 180 120" aria-hidden="true"><circle cx="135" cy="30" r="18" fill="#f5c967"/><path d="M20 100h140" stroke="#16875e" stroke-width="6" stroke-linecap="round"/><path d="M35 88c20-30 38-42 57-30s32 9 53-25" fill="none" stroke="#20b879" stroke-width="8" stroke-linecap="round"/><path d="m130 34 15-2-3 15" fill="none" stroke="#16875e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="83" r="9" fill="#abdcc1"/></svg>', description: 'Ұзақ мерзімді еркіндікке арналған капитал.', action: 'Зейнетке актив қосу' },
      { key: 'education', title: 'Білім', target: goalTargets.education, visual: '<svg viewBox="0 0 180 120" aria-hidden="true"><path d="m25 48 65-28 65 28-65 28z" fill="#4a3c68"/><path d="M55 64v28c18 12 52 12 70 0V64" fill="#6a5a91"/><path d="M155 49v37" stroke="#16875e" stroke-width="5"/><circle cx="155" cy="91" r="7" fill="#f5c967"/><path d="M90 20v56" stroke="#f5c967" stroke-width="5"/></svg>', description: 'Оқу, курс немесе баланың білім қорына жинақ.', action: 'Білімге актив қосу' },
      { key: 'phone', title: 'Телефон', target: goalTargets.phone, visual: '<svg viewBox="0 0 180 120" aria-hidden="true"><rect x="61" y="12" width="58" height="96" rx="11" fill="#d8f3e5" stroke="#16875e" stroke-width="6"/><rect x="69" y="23" width="42" height="68" rx="4" fill="#20b879"/><circle cx="90" cy="100" r="3" fill="#16875e"/><circle cx="145" cy="28" r="15" fill="#f5c967"/></svg>', description: 'Құрылғы немесе байланысқа қажет қаражат.', action: 'Телефонға актив қосу' }
    ];
    const navigator = document.querySelector('#goal-navigator');
    const totals = new Map(goalDefinitions.map(({ key }) => [key, 0]));
    portfolioPositions.forEach((position) => {
      if (totals.has(position.goal)) totals.set(position.goal, totals.get(position.goal) + getPositionInvested(position));
    });
    navigator.replaceChildren();
    goalDefinitions.forEach((goalDefinition) => {
      const amount = totals.get(goalDefinition.key);
      const hasTarget = hasFxRate && Number.isFinite(goalDefinition.target) && goalDefinition.target > 0;
      const percentage = hasTarget ? Math.min((amount / goalDefinition.target) * 100, 100) : 0;
      const card = document.createElement('article');
      card.className = 'goal-navigator-card';
      card.innerHTML = `<div class="goal-art">${goalDefinition.visual}<span class="goal-art-caption">FINPATH · ${goalDefinition.title.toUpperCase()}</span></div><div class="goal-card-heading"><div><span class="goal-card-kicker">МАҚСАТ ҚОРЫ</span><h2>${goalDefinition.title}</h2></div><span class="goal-percent">${hasTarget ? `${percentage.toFixed(1)}%` : '—'}</span></div><p class="goal-description">${goalDefinition.description}</p><div class="goal-target-line"><span>Салым ретінде енгізілгені</span><strong>${hasFxRate || !amount ? formatMoney(amount) : '—'}</strong></div><label class="goal-target-input"><span>Мақсат сомасы, ₸</span><input type="number" min="1" step="1" data-goal-target="${goalDefinition.key}" value="${Number.isFinite(goalDefinition.target) ? goalDefinition.target : ''}" placeholder="Өз соманы енгізіңіз" aria-label="${goalDefinition.title} мақсатының сомасы"></label><div class="goal-progress-bar" role="progressbar" aria-label="${goalDefinition.title} мақсатының орындалуы" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percentage)}"><div class="goal-progress-fill" style="width:${percentage}%"></div></div><div class="goal-target-row"><span>${hasTarget ? `Мақсат: ${formatMoney(goalDefinition.target)}` : goalDefinition.target ? 'Теңгедегі бағам керек' : 'Мақсат сомасы енгізілмеген'}</span><strong>${hasTarget ? `Қалды: ${formatMoney(Math.max(0, goalDefinition.target - amount))}` : '—'}</strong></div><button class="recalculate-button goal-action" type="button" data-add-goal="${goalDefinition.key}">${goalDefinition.action} →</button>`;
      navigator.append(card);
    });

    const total = Array.from(totals.values()).reduce((sum, amount) => sum + amount, 0);
    document.querySelector('#goals-total-progress').textContent = hasFxRate ? formatMoney(total) : '—';
    const chart = document.querySelector('#goals-chart-bars');
    const max = Math.max(...goalDefinitions.map(({ key }) => totals.get(key)), 1);
    chart.replaceChildren();
    goalDefinitions.forEach((goal, index) => {
      const x = 50 + index * (840 / Math.max(1, goalDefinitions.length - 1));
      const barHeight = (totals.get(goal.key) / max) * 165;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(210 - barHeight));
      rect.setAttribute('width', '90');
      rect.setAttribute('height', String(barHeight));
      rect.setAttribute('rx', '9');
      rect.setAttribute('class', 'goals-chart-bar');
      const amountLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      amountLabel.setAttribute('x', String(x + 45));
      amountLabel.setAttribute('y', String(Math.max(26, 198 - barHeight)));
      amountLabel.setAttribute('text-anchor', 'middle');
      amountLabel.textContent = hasFxRate ? formatMoney(totals.get(goal.key)) : '—';
      const categoryLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      categoryLabel.setAttribute('x', String(x + 45));
      categoryLabel.setAttribute('y', '244');
      categoryLabel.setAttribute('text-anchor', 'middle');
      categoryLabel.textContent = goal.title;
      chart.append(rect, amountLabel, categoryLabel);
    });
    document.querySelector('#goal-target-status').textContent =
      goalTargetStatus || 'Мақсат сомаларын әр картаға өзіңіз енгізіп, өзгерісті сақтаңыз.';
    const actionList = document.querySelector('#goals-action-list');
    actionList.replaceChildren();
    const actions = [
      ['1', 'Мақсатты таңдаңыз', 'Портфельден мақсатқа сәйкес бағытты белгілеңіз.'],
      ['2', 'Ай сайын ақша қосыңыз', 'Тұрақты салым мақсат прогресін жылдамдатады.'],
      ['3', 'Нәтижені бақылаңыз', 'Нақты жиналған соманы, қалған қаражатты және пайызды салыстырыңыз.']
    ];
    actions.forEach(([number, title, text]) => {
      const item = document.createElement('div');
      item.className = 'goals-action-item';
      item.innerHTML = `<span>${number}</span><div><strong>${title}</strong><p>${text}</p></div>`;
      actionList.append(item);
    });
  }

  function getPositionInvested(position) {
    return position.quantity * position.priceUsd * getUsdKztRate();
  }

  function getPositionMarketValue(position) {
    return position.quantity * position.marketPriceUsd * getUsdKztRate();
  }

  function renderDashboard() {
    const greeting = document.querySelector('#dashboard-greeting');
    const holdingsContainer = document.querySelector('#dashboard-holdings');
    if (!holdingsContainer) return;
    const hasFxRate = Number.isFinite(usdKztRate) && usdKztRate > 0;

    greeting.textContent = localProfile
      ? `Сәлем, ${localProfile.name}!`
      : 'Қош келдіңіз!';

    const invested = portfolioPositions.reduce((sum, position) => sum + getPositionInvested(position), 0);
    const holdingsValue = portfolioPositions.reduce((sum, position) => sum + getPositionMarketValue(position), 0);
    const totalCapital = holdingsValue;
    const netChange = holdingsValue - invested;

    const holdingsUsd = portfolioPositions.reduce((sum, position) => sum + position.quantity * position.marketPriceUsd, 0);
    document.querySelector('#dashboard-capital').textContent = !portfolioPositions.length ? formatMoney(0) : hasFxRate ? formatMoney(totalCapital) : formatUsd(holdingsUsd);
    document.querySelector('#dash-holdings-section').hidden = !portfolioPositions.length;
    document.querySelector('#dash-market-section').hidden = !portfolioPositions.length;
    renderDashboardLearning();
    document.querySelector('#dashboard-position-count').textContent = String(portfolioPositions.length);
    document.querySelector('#dashboard-position-assets').textContent = portfolioPositions.length
      ? [...new Set(portfolioPositions.map((position) => portfolioAssets[position.asset]))].join(', ')
      : 'Әзірге актив жоқ';
    document.querySelector('#dashboard-onboarding').hidden = portfolioPositions.length > 0;
    document.querySelector('#dashboard-market-value').textContent = hasFxRate
      ? `${formatMoney(holdingsValue)} (${formatUsd(holdingsUsd)})`
      : formatUsd(holdingsUsd);
    document.querySelector('#dashboard-market-invested').textContent = hasFxRate
      ? `${formatMoney(invested)} (${formatUsd(portfolioPositions.reduce((sum, position) => sum + position.quantity * position.priceUsd, 0))})`
      : formatUsd(portfolioPositions.reduce((sum, position) => sum + position.quantity * position.priceUsd, 0));
    const changeElement = document.querySelector('#dashboard-market-change');
    const changeUsd = portfolioPositions.reduce((sum, position) => sum + position.quantity * (position.marketPriceUsd - position.priceUsd), 0);
    changeElement.textContent = hasFxRate
      ? `${netChange > 0 ? '+' : ''}${formatMoney(netChange)} (${changeUsd > 0 ? '+' : ''}${formatUsd(changeUsd)})`
      : `${changeUsd > 0 ? '+' : ''}${formatUsd(changeUsd)}`;
    changeElement.classList.toggle('market-positive', netChange >= 0);
    changeElement.classList.toggle('market-negative', netChange < 0);

    holdingsContainer.replaceChildren();
    portfolioPositions.forEach((position) => {
      const change = position.quantity * (position.marketPriceUsd - position.priceUsd);
      const percentage = position.priceUsd > 0 ? ((position.marketPriceUsd - position.priceUsd) / position.priceUsd) * 100 : 0;
      const card = document.createElement('article');
      card.className = 'holding-card';

      const top = document.createElement('div');
      top.className = 'holding-card-top';
      const company = document.createElement('div');
      company.className = 'holding-company';
      const logo = document.createElement('span');
      logo.className = `holding-logo holding-logo-${position.asset}`;
      const logoText = position.asset === 'tesla' ? 'T' : position.asset === 'apple' ? 'A' : position.asset === 'nvidia' ? 'N' : portfolioAssets[position.asset].slice(0, 2).toUpperCase();
      logo.textContent = logoText;
      if (companyLogoUrls[position.asset]) {
        const logoImage = document.createElement('img');
        logoImage.src = companyLogoUrls[position.asset];
        logoImage.alt = '';
        logoImage.setAttribute('aria-hidden', 'true');
        logoImage.addEventListener('load', () => logo.classList.add('has-image'), { once: true });
        logoImage.addEventListener('error', () => logoImage.remove(), { once: true });
        logo.append(logoImage);
      }
      const companyText = document.createElement('div');
      const companyName = document.createElement('strong');
      companyName.textContent = portfolioAssets[position.asset];
      const ticker = document.createElement('span');
      ticker.textContent = position.asset === 'tesla' ? 'NASDAQ · TSLA' : position.asset === 'apple' ? 'NASDAQ · AAPL' : position.asset === 'nvidia' ? 'NASDAQ · NVDA' : portfolioAssets[position.asset];
      ticker.textContent += ` · ${formatQuantity(position.quantity)} ${portfolioAssetUnits[position.asset].unit}`;
      companyText.append(companyName, ticker);
      company.append(logo, companyText);

      top.append(company);

      const bottom = document.createElement('div');
      bottom.className = 'holding-card-bottom';
      const value = document.createElement('div');
      value.className = 'holding-value';
      const current = document.createElement('strong');
      current.textContent = `${formatPositionMoney(position.quantity * position.marketPriceUsd, position.asset)} · ${hasFxRate ? formatMoney(position.quantity * position.marketPriceUsd * getUsdKztRate()) : 'USD/KZT бағамы енгізілмеген'}`;
      const basis = document.createElement('span');
      basis.textContent = `Салынғаны ${formatPositionMoney(position.quantity * position.priceUsd, position.asset)} · ${hasFxRate ? formatMoney(position.quantity * position.priceUsd * getUsdKztRate()) : 'USD/KZT бағамы енгізілмеген'}`;
      value.append(current, basis);
      const returnLabel = document.createElement('span');
      returnLabel.className = `holding-return ${change >= 0 ? 'positive' : 'negative'}`;
      const positionChangeUsd = position.quantity * (position.marketPriceUsd - position.priceUsd);
      returnLabel.textContent = `${positionChangeUsd > 0 ? '+' : ''}${formatPositionMoney(positionChangeUsd, position.asset)} · ${percentage > 0 ? '+' : ''}${percentage.toFixed(2)}%`;
      bottom.append(value, returnLabel);
      card.append(top, bottom);
      holdingsContainer.append(card);

    });

    if (portfolioPositions.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'dashboard-empty';
      empty.textContent = 'Портфель бос. Позиция қосылғанда жалпы капитал мен мақсат прогресі қайта есептеледі.';
      holdingsContainer.append(empty);
    }

    const goalContributions = portfolioPositions
      .filter((position) => Object.hasOwn(goalTargets, position.goal))
      .reduce((sum, position) => sum + getPositionInvested(position), 0);
    document.querySelector('#dashboard-goal-contributions').textContent =
      !goalContributions || (Number.isFinite(usdKztRate) && usdKztRate > 0) ? formatMoney(goalContributions) : '—';

    renderNews();
  }

  function renderNews() {
    const heldAssets = new Set(portfolioPositions.map((position) => normalizePortfolioAsset(position.asset)));
    const homeNews = document.querySelector('#home-news-list');
    const officialNews = document.querySelector('#official-news-list');
    const latestNewsDate = companyNews.reduce((latest, story) => story.date > latest ? story.date : latest, companyNews[0].date);
    document.querySelector('#news-updated-label').textContent = `Соңғы дерек: ${formatDate(new Date(`${latestNewsDate}T00:00:00`))}`;

    function createNewsCard(story) {
      const card = document.createElement('article');
      card.className = 'real-news-card';
      const image = document.createElement('img');
      image.className = story.imageType === 'logo' ? 'real-news-image real-news-image-logo' : 'real-news-image';
      image.src = story.image;
      image.alt = story.imageAlt;
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => {
        image.remove();
        const fallback = document.createElement('div');
        fallback.className = `news-visual-fallback news-visual-${story.asset}`;
        const mark = document.createElement('span');
        mark.textContent = story.ticker?.replace(/[^A-Z0-9]/g, '').slice(0, 3) || story.company.slice(0, 1);
        const label = document.createElement('small');
        label.textContent = story.company;
        fallback.append(mark, label);
        card.prepend(fallback);
      }, { once: true });

      const content = document.createElement('div');
      content.className = 'real-news-content';
      const meta = document.createElement('div');
      meta.className = 'real-news-meta';
      const [year, month, day] = story.date.split('-').map(Number);
      const isHeldAsset = heldAssets.has(normalizePortfolioAsset(story.asset));
      const language = uiPreferences.language;
      const dateLabel = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      meta.textContent = `${story.company} · ${dateLabel}${isHeldAsset ? ` · ${localizePhrase('Портфеліңізде бар', language)}` : ''}`;
      const title = document.createElement('h3');
      title.textContent = localizePhrase(story.headline, language);
      const summary = document.createElement('p');
      summary.textContent = localizePhrase(story.summary, language);
      const impact = document.createElement('div');
      impact.className = 'news-impact';
      const impactHeading = document.createElement('strong');
      impactHeading.textContent = localizePhrase('Инвестор үшін маңызы', language);
      const impactText = document.createElement('span');
      impactText.textContent = localizePhrase(story.impact, language);
      impact.append(impactHeading, impactText);
      const source = document.createElement('a');
      source.className = 'real-news-source';
      source.href = story.url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      source.textContent = `${localizePhrase('Дереккөз:', language)} ${story.source} ↗`;
      content.append(meta, title, summary, impact, source);
      card.append(image, content);
      return card;
    }

    if (homeNews) {
      if (!homeNews.dataset.navigationBound) {
        homeNews.addEventListener('click', (event) => {
          const button = event.target.closest('[data-open-page]');
          if (!button) return;
          const tab = assistantTabByPage[button.dataset.openPage];
          if (tab) activateAssistantTab(tab);
        });
        homeNews.dataset.navigationBound = 'true';
      }
      const matchingStories = companyNews
        .filter((story) => heldAssets.has(story.asset))
        .sort((first, second) => second.date.localeCompare(first.date));
      homeNews.replaceChildren(...matchingStories.map(createNewsCard));
      if (matchingStories.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'real-news-empty';
        const heldNames = [...heldAssets]
          .filter((asset) => portfolioAssets[asset])
          .map((asset) => portfolioAssets[asset]);
        empty.textContent = heldNames.length
          ? `${heldNames.join(', ')} бойынша жаңа ресми жарияланым бұл шолуда жоқ. Барлық жаңалықтарды ашып, басқа компанияларды да тексеріңіз.`
          : 'Портфеліңізде компания акциясы жоқ. Компания қоссаңыз, оған қатысты жаңалықтар осы жерде көрсетіледі.';
        homeNews.append(empty);
        const openNews = document.createElement('button');
        openNews.type = 'button';
        openNews.className = 'dashboard-link';
        openNews.dataset.openPage = 'news';
        openNews.textContent = 'Барлық жаңалықтарды ашу →';
        homeNews.append(openNews);
      }
    }

    if (officialNews) {
      const filters = Array.from(document.querySelectorAll('[data-news-filter]'));
      const showStories = (filter) => {
        const stories = companyNews
          .filter((story) => filter === 'all' || story.asset === filter)
          .sort((first, second) => second.date.localeCompare(first.date));
        officialNews.replaceChildren(...stories.map(createNewsCard));
        if (filters.length) filters.forEach((button) => button.classList.toggle('active', button.dataset.newsFilter === filter));
      };
      showStories('all');
      filters.forEach((button) => {
        button.onclick = () => showStories(button.dataset.newsFilter);
      });
    }
  }

  function renderPortfolio() {
    if (!portfolioList) return;
    const hasFxRate = Number.isFinite(usdKztRate) && usdKztRate > 0;
    const totalInvestedUsd = portfolioPositions.reduce((sum, position) => sum + position.quantity * position.priceUsd, 0);
    const totalInvested = totalInvestedUsd * getUsdKztRate();
    const totalMarketValueUsd = portfolioPositions.reduce((sum, position) => sum + position.quantity * position.marketPriceUsd, 0);
    const totalMarketValue = totalMarketValueUsd * getUsdKztRate();
    const totalChangeUsd = totalMarketValueUsd - totalInvestedUsd;
    const totalChange = totalChangeUsd * getUsdKztRate();
    const totalChangePercent = totalInvestedUsd > 0 ? (totalChangeUsd / totalInvestedUsd) * 100 : 0;
    const goalTotals = new Map();
    const assetMarketTotals = new Map();
    portfolioPositions.forEach((position) => {
      const amount = position.quantity * position.priceUsd * getUsdKztRate();
      goalTotals.set(position.goal, (goalTotals.get(position.goal) || 0) + amount);
      const marketAmount = position.quantity * position.marketPriceUsd * getUsdKztRate();
      assetMarketTotals.set(position.asset, (assetMarketTotals.get(position.asset) || 0) + marketAmount);
    });
    const goalsCount = goalTotals.size;

    const portfolioIsEmpty = portfolioPositions.length === 0;
    document.querySelector('#portfolio-invested').textContent = portfolioIsEmpty ? formatMoney(0) : hasFxRate ? formatMoney(totalInvested) : formatUsd(totalInvestedUsd);
    document.querySelector('#portfolio-invested-usd').textContent = hasFxRate && !portfolioIsEmpty ? formatUsd(totalInvestedUsd) : '';
    document.querySelector('#portfolio-market-value').textContent = portfolioIsEmpty ? formatMoney(0) : hasFxRate ? formatMoney(totalMarketValue) : formatUsd(totalMarketValueUsd);
    document.querySelector('#portfolio-market-value-usd').textContent = hasFxRate && !portfolioIsEmpty ? formatUsd(totalMarketValueUsd) : '';
    document.querySelector('.portfolio-hero-change').hidden = portfolioIsEmpty;
    document.querySelector('.allocation-panel').hidden = portfolioIsEmpty;
    const totalChangeElement = document.querySelector('#portfolio-total-change');
    totalChangeElement.textContent = hasFxRate ? `${totalChange >= 0 ? '+' : ''}${formatMoney(totalChange)}` : `${totalChangeUsd >= 0 ? '+' : ''}${formatUsd(totalChangeUsd)}`;
    totalChangeElement.classList.toggle('portfolio-hero-positive', totalChange >= 0);
    totalChangeElement.classList.toggle('portfolio-hero-negative', totalChange < 0);
    const totalChangeUsdElement = document.querySelector('#portfolio-total-change-usd');
    totalChangeUsdElement.textContent = `${totalChangePercent >= 0 ? '+' : ''}${totalChangePercent.toFixed(2)}%`;
    totalChangeUsdElement.classList.toggle('portfolio-hero-positive', totalChangeUsd >= 0);
    totalChangeUsdElement.classList.toggle('portfolio-hero-negative', totalChangeUsd < 0);
    document.querySelector('#portfolio-position-count').textContent = String(portfolioPositions.length);
    document.querySelector('#portfolio-overview-position-count').textContent = String(portfolioPositions.length);
    document.querySelector('#portfolio-goal-count').textContent = String(goalsCount);
    document.querySelector('#portfolio-overview-change').textContent = portfolioIsEmpty
      ? formatMoney(0)
      : hasFxRate ? `${totalChange >= 0 ? '+' : ''}${formatMoney(totalChange)}` : `${totalChangeUsd >= 0 ? '+' : ''}${formatUsd(totalChangeUsd)}`;
    document.querySelector('#portfolio-overview-change-usd').textContent = portfolioIsEmpty
      ? ''
      : `${totalChangePercent >= 0 ? '+' : ''}${totalChangePercent.toFixed(2)}%`;
    document.querySelector('#portfolio-overview-change').classList.toggle('portfolio-change-positive', totalChange >= 0);
    document.querySelector('#portfolio-overview-change').classList.toggle('portfolio-change-negative', totalChange < 0);
    document.querySelector('#portfolio-overview-change-usd').classList.toggle('portfolio-change-positive', totalChangeUsd >= 0);
    document.querySelector('#portfolio-overview-change-usd').classList.toggle('portfolio-change-negative', totalChangeUsd < 0);

    const assetColors = ['#8df0bd', '#67dca4', '#4cbf8a', '#a4b8ff', '#ffc96b', '#8ed9e8', '#ed9cbb', '#c6a4f0', '#a9bbb3'];
    const circumference = 2 * Math.PI * 44;
    const donutSegments = document.querySelector('#portfolio-donut-segments');
    const assetLegend = document.querySelector('#portfolio-asset-legend');
    donutSegments.replaceChildren();
    assetLegend.replaceChildren();
    const sortedAssetTotals = Array.from(assetMarketTotals.entries()).sort((first, second) => second[1] - first[1]);
    if (totalMarketValue > 0) {
      let offset = 0;
      sortedAssetTotals.forEach(([asset, amount], index) => {
        const portion = amount / totalMarketValue;
        const segmentLength = circumference * portion;
        const segment = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        segment.setAttribute('cx', '60');
        segment.setAttribute('cy', '60');
        segment.setAttribute('r', '44');
        segment.setAttribute('class', 'portfolio-donut-segment');
        segment.setAttribute('stroke', assetColors[index % assetColors.length]);
        segment.setAttribute('stroke-dasharray', `${segmentLength} ${circumference - segmentLength}`);
        segment.setAttribute('stroke-dashoffset', String(-offset));
        donutSegments.append(segment);
        offset += segmentLength;

        const item = document.createElement('div');
        item.className = 'portfolio-asset-legend-item';
        const marker = document.createElement('span');
        marker.className = 'portfolio-asset-legend-marker';
        marker.style.backgroundColor = assetColors[index % assetColors.length];
        const name = document.createElement('span');
        name.textContent = portfolioAssets[asset];
        const share = document.createElement('strong');
        share.textContent = `${(portion * 100).toFixed(1)}%`;
        item.append(marker, name, share);
        assetLegend.append(item);
      });
    } else {
      const empty = document.createElement('span');
      empty.className = 'portfolio-legend-empty';
      empty.textContent = 'Позиция қосқанда портфель құрамы осында көрінеді';
      assetLegend.append(empty);
    }

    document.querySelector('#portfolio-empty').hidden = portfolioPositions.length > 0;
    document.querySelector('#clear-portfolio').hidden = portfolioPositions.length === 0;
    portfolioList.replaceChildren(...portfolioPositions.map(position => createPositionElement(position, hasFxRate)));

    const allocation = document.querySelector('#goal-allocation');
    allocation.replaceChildren();
    if (!hasFxRate) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = 'Мақсат бөлінісін есептеу үшін USD/KZT нақты бағамы қажет.';
      allocation.append(emptyMessage);
    } else if (portfolioPositions.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = 'Позиция қосылғанда бөлініс осы жерде есептеледі.';
      allocation.append(emptyMessage);
    } else {
      Array.from(goalTotals.entries())
        .sort((first, second) => second[1] - first[1])
        .forEach(([goalKey, amount]) => {
          const row = document.createElement('div');
          row.className = 'allocation-row';
          const label = document.createElement('span');
          label.textContent = goalKey === 'other' && portfolioPositions.find((position) => position.goal === goalKey)?.customGoal
            ? portfolioPositions.find((position) => position.goal === goalKey).customGoal
            : portfolioGoals[goalKey];
          const track = document.createElement('div');
          track.className = 'allocation-track';
          const fill = document.createElement('div');
          fill.className = 'allocation-fill';
          const target = goalTargets[goalKey];
          const progressPercent = target ? Math.min((amount / target) * 100, 100) : (totalInvested > 0 ? (amount / totalInvested) * 100 : 0);
          fill.style.width = `${progressPercent}%`;
          track.append(fill);
          const value = document.createElement('span');
          value.className = 'allocation-amount';
          if (target) {
            const remaining = Math.max(0, target - amount);
            value.textContent = `${formatMoney(amount)} / ${formatMoney(target)} · ${progressPercent.toFixed(1)}% · қалды: ${formatMoney(remaining)}`;
          } else {
            value.textContent = `${formatMoney(amount)} · портфельдің ${totalInvested > 0 ? ((amount / totalInvested) * 100).toFixed(1) : '0.0'}%`;
          }
          row.append(label, track, value);
          allocation.append(row);
        });
    }

    renderGoals();

    renderDashboard();
    renderNews();
  }

  function renderTradingView(asset) {
    const container = document.querySelector('#tradingview-chart');
    if (!container) return;
    if (currentChartSymbol === asset.symbol && container.querySelector('iframe, .tradingview-widget-container__widget')) return;
    window.clearTimeout(tradingViewFallbackTimer);
    container.replaceChildren();
    currentChartSymbol = asset.symbol;

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    widget.style.height = '100%';
    widget.style.width = '100%';
    container.append(widget);

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.textContent = JSON.stringify({
      autosize: true,
      symbol: asset.symbol,
      interval: 'D',
      timezone: 'Asia/Almaty',
      theme: 'light',
      style: '1',
      locale: 'en',
      allow_symbol_change: false,
      calendar: false,
      support_host: 'https://www.tradingview.com'
    });
    const showFallback = () => {
      if (container.querySelector('iframe')) return;
      const fallback = document.createElement('div');
      fallback.className = 'tv-fallback';
      fallback.innerHTML = `<strong>TradingView графигі жүктелмеді</strong><span>Интернет байланысын немесе сыртқы виджетке рұқсатты тексеріңіз.</span><a href="https://www.tradingview.com/chart/?symbol=${encodeURIComponent(asset.symbol)}" target="_blank" rel="noopener noreferrer">TradingView-де ${asset.name} графигін ашу ↗</a>`;
      container.replaceChildren(fallback);
    };
    script.addEventListener('error', showFallback);
    container.append(script);
    tradingViewFallbackTimer = window.setTimeout(showFallback, 8000);
  }

  // GitHub Pages сияқты статикалық хостингте /api/market жоқ: сұрауды мүлдем жібермейміз.
  const marketApiAvailable = !/\.github\.io$/i.test(window.location.hostname) && window.location.protocol !== 'file:';

  async function loadHistoricalData(asset) {
    if (!marketApiAvailable) throw new Error('Нарық деректері тек жергілікті серверде қолжетімді (npm start).');
    if (historicalDataCache.has(asset.yahooSymbol)) return historicalDataCache.get(asset.yahooSymbol);
    const request = (async () => {
      const baseUrl = `/api/market?symbol=${encodeURIComponent(asset.yahooSymbol)}`;
      const [longResponse, dailyResponse] = await Promise.all([
        fetch(`${baseUrl}&range=10y&interval=1mo`, { cache: 'no-store' }),
        fetch(`${baseUrl}&range=2y&interval=1d`, { cache: 'no-store' })
      ]);
      if (longResponse.status === 404 || dailyResponse.status === 404) throw new Error('Нарық деректері тек жергілікті серверде қолжетімді (npm start).');
      if (!longResponse.ok || !dailyResponse.ok) throw new Error('Нарық деректерінің сервері жауап бермеді.');
      const [longPayload, dailyPayload] = await Promise.all([longResponse.json(), dailyResponse.json()]);
      const parseSeries = (payload) => {
        const result = payload.chart?.result?.[0];
        const timestamps = result?.timestamp || [];
        const closes = result?.indicators?.adjclose?.[0]?.adjclose || result?.indicators?.quote?.[0]?.close || [];
        const series = timestamps.map((timestamp, index) => ({ timestamp, close: Number(closes[index]) }))
          .filter((point) => Number.isFinite(point.close) && point.close > 0);
        if (series.length < 24) throw new Error('Ұзақ мерзімді тарихи қатар жеткіліксіз.');
        return series;
      };
      const longSeries = parseSeries(longPayload);
      const dailySeries = parseSeries(dailyPayload);
      const returns = (series) => series.slice(1).map((point, index) => (point.close / series[index].close) - 1);
      const longReturns = returns(longSeries);
      const dailyReturns = returns(dailySeries);
      const average = dailyReturns.reduce((sum, value) => sum + value, 0) / dailyReturns.length;
      const variance = dailyReturns.reduce((sum, value) => sum + ((value - average) ** 2), 0) / Math.max(1, dailyReturns.length - 1);
      const first = longSeries[0];
      const last = longSeries[longSeries.length - 1];
      const years = Math.max(1, (last.timestamp - first.timestamp) / (365.25 * 24 * 60 * 60));
      const annualReturn = (last.close / first.close) ** (1 / years) - 1;
      const volatility = Math.sqrt(variance * 252);
      const sortedLosses = dailyReturns.map((value) => -value).sort((a, b) => a - b);
      const var95 = Math.max(0, sortedLosses[Math.floor(sortedLosses.length * 0.95)]);
      let peak = longSeries[0].close;
      let maximumDrawdown = 0;
      longSeries.forEach(({ close }) => {
        peak = Math.max(peak, close);
        maximumDrawdown = Math.min(maximumDrawdown, close / peak - 1);
      });
      return {
        annualReturn,
        volatility,
        var95,
        maximumDrawdown,
        currentPrice: last.close,
        longSeries,
        dailyCount: dailySeries.length,
        startDate: new Date(first.timestamp * 1000),
        endDate: new Date(last.timestamp * 1000)
      };
    })();
    historicalDataCache.set(asset.yahooSymbol, request);
    try {
      return await request;
    } catch (error) {
      historicalDataCache.delete(asset.yahooSymbol);
      throw error;
    }
  }

  function formatDate(date) {
    const value = date instanceof Date ? date : new Date(date);
    const day = String(value.getDate()).padStart(2, '0');
    const month = String(value.getMonth() + 1).padStart(2, '0');
    return `${day}.${month}.${value.getFullYear()}`;
  }

  function setResearchLoading(message) {
    document.querySelector('#research-data-badge').textContent = message;
    document.querySelector('#research-mode-label').textContent = 'жүктелуде';
    document.querySelector('#research-disclaimer').textContent = message;
    document.querySelector('#historical-analysis').textContent = message;
  }

  function getFormValues() {
    const values = {
      monthly: readNumber('monthly-input'),
      goal: readNumber('goal-input'),
      years: readNumber('years-input'),
      capital: readNumber('capital-input')
    };
    if (!Object.values(values).every(Number.isFinite) || values.monthly < 0 || values.goal <= 0 || values.capital < 0 || values.years < 1 || values.years > 50 || !Number.isInteger(values.years)) {
      throw new Error('Енгізілген мәндерді тексеріңіз: мерзім 1–50 жыл аралығында, мақсат нөлден үлкен болуы керек.');
    }
    return values;
  }

  function drawSimulationChart(prices) {
    const width = 1200;
    const height = 260;
    const padding = 12;
    const minimum = Math.min(...prices);
    const maximum = Math.max(...prices);
    const span = maximum - minimum || 1;
    const points = prices.map((price, index) => {
      const x = padding + (index / (prices.length - 1)) * (width - padding * 2);
      const y = height - padding - ((price - minimum) / span) * (height - padding * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const firstPoint = points[0].split(',')[0];
    const lastPoint = points[points.length - 1].split(',')[0];
    document.querySelector('#chart-line').setAttribute('points', points.join(' '));
    document.querySelector('#chart-area').setAttribute('d', `M ${firstPoint} ${height - padding} L ${points.join(' L ')} L ${lastPoint} ${height - padding} Z`);
  }

  async function updateResearch() {
    const asset = assets[assetSelect.value];
    const requestId = ++researchRequestId;
    setResearchLoading(`${asset.name}: соңғы 10 жылдық нақты дерек жүктелуде...`);
    document.querySelector('#selected-asset-name').textContent = asset.name;
    document.querySelector('#research-data-badge').textContent = 'Нарық дерегі жүктелуде...';
    document.querySelector('#research-mode-label').textContent = 'тарихи дерек жүктелуде';
    document.querySelector('#chart-data-label').textContent = 'Дерек жүктелуде';
    document.querySelector('#period-days').textContent = '—';
    document.querySelector('#chart-range-label').textContent = '—';
    document.querySelector('#historical-analysis').textContent = '—';
    document.querySelector('#simulation-chart').hidden = true;
    document.querySelector('#chart-line').setAttribute('points', '');
    document.querySelector('#chart-area').setAttribute('d', '');
    document.querySelectorAll('#metric-return, #metric-volatility, #metric-deviation, #metric-var, #metric-drawdown, #metric-sharpe, #metric-risk-reward, #metric-risk')
      .forEach((element) => { element.textContent = '—'; });
    let historical;
    try {
      historical = await loadHistoricalData(asset);
    } catch (error) {
      if (requestId !== researchRequestId) return;
      document.querySelector('#selected-asset-name').textContent = asset.name;
      document.querySelector('#research-data-badge').textContent = 'Нарық дерегі қолжетімсіз';
      document.querySelector('#research-mode-label').textContent = 'тарихи дерек жоқ';
      document.querySelector('#research-disclaimer').textContent = `Нақты нарық дерегі алынбады: ${error.message} Байланысты тексеріп, кейін қайта жүктеңіз.`;
      document.querySelector('#historical-analysis').textContent = 'Нақты дерек болмағандықтан көрсеткіштер есептелмеді.';
      document.querySelector('#chart-data-label').textContent = 'Дерек жоқ';
      document.querySelector('#period-days').textContent = '—';
      document.querySelector('#chart-range-label').textContent = 'Нақты дерек жүктелмеді';
      document.querySelector('#simulation-chart').hidden = true;
      document.querySelector('#chart-line').setAttribute('points', '');
      document.querySelector('#chart-area').setAttribute('d', '');
      document.querySelectorAll('#metric-return, #metric-volatility, #metric-deviation, #metric-var, #metric-drawdown, #metric-sharpe, #metric-risk-reward, #metric-risk')
        .forEach((element) => { element.textContent = '—'; });
      document.querySelector('#goal-impact-text').textContent = 'Нақты нарық дерегі алынбағандықтан ықтимал сценарий есептелмеді.';
      return;
    }
    if (requestId !== researchRequestId) return;
    const result = {
      prices: historical.longSeries.map((point) => point.close / historical.longSeries[0].close * 100),
      var95: historical.var95,
      maximumDrawdown: historical.maximumDrawdown
    };
    const volatility = historical.volatility;
    const expectedReturn = historical.annualReturn;
    const sharpe = volatility > 0 ? (expectedReturn - 0.03) / volatility : 0;
    const returnVolatilityRatio = volatility > 0 ? expectedReturn / volatility : 0;

    document.querySelector('#selected-asset-name').textContent = asset.name;
    document.querySelector('#research-data-badge').textContent = 'Нақты тарихи дерек · Yahoo Finance';
    document.querySelector('#research-mode-label').textContent = 'нақты тарихи есеп';
    document.querySelector('#simulation-chart').hidden = false;
    document.querySelector('#chart-data-label').textContent = 'Нақты айлық жабылу бағалары';
    document.querySelector('#period-days').textContent = `${historical.dailyCount} күн`;
    document.querySelector('#chart-range-label').textContent = `${formatDate(historical.startDate)} – ${formatDate(historical.endDate)}`;
    document.querySelector('#metric-return').textContent = formatPercent(expectedReturn * 100);
    document.querySelector('#metric-volatility').textContent = formatPercent(volatility * 100);
    const capital = Number(document.querySelector('#capital-input').value);
    document.querySelector('#metric-deviation').textContent = Number.isFinite(capital) && capital > 0
      ? formatMoney(capital * volatility)
      : '—';
    document.querySelector('#metric-var').textContent = Number.isFinite(capital) && capital > 0
      ? formatMoney(capital * result.var95)
      : '—';
    document.querySelector('#metric-drawdown').textContent = formatPercent(result.maximumDrawdown * 100);
    document.querySelector('#metric-sharpe').textContent = sharpe.toFixed(2);
    document.querySelector('#metric-risk-reward').textContent = returnVolatilityRatio.toFixed(2);
    document.querySelector('#metric-risk').textContent = volatility >= 0.4 ? 'Жоғары' : volatility >= 0.2 ? 'Орташа' : 'Төмен';
    document.querySelector('#research-disclaimer').textContent = `${asset.factors} Есеп ${formatDate(historical.startDate)}–${formatDate(historical.endDate)} аралығындағы нақты жабылу бағаларына негізделген. Соңғы қолжетімді жабылу бағасы: ${formatUsd(historical.currentPrice)}. Өткен нәтиже болашақ кіріске кепілдік бермейді.`;
    document.querySelector('#historical-analysis').textContent = `Осы тарихи кезеңдегі CAGR ${formatPercent(expectedReturn * 100)}, жылдық құбылмалылық ${formatPercent(volatility * 100)}, ең терең төмендеу ${formatPercent(historical.maximumDrawdown * 100)}. Бұл өткен деректің есебі, болашақ нәтижесінің болжамы емес.`;
    drawSimulationChart(result.prices);
    if (!document.querySelector('[data-view="research"]').hidden) renderTradingView(asset);
    document.querySelector('#goal-impact-text').textContent = 'Сценарийді есептеу үшін өз кіріс және құбылмалылық мәндеріңізді енгізіңіз.';
  }

  function drawMonteCarloDistribution(results) {
    const chart = document.querySelector('#mc-distribution-chart');
    const binCount = 24;
    const minimum = results[0];
    const maximum = results[results.length - 1];
    const range = maximum - minimum;
    const bins = Array.from({ length: binCount }, () => 0);
    results.forEach((value) => {
      const index = range === 0 ? 0 : Math.min(binCount - 1, Math.floor(((value - minimum) / range) * binCount));
      bins[index] += 1;
    });
    const peak = Math.max(...bins);
    chart.replaceChildren();
    bins.forEach((count, index) => {
      const column = document.createElement('div');
      column.className = 'distribution-bin';
      column.setAttribute('aria-label', `${count} сценарий`);
      column.title = `${count.toLocaleString('kk-KZ')} сценарий`;
      const bar = document.createElement('span');
      bar.style.height = `${Math.max(2, (count / peak) * 100)}%`;
      if (index < Math.floor(binCount * 0.2)) bar.classList.add('distribution-bin-low');
      else if (index >= Math.ceil(binCount * 0.8)) bar.classList.add('distribution-bin-high');
      column.append(bar);
      chart.append(column);
    });
    document.querySelector('#mc-distribution-caption').textContent =
      `${formatMoney(minimum)} – ${formatMoney(maximum)} · ${results.length.toLocaleString('kk-KZ')} сценарий`;
  }

  function calculateGoalProbability() {
    const values = getFormValues();
    const months = values.years * 12;
    const expectedReturn = readNumber('mc-return') / 100;
    const volatility = readNumber('mc-volatility') / 100;
    const trials = Number(document.querySelector('#mc-trials').value);
    if (!Number.isFinite(expectedReturn) || expectedReturn < -0.99 || expectedReturn > 1
      || !Number.isFinite(volatility) || volatility < 0 || volatility > 2
      || ![1000, 5000, 10000].includes(trials)) {
      throw new Error('Кіріс болжамын −99% бен 100%, ал құбылмалылықты 0–200% аралығында енгізіңіз.');
    }
    const monthlyVolatility = volatility / Math.sqrt(12);
    const monthlyDrift = (expectedReturn - (volatility ** 2) / 2) / 12;
    const totalContributions = values.capital + values.monthly * months;
    const results = [];
    let successes = 0;
    let losses = 0;

    for (let trial = 0; trial < trials; trial += 1) {
      let balance = values.capital;
      for (let month = 0; month < months; month += 1) {
        balance = balance * Math.exp(monthlyDrift + monthlyVolatility * normalRandom()) + values.monthly;
      }
      if (!Number.isFinite(balance)) {
        throw new Error('Есеп нәтижесі тым үлкен болды. Кіріс болжамын немесе мерзімді азайтыңыз.');
      }
      results.push(balance);
      if (balance >= values.goal) successes += 1;
      if (balance < totalContributions) losses += 1;
    }

    results.sort((first, second) => first - second);
    const percentile = (value) => results[Math.round((results.length - 1) * value)];
    const average = results.reduce((sum, value) => sum + value / results.length, 0);
    const probability = (successes / trials) * 100;
    document.querySelector('#goal-impact-text').textContent =
      `${values.years} жылға ${trials.toLocaleString('kk-KZ')} сценарий есептелді. Мақсат: ${formatMoney(values.goal)}. Нәтиже ықтимал сценарийлерді көрсетеді, кепілдік емес.`;
    document.querySelector('#mc-p05').textContent = formatMoney(percentile(0.05));
    document.querySelector('.monte-carlo-card').classList.add('has-result');
    document.querySelector('#mc-p50').textContent = formatMoney(percentile(0.5));
    document.querySelector('#mc-mean').textContent = formatMoney(average);
    document.querySelector('#mc-p95').textContent = formatMoney(percentile(0.95));
    document.querySelector('#mc-goal-probability').textContent = formatPercent(probability);
    document.querySelector('#mc-loss-probability').textContent = formatPercent((losses / trials) * 100);
    drawMonteCarloDistribution(results);
  }

  function updateFisherCalculation() {
    const error = document.querySelector('#fisher-error');
    const outputs = ['#fisher-real', '#fisher-approx', '#fisher-nominal-value', '#fisher-real-value'];
    outputs.forEach((selector) => { document.querySelector(selector).textContent = '—'; });
    document.querySelector('#fisher-explanation').textContent = '';
    if (Array.from(fisherForm.querySelectorAll('input')).every((input) => input.value === '')) {
      error.hidden = true;
      return;
    }
    if (!fisherForm.checkValidity()) {
      error.textContent = 'Номиналдық кіріс, инфляция, бастапқы сома және мерзім мәндерін тексеріңіз.';
      error.hidden = false;
      return;
    }

    const nominal = readNumber('fisher-nominal') / 100;
    const inflation = readNumber('fisher-inflation') / 100;
    const capital = readNumber('fisher-capital');
    const years = readNumber('fisher-years');
    if (nominal <= -1 || inflation <= -1 || !Number.isInteger(years)) {
      error.textContent = 'Кіріс пен инфляция −100%-дан жоғары, ал мерзім бүтін жыл болуы керек.';
      error.hidden = false;
      return;
    }

    const realReturn = ((1 + nominal) / (1 + inflation)) - 1;
    const approximateReturn = nominal - inflation;
    const nominalValue = capital * ((1 + nominal) ** years);
    const realValue = capital * ((1 + realReturn) ** years);
    if (![realReturn, approximateReturn, nominalValue, realValue].every(Number.isFinite)) {
      error.textContent = 'Нәтиже тым үлкен болды. Пайызды немесе мерзімді азайтыңыз.';
      error.hidden = false;
      return;
    }

    document.querySelector('#fisher-real').textContent = formatPercent(realReturn * 100);
    document.querySelector('#fisher-approx').textContent = formatPercent(approximateReturn * 100);
    document.querySelector('#fisher-nominal-value').textContent = formatMoney(nominalValue);
    document.querySelector('#fisher-real-value').textContent = formatMoney(realValue);
    document.querySelector('#fisher-explanation').textContent = realReturn >= 0
      ? `Номиналдық кіріс пен инфляцияны есептегенде нақты жылдық кіріс ${formatPercent(realReturn * 100)}. ${years} жылдан кейінгі сатып алу қабілеті бүгінгі ақшамен шамамен ${formatMoney(realValue)} болады.`
      : `Инфляция номиналдық кірістен жоғары: нақты жылдық кіріс ${formatPercent(realReturn * 100)}. Номинал сома өскенімен, ${years} жылдан кейінгі сатып алу қабілеті бүгінгі ақшамен шамамен ${formatMoney(realValue)} болады.`;
    error.hidden = true;
  }

  function updateLearningMonteCarlo() {
    const error = document.querySelector('#learn-mc-error');
    const ids = ['learn-mc-capital', 'learn-mc-monthly', 'learn-mc-years', 'learn-mc-return', 'learn-mc-volatility'];
    const fields = ids.map((id) => document.querySelector(`#${id}`));
    ['learn-mc-p05', 'learn-mc-p50', 'learn-mc-mean', 'learn-mc-p95'].forEach((id) => {
      document.querySelector(`#${id}`).textContent = '—';
    });
    document.querySelector('#learn-mc-caption').textContent = 'Өз мәндеріңізді енгізіп, есепті іске қосыңыз';
    document.querySelector('#learn-mc-chart').replaceChildren();
    if (fields.every((field) => field.value === '')) {
      error.hidden = true;
      return;
    }
    if (fields.some((field) => field.value === '' || !field.checkValidity())) {
      error.textContent = 'Өрістердегі мәндер рұқсат етілген аралықта болуы керек.';
      error.hidden = false;
      return;
    }

    const capital = readNumber('learn-mc-capital');
    const monthly = readNumber('learn-mc-monthly');
    const years = readNumber('learn-mc-years');
    const annualReturn = readNumber('learn-mc-return') / 100;
    const volatility = readNumber('learn-mc-volatility') / 100;
    const trials = Number(document.querySelector('#learn-mc-trials').value);
    if (!Number.isInteger(years) || ![500, 1000, 3000].includes(trials)) {
      error.textContent = 'Мерзім бүтін жыл, ал сынақ саны ұсынылған нұсқалардың бірі болуы керек.';
      error.hidden = false;
      return;
    }

    const months = years * 12;
    const monthlyVolatility = volatility / Math.sqrt(12);
    const monthlyDrift = (annualReturn - volatility ** 2 / 2) / 12;
    const results = [];
    for (let trial = 0; trial < trials; trial += 1) {
      let balance = capital;
      for (let month = 0; month < months; month += 1) {
        balance = balance * Math.exp(monthlyDrift + monthlyVolatility * normalRandom()) + monthly;
      }
      if (!Number.isFinite(balance)) {
        error.textContent = 'Нәтиже тым үлкен. Кірісті немесе мерзімді азайтып көріңіз.';
        error.hidden = false;
        return;
      }
      results.push(balance);
    }

    results.sort((first, second) => first - second);
    const percentile = (value) => results[Math.round((results.length - 1) * value)];
    const average = results.reduce((sum, value) => sum + value / results.length, 0);
    document.querySelector('#learn-mc-p05').textContent = formatMoney(percentile(0.05));
    document.querySelector('#learn-mc-p50').textContent = formatMoney(percentile(0.5));
    document.querySelector('#learn-mc-mean').textContent = formatMoney(average);
    document.querySelector('#learn-mc-p95').textContent = formatMoney(percentile(0.95));
    document.querySelector('#learn-mc-caption').textContent =
      `${trials.toLocaleString('kk-KZ')} сценарий · ${formatMoney(results[0])} – ${formatMoney(results[results.length - 1])}`;

    const chart = document.querySelector('#learn-mc-chart');
    const bins = Array.from({ length: 28 }, () => 0);
    const range = results[results.length - 1] - results[0];
    results.forEach((value) => {
      const index = range === 0 ? 0 : Math.min(bins.length - 1, Math.floor(((value - results[0]) / range) * bins.length));
      bins[index] += 1;
    });
    const peak = Math.max(...bins);
    chart.replaceChildren();
    bins.forEach((count, index) => {
      const bar = document.createElement('span');
      bar.className = 'learning-histogram-bar';
      bar.style.height = `${Math.max(2, (count / peak) * 100)}%`;
      bar.title = `${count.toLocaleString('kk-KZ')} сценарий`;
      bar.setAttribute('aria-label', `${count} сценарий`);
      if (index < 5) bar.classList.add('learning-histogram-low');
      if (index >= 23) bar.classList.add('learning-histogram-high');
      chart.append(bar);
    });
    error.hidden = true;
  }

  function updateLearningRisk() {
    const error = document.querySelector('#learn-risk-error');
    const ids = ['learn-risk-capital', 'learn-risk-return', 'learn-risk-volatility', 'learn-risk-free'];
    const fields = ids.map((id) => document.querySelector(`#${id}`));
    ['learn-risk-value', 'learn-risk-deviation', 'learn-risk-var', 'learn-risk-sharpe'].forEach((id) => {
      document.querySelector(`#${id}`).textContent = '—';
    });
    document.querySelector('#learn-risk-marker').setAttribute('hidden', '');
    document.querySelector('#learn-risk-marker-label').setAttribute('hidden', '');
    if (fields.every((field) => field.value === '')) {
      error.hidden = true;
      return;
    }
    if (ids.some((id) => {
      const field = document.querySelector(`#${id}`);
      return field.value === '' || !field.checkValidity();
    })) {
      error.textContent = 'Өрістердегі мәндер рұқсат етілген аралықта болуы керек.';
      error.hidden = false;
      return;
    }

    const capital = readNumber('learn-risk-capital');
    const annualReturn = readNumber('learn-risk-return') / 100;
    const volatility = readNumber('learn-risk-volatility') / 100;
    const riskFree = readNumber('learn-risk-free') / 100;
    const yearEndValue = capital * (1 + annualReturn);
    const deviation = capital * volatility;
    const dailyVar = capital * 1.645 * volatility / Math.sqrt(252);
    const sharpe = volatility > 0 ? (annualReturn - riskFree) / volatility : null;
    if (![yearEndValue, deviation, dailyVar].every(Number.isFinite)) {
      error.textContent = 'Нәтиже тым үлкен. Инвестиция сомасын немесе пайыздарды азайтып көріңіз.';
      error.hidden = false;
      return;
    }

    document.querySelector('#learn-risk-value').textContent = formatMoney(yearEndValue);
    document.querySelector('#learn-risk-deviation').textContent = formatMoney(deviation);
    document.querySelector('#learn-risk-var').textContent = formatMoney(dailyVar);
    document.querySelector('#learn-risk-sharpe').textContent = sharpe === null ? 'Есептелмейді · құбылмалылық 0%' : sharpe.toFixed(2);

    const marker = document.querySelector('#learn-risk-marker');
    const markerLabel = document.querySelector('#learn-risk-marker-label');
    const x = 72 + (Math.min(2, Math.max(0, volatility)) / 2) * 528;
    const y = 270 - ((Math.min(1, Math.max(-0.99, annualReturn)) + 0.99) / 1.99) * 236;
    marker.setAttribute('cx', x.toFixed(1));
    marker.setAttribute('cy', y.toFixed(1));
    marker.removeAttribute('hidden');
    markerLabel.setAttribute('x', Math.min(490, x + 15).toFixed(1));
    markerLabel.setAttribute('y', Math.max(48, y - 13).toFixed(1));
    markerLabel.removeAttribute('hidden');
    error.hidden = true;
  }

  function updateLearningFisher() {
    const error = document.querySelector('#learn-fisher-error');
    const ids = ['learn-fisher-capital', 'learn-fisher-nominal', 'learn-fisher-inflation', 'learn-fisher-years'];
    const fields = ids.map((id) => document.querySelector(`#${id}`));
    ['learn-fisher-real', 'learn-fisher-approx', 'learn-fisher-nominal-value', 'learn-fisher-real-value'].forEach((id) => {
      document.querySelector(`#${id}`).textContent = '—';
    });
    document.querySelector('#learn-fisher-chart').replaceChildren();
    if (fields.every((field) => field.value === '')) {
      error.hidden = true;
      return;
    }
    if (ids.some((id) => {
      const field = document.querySelector(`#${id}`);
      return field.value === '' || !field.checkValidity();
    })) {
      error.textContent = 'Өрістердегі мәндер рұқсат етілген аралықта болуы керек.';
      error.hidden = false;
      return;
    }

    const capital = readNumber('learn-fisher-capital');
    const nominal = readNumber('learn-fisher-nominal') / 100;
    const inflation = readNumber('learn-fisher-inflation') / 100;
    const years = readNumber('learn-fisher-years');
    if (nominal <= -1 || inflation <= -1 || !Number.isInteger(years)) {
      error.textContent = 'Кіріс пен инфляция −100%-дан жоғары, ал мерзім бүтін жыл болуы керек.';
      error.hidden = false;
      return;
    }

    const realReturn = ((1 + nominal) / (1 + inflation)) - 1;
    const approximateReturn = nominal - inflation;
    const nominalValue = capital * (1 + nominal) ** years;
    const realValue = capital * (1 + realReturn) ** years;
    if (![realReturn, approximateReturn, nominalValue, realValue].every(Number.isFinite)) {
      error.textContent = 'Нәтиже тым үлкен болды. Пайызды немесе мерзімді азайтыңыз.';
      error.hidden = false;
      return;
    }

    document.querySelector('#learn-fisher-real').textContent = formatPercent(realReturn * 100);
    document.querySelector('#learn-fisher-approx').textContent = formatPercent(approximateReturn * 100);
    document.querySelector('#learn-fisher-nominal-value').textContent = formatMoney(nominalValue);
    document.querySelector('#learn-fisher-real-value').textContent = formatMoney(realValue);
    const chart = document.querySelector('#learn-fisher-chart');
    chart.replaceChildren();
    const values = Array.from({ length: years + 1 }, (_, year) => ({
      year,
      nominal: capital * (1 + nominal) ** year,
      real: capital * (1 + realReturn) ** year
    }));
    const maximum = Math.max(...values.map((value) => value.nominal), 1);
    values.forEach((value) => {
      const group = document.createElement('div');
      group.className = 'fisher-year-column';
      group.setAttribute('aria-label', `${value.year}-жыл: номинал ${formatMoney(value.nominal)}, сатып алу қабілеті ${formatMoney(value.real)}`);
      group.title = `${value.year}-жыл · номинал: ${formatMoney(value.nominal)} · нақты құн: ${formatMoney(value.real)}`;
      const bars = document.createElement('div');
      bars.className = 'fisher-year-bars';
      [value.nominal, value.real].forEach((amount, index) => {
        const bar = document.createElement('span');
        bar.className = index === 0 ? 'fisher-nominal-bar' : 'fisher-real-bar';
        bar.style.height = `${Math.max(2, (amount / maximum) * 100)}%`;
        bars.append(bar);
      });
      const label = document.createElement('small');
      label.textContent = value.year === 0 || value.year === years || value.year % Math.max(1, Math.ceil(years / 5)) === 0
        ? `${value.year} ж.`
        : '';
      group.append(bars, label);
      chart.append(group);
    });
    error.hidden = true;
  }

  function loadInvestmentProgress() {
    try {
      completedInvestmentLessons = [];
      const stored = window.localStorage.getItem(getUserStorageKey(investmentProgressKey));
      if (!stored) return;
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed) || parsed.some((id) => !investmentLessons.some((lesson) => lesson.id === id))) {
        throw new Error('Сақталған оқу барысының пішімі жарамсыз.');
      }
      const storedLessons = new Set(parsed);
      completedInvestmentLessons = [];
      for (const lesson of investmentLessons) {
        if (!storedLessons.has(lesson.id)) break;
        completedInvestmentLessons.push(lesson.id);
      }
    } catch (error) {
      investmentProgressStatus.textContent = `Оқу барысын оқу мүмкін болмады: ${error.message}`;
      investmentProgressStatus.hidden = false;
    }
  }

  function loadInvestmentNotebook() {
    const status = document.querySelector('#investment-notebook-status');
    try {
      const stored = window.localStorage.getItem(getUserStorageKey(investmentNotebookKey));
      if (!stored) return;
      const notes = JSON.parse(stored);
      if (!notes || typeof notes.goal !== 'string' || typeof notes.reflection !== 'string') {
        throw new Error('Жазба пішімі жарамсыз.');
      }
      document.querySelector('#investment-notebook-goal').value = notes.goal;
      document.querySelector('#investment-notebook-reflection').value = notes.reflection;
      status.textContent = 'Сақталған жазбалар жүктелді. Өзгерістерді сақтауды ұмытпаңыз.';
      status.classList.remove('is-error');
    } catch (error) {
      status.textContent = `Дәптерді оқу мүмкін болмады: ${error.message}`;
      status.classList.add('is-error');
    }
  }

  function initializeInvestmentNotebook() {
    const goal = document.querySelector('#investment-notebook-goal');
    const reflection = document.querySelector('#investment-notebook-reflection');
    const status = document.querySelector('#investment-notebook-status');
    document.querySelector('#investment-notebook-save').addEventListener('click', () => {
      try {
        window.localStorage.setItem(getUserStorageKey(investmentNotebookKey), JSON.stringify({
          goal: goal.value,
          reflection: reflection.value,
          updatedAt: new Date().toISOString()
        }));
        status.textContent = 'Жазбаларыңыз осы құрылғыда сақталды.';
        status.classList.remove('is-error');
      } catch (error) {
        status.textContent = `Жазбаларды сақтау мүмкін болмады: ${error.message}`;
        status.classList.add('is-error');
      }
    });
    [goal, reflection].forEach((field) => {
      field.addEventListener('input', () => {
        status.textContent = 'Сақталмаған өзгеріс бар.';
        status.classList.remove('is-error');
      });
    });
  }

  function createLessonSvgElement(name, attributes = {}) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.entries(attributes).forEach(([attribute, value]) => element.setAttribute(attribute, String(value)));
    return element;
  }

  function buildInvestmentLessonVisual(visual) {
    const figure = document.createElement('figure');
    figure.className = `investment-lesson-visual visual-${visual.type}`;
    const heading = document.createElement('h4');
    heading.textContent = visual.title;
    const svg = createLessonSvgElement('svg', {
      viewBox: '0 0 720 270',
      role: 'img',
      'aria-label': visual.title,
      focusable: 'false'
    });
    const text = (x, y, value, className = '') => {
      const label = createLessonSvgElement('text', { x, y, class: className });
      label.textContent = value;
      svg.append(label);
      return label;
    };
    const rect = (x, y, width, height, className = '') => {
      const shape = createLessonSvgElement('rect', { x, y, width, height, rx: 12, class: className });
      svg.append(shape);
      return shape;
    };
    const line = (x1, y1, x2, y2, className = '') => {
      const shape = createLessonSvgElement('line', { x1, y1, x2, y2, class: className });
      svg.append(shape);
      return shape;
    };

    if (visual.type === 'purchasing-power') {
      [54, 104, 154, 204].forEach((y) => line(45, y, 680, y, 'lesson-svg-grid'));
      const bars = [
        { x: 135, height: 126, label: 'Бүгін', value: '100 000 ₸', color: 'lesson-svg-bar-primary' },
        { x: 390, height: 70, label: '10 жылдан соң', value: '≈55 800 ₸', color: 'lesson-svg-bar-secondary' }
      ];
      bars.forEach((bar) => {
        rect(bar.x, 204 - bar.height, 120, bar.height, bar.color);
        text(bar.x + 60, 230, bar.label, 'lesson-svg-label');
        text(bar.x + 60, 204 - bar.height - 13, bar.value, 'lesson-svg-value');
      });
      text(360, 38, '6% жылдық инфляциямен есептелген сатып алу қабілеті', 'lesson-svg-note');
    } else if (visual.type === 'asset-map') {
      const items = [
        ['Акция', 'Компаниядағы үлес', 'Баға мен компания тәуекелі'],
        ['Облигация', 'Қарыз міндеттемесі', 'Эмитент пен мөлшерлеме'],
        ['ETF', 'Қор үлесі', 'Құрам мен комиссия'],
        ['Алтын', 'Тауар активі', 'Баға және сақтау'],
        ['Жылжымайтын мүлік', 'Нақты актив', 'Өтімділік пен шығын'],
        ['Криптоактив', 'Цифрлық актив', 'Жоғары құбылмалылық']
      ];
      items.forEach(([name, type, risk], index) => {
        const column = index % 3;
        const row = Math.floor(index / 3);
        const x = 18 + column * 235;
        const y = 17 + row * 124;
        rect(x, y, 220, 108, index === 5 ? 'lesson-svg-card lesson-svg-card-caution' : 'lesson-svg-card');
        text(x + 15, y + 27, name, 'lesson-svg-card-title');
        text(x + 15, y + 51, type, 'lesson-svg-card-copy');
        text(x + 15, y + 78, `Ескеріңіз: ${risk}`, 'lesson-svg-card-note');
      });
    } else if (visual.type === 'market-flow') {
      const nodes = [
        { x: 16, title: 'Инвестор', copy: 'Шешім қабылдайды', detail: 'Құрал мен көлем' },
        { x: 196, title: 'Брокер', copy: 'Өтінімді қабылдайды', detail: 'Тарифті тексеріңіз' },
        { x: 376, title: 'Биржа', copy: 'Өтінімдерді сәйкестендіреді', detail: 'Сұраныс / ұсыныс' },
        { x: 556, title: 'Мәміле', copy: 'Шарт орындалса', detail: 'Нәтиже кепіл емес' }
      ];
      nodes.forEach((node, index) => {
        rect(node.x, 60, 148, 112, index === 3 ? 'lesson-svg-card lesson-svg-card-success' : 'lesson-svg-card');
        text(node.x + 74, 92, node.title, 'lesson-svg-card-title');
        text(node.x + 74, 119, node.copy, 'lesson-svg-card-copy');
        text(node.x + 74, 146, node.detail, 'lesson-svg-card-note');
        if (index < nodes.length - 1) {
          line(node.x + 151, 116, node.x + 174, 116, 'lesson-svg-connector');
          text(node.x + 163, 105, '›', 'lesson-svg-arrow');
        }
      });
      text(360, 218, 'Өтінімнің орындалуы бағаға, көлемге және нарық өтімділігіне тәуелді', 'lesson-svg-note');
    } else if (visual.type === 'dca-chart') {
      [52, 100, 148, 196].forEach((y) => line(58, y, 670, y, 'lesson-svg-grid'));
      const prices = [155, 85, 125, 64];
      const points = prices.map((y, index) => `${125 + index * 150},${y}`).join(' ');
      svg.append(createLessonSvgElement('polyline', { points, class: 'lesson-svg-line' }));
      prices.forEach((y, index) => {
        const x = 125 + index * 150;
        svg.append(createLessonSvgElement('circle', { cx: x, cy: y, r: 7, class: 'lesson-svg-point' }));
        text(x, 222, `${index + 1}-ай`, 'lesson-svg-label');
        text(x, y - 16, ['10 000 ₸', '8 000 ₸', '12 000 ₸', '9 000 ₸'][index], 'lesson-svg-value');
        const sharesHeight = [39, 49, 33, 44][index];
        rect(x - 18, 190 - sharesHeight, 36, sharesHeight, 'lesson-svg-bar-primary');
        text(x, 193, ['2 үлес', '2,5 үлес', '1,67 үлес', '2,22 үлес'][index], 'lesson-svg-card-note');
      });
      text(360, 26, 'Ай сайынғы бірдей салым: 20 000 ₸ · үлес саны бағаға қарай өзгереді', 'lesson-svg-note');
    } else if (visual.type === 'risk-distribution') {
      [57, 103, 149, 195].forEach((y) => line(58, y, 665, y, 'lesson-svg-grid'));
      svg.append(createLessonSvgElement('path', {
        d: 'M75 195 C170 194 195 176 245 128 C285 89 310 48 360 44 C410 48 435 89 475 128 C525 176 550 194 645 195',
        class: 'lesson-svg-bell'
      }));
      const markers = [
        { x: 195, value: '5%', label: 'Төменгі сценарий' },
        { x: 360, value: '50%', label: 'Орталық мән' },
        { x: 525, value: '95%', label: 'Жоғарғы сценарий' }
      ];
      markers.forEach((marker) => {
        line(marker.x, 78, marker.x, 196, 'lesson-svg-marker');
        text(marker.x, 68, marker.value, 'lesson-svg-value');
        text(marker.x, 222, marker.label, 'lesson-svg-label');
      });
      text(360, 252, 'Ықтимал нәтиже үлестірімі · болашақтың кепілі емес', 'lesson-svg-note');
    } else if (visual.type === 'decision-checklist') {
      const cards = [
        { x: 16, title: 'Нарық сигналы', copy: 'Баға қатты өзгерді' },
        { x: 196, title: 'Үзіліс жаса', copy: 'Бірден шешім қабылдама' },
        { x: 376, title: 'Тексер', copy: 'Мақсат · дерек · тәуекел' },
        { x: 556, title: 'Жоспар', copy: 'Ережеге сай әрекет ет' }
      ];
      cards.forEach((card, index) => {
        rect(card.x, 72, 148, 94, index === 1 ? 'lesson-svg-card lesson-svg-card-caution' : 'lesson-svg-card');
        text(card.x + 74, 108, card.title, 'lesson-svg-card-title');
        text(card.x + 74, 136, card.copy, 'lesson-svg-card-copy');
        if (index < cards.length - 1) {
          line(card.x + 151, 119, card.x + 174, 119, 'lesson-svg-connector');
          text(card.x + 163, 108, '›', 'lesson-svg-arrow');
        }
      });
      text(360, 216, 'Шешімге дейінгі қысқа кідіріс эмоция әсерін азайтуға көмектеседі', 'lesson-svg-note');
    } else if (visual.type === 'learning-roadmap') {
      const steps = [
        ['01', 'Мақсат', 'Не үшін және қашан?'],
        ['02', 'Қаржы негізі', 'Шығын және резерв'],
        ['03', 'Білім', 'Құрал мен тәуекел'],
        ['04', 'Жоспар', 'Қайта қарап отыру']
      ];
      steps.forEach(([number, title, copy], index) => {
        const x = 16 + index * 180;
        rect(x, 67, 148, 122, index === 3 ? 'lesson-svg-card lesson-svg-card-success' : 'lesson-svg-card');
        text(x + 18, 94, number, 'lesson-svg-step-number');
        text(x + 74, 126, title, 'lesson-svg-card-title');
        text(x + 74, 157, copy, 'lesson-svg-card-copy');
        if (index < steps.length - 1) {
          line(x + 151, 128, x + 174, 128, 'lesson-svg-connector');
          text(x + 163, 117, '›', 'lesson-svg-arrow');
        }
      });
      text(360, 229, 'Оқу реті: мақсат → мүмкіндік → түсінікті құрал → жоспарды бақылау', 'lesson-svg-note');
    }

    const caption = document.createElement('figcaption');
    caption.textContent = visual.caption;
    figure.append(heading, svg, caption);
    return figure;
  }

  // ===================== Академия: видео → теория → квиз =====================
  const academyStateKey = 'finpath-academy-progress-v2';
  const ACADEMY_VIDEO_REQUIRED = 0.85;
  const ACADEMY_PASS_SCORE = 4;
  const ACADEMY_XP = { video: 40, theory: 20, perCorrect: 10, perfect: 30 };
  const ACADEMY_LESSON_MAX_XP = ACADEMY_XP.video + ACADEMY_XP.theory + ACADEMY_XP.perCorrect * 5 + ACADEMY_XP.perfect;
  const academyLevels = [
    { xp: 0, icon: 'sprout', name: ['Жаңадан бастаушы', 'Новичок', 'Beginner'] },
    { xp: 150, icon: 'coins', name: ['Жинақшы', 'Накопитель', 'Saver'] },
    { xp: 350, icon: 'barChart', name: ['Талдаушы', 'Аналитик', 'Analyst'] },
    { xp: 600, icon: 'compass', name: ['Стратег', 'Стратег', 'Strategist'] },
    { xp: 850, icon: 'trophy', name: ['Инвестор', 'Инвестор', 'Investor'] }
  ];
  let academyState = { lessons: {} };
  const academyCurrent = { lessonId: null, step: 'video', quiz: null, videoTime: 0 };
  const acIcon = (name, size = 18) => window.FinPathIcons.icon(name, { size });
  const tl = (kk, ru, en) => ({ kk, ru, en })[uiPreferences.language] || kk;
  const tq = (triple) => triple[{ kk: 0, ru: 1, en: 2 }[uiPreferences.language] ?? 0];

  function acEl(tag, attrs = {}, ...children) {
    const element = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key === 'class') element.className = value;
      else if (key === 'style') element.setAttribute('style', value);
      else if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
      else element.setAttribute(key, value === true ? '' : value);
    });
    children.flat().forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      element.append(child instanceof Node ? child : document.createTextNode(String(child)));
    });
    return element;
  }

  function academyLesson(id) {
    if (!academyState.lessons[id]) academyState.lessons[id] = { watched: 0, theory: false, best: 0, passed: false };
    return academyState.lessons[id];
  }

  function academyLessonXp(id) {
    const progress = academyLesson(id);
    return (progress.watched >= ACADEMY_VIDEO_REQUIRED ? ACADEMY_XP.video : 0)
      + (progress.theory ? ACADEMY_XP.theory : 0)
      + progress.best * ACADEMY_XP.perCorrect
      + (progress.best === 5 ? ACADEMY_XP.perfect : 0);
  }

  const academyTotalXp = () => investmentLessons.reduce((sum, lesson) => sum + academyLessonXp(lesson.id), 0);
  const academyStars = (best) => (best >= 5 ? 3 : best >= ACADEMY_PASS_SCORE ? 2 : best >= 3 ? 1 : 0);
  const academyUnlocked = (index) => index === 0 || academyLesson(investmentLessons[index - 1].id).passed;

  function syncCompletedInvestmentLessons() {
    completedInvestmentLessons = [];
    for (const lesson of investmentLessons) {
      if (!academyLesson(lesson.id).passed) break;
      completedInvestmentLessons.push(lesson.id);
    }
  }

  function loadAcademyState() {
    academyState = { lessons: {} };
    try {
      const stored = window.localStorage.getItem(getUserStorageKey(academyStateKey));
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed || typeof parsed.lessons !== 'object') throw new Error('Оқу барысының пішімі жарамсыз.');
        investmentLessons.forEach((lesson) => {
          const saved = parsed.lessons[lesson.id];
          if (!saved) return;
          academyState.lessons[lesson.id] = {
            watched: Math.max(0, Math.min(1, Number(saved.watched) || 0)),
            theory: saved.theory === true,
            best: Math.max(0, Math.min(5, Math.round(Number(saved.best) || 0))),
            passed: saved.passed === true
          };
        });
      }
    } catch (error) {
      investmentProgressStatus.textContent = `Оқу барысын оқу мүмкін болмады: ${error.message}`;
      investmentProgressStatus.hidden = false;
    }
    // Бұрынғы нұсқада аяқталған сабақтар ашық күйде қалады.
    completedInvestmentLessons.forEach((id) => {
      const progress = academyLesson(id);
      progress.passed = true;
      progress.theory = true;
      progress.watched = Math.max(progress.watched, 1);
    });
    syncCompletedInvestmentLessons();
  }

  function saveAcademyState() {
    syncCompletedInvestmentLessons();
    window.setTimeout(scheduleCloudPush, 0);
    try {
      window.localStorage.setItem(getUserStorageKey(academyStateKey), JSON.stringify(academyState));
      window.localStorage.setItem(getUserStorageKey(investmentProgressKey), JSON.stringify(completedInvestmentLessons));
      investmentProgressStatus.hidden = true;
    } catch (error) {
      investmentProgressStatus.textContent = `Прогресті сақтау мүмкін болмады: ${error.message}`;
      investmentProgressStatus.hidden = false;
    }
  }

  function showAcademyToast(text) {
    const toast = acEl('div', { class: 'ac-toast', role: 'status' }, text);
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 2600);
  }

  function renderDashboardLearning() {
    applyRoleLayout();
    const next = document.querySelector('#dash-next');
    if (!next || !localProfile) return;
    const xp = academyTotalXp();
    const done = investmentLessons.filter((lesson) => academyLesson(lesson.id).passed).length;
    document.querySelector('#dash-xp').textContent = `${xp} XP`;
    document.querySelector('#dash-modules').textContent = `${done} / ${investmentLessons.length} ${tl('модуль аяқталды', 'модулей пройдено', 'modules done')}`;
    let best = null;
    try {
      best = JSON.parse(window.localStorage.getItem('finpath-budget-game-best') || 'null');
    } catch {
      best = null;
    }
    document.querySelector('#dash-game-best').textContent = best && Number.isFinite(best.score) ? `${best.score} / 100` : '—';

    const lesson = investmentLessons.find((item) => !academyLesson(item.id).passed);
    const steps = { video: tl('видеодан', 'с видео', 'with the video'), theory: tl('теориядан', 'с теории', 'with the theory'), quiz: tl('квизден', 'с квиза', 'with the quiz') };
    if (!lesson) {
      next.replaceChildren(
        acEl('span', { class: 'dash-next-label' }, tl('Курс аяқталды', 'Курс пройден', 'Course complete')),
        acEl('strong', {}, tl('Жалпы инвестиция курсын толық өттіңіз', 'Вы прошли весь курс по инвестициям', 'You finished the whole investing course')),
        acEl('button', { type: 'button', class: 'dash-next-button', onclick: () => window.FinPathCertificate.download(localProfile.name, 'Инвестиция негіздері') }, tl('PDF сертификатты жүктеу', 'Скачать PDF-сертификат', 'Download PDF certificate')));
    } else {
      const index = investmentLessons.indexOf(lesson);
      const share = academyLessonXp(lesson.id) / ACADEMY_LESSON_MAX_XP;
      next.replaceChildren(
        acEl('span', { class: 'dash-next-label' }, `${tl('Келесі сабақ', 'Следующий урок', 'Next lesson')}: ${index + 1} / ${investmentLessons.length}`),
        acEl('strong', {}, lesson.title),
        acEl('div', { class: 'dash-next-track', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(share * 100)), 'aria-label': lesson.title }, acEl('i', { style: `width:${Math.round(share * 100)}%` })),
        acEl('button', { type: 'button', class: 'dash-next-button', 'data-continue-lesson': lesson.id }, `${tl('Жалғастыру', 'Продолжить', 'Continue')} ${steps[academyDefaultStep(lesson.id)]}`));
    }
  }

  document.addEventListener('click', (event) => {
    const gameButton = event.target.closest('[data-open-game]');
    if (gameButton) {
      activateTopLevelPage('academy');
      document.querySelector('#academy-open-budget-game').click();
      return;
    }
    const lessonButton = event.target.closest('[data-continue-lesson]');
    if (lessonButton) {
      activateTopLevelPage('academy');
      document.querySelector('#academy-open-general-investment').click();
    }
  });

  function renderInvestmentProgress() {
    renderDashboardLearning();
    const container = document.querySelector('#ac-stats');
    if (!container) return;
    const xp = academyTotalXp();
    const levelIndex = academyLevels.reduce((found, level, index) => (xp >= level.xp ? index : found), 0);
    const level = academyLevels[levelIndex];
    const nextLevel = academyLevels[levelIndex + 1];
    const levelShare = nextLevel ? (xp - level.xp) / (nextLevel.xp - level.xp) : 1;
    const done = investmentLessons.filter((lesson) => academyLesson(lesson.id).passed).length;
    const stars = investmentLessons.reduce((sum, lesson) => sum + academyStars(academyLesson(lesson.id).best), 0);
    container.replaceChildren(
      acEl('div', { class: 'ac-level' },
        acEl('span', { class: 'ac-level-icon', 'aria-hidden': 'true' }, acIcon(level.icon, 26)),
        acEl('div', {},
          acEl('small', {}, tl('ДЕҢГЕЙ', 'УРОВЕНЬ', 'LEVEL') + ` ${levelIndex + 1}`),
          acEl('strong', {}, tq(level.name)))),
      acEl('div', { class: 'ac-xp' },
        acEl('div', { class: 'ac-xp-top' },
          acEl('strong', {}, `${xp} XP`),
          acEl('small', {}, nextLevel ? `${tl('Келесі деңгей', 'Следующий уровень', 'Next level')}: ${nextLevel.xp} XP` : tl('Ең жоғары деңгей', 'Максимальный уровень', 'Top level'))),
        acEl('div', { class: 'ac-xp-track', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(levelShare * 100)), 'aria-label': 'XP' },
          acEl('i', { style: `width:${Math.round(levelShare * 100)}%` }))),
      acEl('div', { class: 'ac-mini-stats' },
        acEl('div', {}, acEl('strong', {}, `${done}/${investmentLessons.length}`), acEl('small', {}, tl('модуль', 'модулей', 'modules'))),
        acEl('div', {}, acEl('strong', {}, `${stars}/${investmentLessons.length * 3}`), acEl('small', {}, tl('жұлдыз', 'звёзд', 'stars'))),
        acEl('div', {}, acEl('strong', {}, String(investmentLessons.length * ACADEMY_LESSON_MAX_XP)), acEl('small', {}, tl('XP барлығы', 'XP всего', 'XP total')))));
  }

  function renderInvestmentPathways() {
    investmentPathways.replaceChildren(...investmentLessons.map((lesson, index) => {
      const progress = academyLesson(lesson.id);
      const locked = !academyUnlocked(index);
      const active = academyCurrent.lessonId === lesson.id;
      const steps = [
        { icon: 'play', done: progress.watched >= ACADEMY_VIDEO_REQUIRED },
        { icon: 'bookOpen', done: progress.theory },
        { icon: 'quiz', done: progress.passed }
      ];
      const stars = academyStars(progress.best);
      const button = acEl('button', {
        type: 'button',
        class: `investment-pathway-card ac-node${locked ? ' is-locked' : ''}${progress.passed ? ' is-done' : ''}${active ? ' is-active' : ''}`,
        'data-lesson-id': lesson.id,
        'aria-controls': 'investment-lesson-panel',
        'aria-expanded': String(active),
        disabled: locked
      },
      acEl('span', { class: 'ac-node-number', 'aria-hidden': 'true' }, progress.passed ? acIcon('check', 20) : locked ? acIcon('lock', 18) : String(index + 1).padStart(2, '0')),
      acEl('span', { class: 'ac-node-body' },
        acEl('small', {}, `${tl('МОДУЛЬ', 'МОДУЛЬ', 'MODULE')} ${index + 1}`),
        acEl('strong', {}, lesson.title),
        locked
          ? acEl('span', { class: 'ac-node-hint' }, tl('Алдыңғы модуль квизінен өтіңіз', 'Пройдите квиз предыдущего модуля', 'Pass the previous module quiz'))
          : acEl('span', { class: 'ac-node-steps' }, steps.map((step) => acEl('i', { class: step.done ? 'done' : '' }, acIcon(step.icon, 14))))),
      acEl('span', { class: 'ac-node-meta' },
        acEl('span', { class: 'ac-stars', 'aria-label': `${stars}/3` }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
        acEl('small', {}, `${academyLessonXp(lesson.id)}/${ACADEMY_LESSON_MAX_XP} XP`)));
      return button;
    }));
  }

  function renderInvestmentLessonPlaceholder() {
    investmentLessonPanel.querySelectorAll('video').forEach((video) => video.pause());
    academyCurrent.lessonId = null;
    academyCurrent.quiz = null;
    investmentLessonPanel.replaceChildren(
      acEl('div', { class: 'ac-placeholder' },
        acEl('span', { class: 'ac-placeholder-icon', 'aria-hidden': 'true' }, acIcon('graduation', 44)),
        acEl('h3', {}, tl('Картадан модульді таңдаңыз', 'Выберите модуль на карте', 'Pick a module on the map')),
        acEl('p', {}, tl('Әр модуль үш қадамнан тұрады: видео, теория және квиз.', 'Каждый модуль состоит из трёх шагов: видео, теория и квиз.', 'Each module has three steps: video, theory and quiz.'))));
    investmentLessonPanel.hidden = false;
    if (investmentPathways.childElementCount) renderInvestmentPathways();
  }

  function academyDefaultStep(id) {
    const progress = academyLesson(id);
    if (progress.watched < ACADEMY_VIDEO_REQUIRED) return 'video';
    if (!progress.theory) return 'theory';
    return 'quiz';
  }

  function openInvestmentLesson(lessonId, step) {
    const lesson = investmentLessons.find((item) => item.id === lessonId);
    if (!lesson) throw new Error(`Оқу сабағы табылмады: ${lessonId}`);
    if (!academyUnlocked(investmentLessons.indexOf(lesson))) return;
    if (academyCurrent.lessonId !== lessonId) {
      academyCurrent.quiz = null;
      academyCurrent.videoTime = 0;
    }
    academyCurrent.lessonId = lessonId;
    academyCurrent.step = step || academyDefaultStep(lessonId);
    renderAcademyPlayer();
    renderInvestmentPathways();
    investmentLessonPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function academyStepAllowed(lessonId, step) {
    const progress = academyLesson(lessonId);
    if (step === 'video') return true;
    if (step === 'theory') return progress.watched >= ACADEMY_VIDEO_REQUIRED;
    return progress.theory;
  }

  function renderAcademyPlayer() {
    const lesson = investmentLessons.find((item) => item.id === academyCurrent.lessonId);
    if (!lesson) return;
    const panel = investmentLessonPanel;
    const oldVideo = panel.querySelector('video');
    if (oldVideo) {
      academyCurrent.videoTime = oldVideo.currentTime;
      oldVideo.pause();
    }
    const index = investmentLessons.indexOf(lesson);
    const progress = academyLesson(lesson.id);
    const stepDefs = [
      { id: 'video', icon: 'play', label: tl('Видео', 'Видео', 'Video'), done: progress.watched >= ACADEMY_VIDEO_REQUIRED },
      { id: 'theory', icon: 'bookOpen', label: tl('Теория', 'Теория', 'Theory'), done: progress.theory },
      { id: 'quiz', icon: 'quiz', label: tl('Квиз', 'Квиз', 'Quiz'), done: progress.passed }
    ];
    const tabs = acEl('div', { class: 'ac-steps', role: 'tablist' }, stepDefs.map((step, stepIndex) => {
      const allowed = academyStepAllowed(lesson.id, step.id);
      return acEl('button', {
        type: 'button',
        role: 'tab',
        class: `ac-step${step.id === academyCurrent.step ? ' active' : ''}${step.done ? ' done' : ''}`,
        'aria-selected': String(step.id === academyCurrent.step),
        disabled: !allowed,
        onclick: () => { academyCurrent.step = step.id; renderAcademyPlayer(); }
      },
      acEl('span', { class: 'ac-step-icon', 'aria-hidden': 'true' }, acIcon(step.done ? 'check' : allowed ? step.icon : 'lock', 18)),
      acEl('span', {}, acEl('small', {}, `${stepIndex + 1}-${tl('қадам', 'шаг', 'step')}`), acEl('strong', {}, step.label)));
    }));

    const header = acEl('div', { class: 'ac-player-head' },
      acEl('div', {},
        acEl('span', { class: 'investment-section-kicker' }, `${tl('МОДУЛЬ', 'МОДУЛЬ', 'MODULE')} ${String(index + 1).padStart(2, '0')} / ${String(investmentLessons.length).padStart(2, '0')} · ${academyLessonXp(lesson.id)}/${ACADEMY_LESSON_MAX_XP} XP`),
        acEl('h3', { tabindex: '-1' }, lesson.lessonTitle)),
      acEl('button', { type: 'button', class: 'investment-lesson-close', onclick: renderInvestmentLessonPlaceholder }, 'Жабу ×'));

    let body;
    if (academyCurrent.step === 'video') body = buildAcademyVideoStep(lesson, index);
    else if (academyCurrent.step === 'theory') body = buildAcademyTheoryStep(lesson);
    else body = buildAcademyQuizStep(lesson, index);

    panel.replaceChildren(header, tabs, body);
    panel.hidden = false;
  }

  function buildAcademyVideoStep(lesson, index) {
    const progress = academyLesson(lesson.id);
    const video = acEl('video', { controls: true, preload: 'metadata', playsinline: true, 'aria-label': lesson.lessonTitle });
    video.src = `videos/lesson-${String(index + 1).padStart(2, '0')}.mp4`;
    const videoError = acEl('p', { class: 'investment-lesson-video-error', hidden: true }, 'Видео жүктелмеді. Интернет байланысын тексеріп, бетті қайта ашыңыз.');
    const fill = acEl('i');
    const percentLabel = acEl('strong');
    const hint = acEl('p', { class: 'ac-video-hint' });
    const nextButton = acEl('button', { type: 'button', class: 'ac-primary', onclick: () => { academyCurrent.step = 'theory'; renderAcademyPlayer(); renderInvestmentPathways(); } });
    let maxReached = 0;
    let lastSave = 0;

    const update = () => {
      const share = video.duration ? Math.min(1, maxReached / video.duration) : progress.watched;
      const shown = Math.max(share, progress.watched);
      fill.style.width = `${Math.floor(shown * 100)}%`;
      percentLabel.textContent = `${Math.floor(shown * 100)}%`;
      const ready = shown >= ACADEMY_VIDEO_REQUIRED;
      nextButton.disabled = !ready;
      nextButton.textContent = ready
        ? tl('Теорияға өту →', 'Перейти к теории →', 'Go to theory →')
        : tl('Видеоның 85%-ын көріңіз', 'Посмотрите 85% видео', 'Watch 85% of the video');
      hint.textContent = ready
        ? tl('Видео қадамы орындалды! Енді теорияны оқыңыз.', 'Шаг с видео выполнен! Теперь прочитайте теорию.', 'Video step complete! Now read the theory.')
        : tl('Алға айналдыру жабық: келесі қадам видеоның 85%-ын көргенде ашылады.', 'Перемотка вперёд закрыта: следующий шаг откроется после 85% просмотра.', 'Skipping ahead is locked: the next step opens after 85% of the video.');
    };

    const commit = (force) => {
      if (!video.duration) return;
      const share = Math.min(1, maxReached / video.duration);
      if (share <= progress.watched) return;
      const before = progress.watched;
      const now = Date.now();
      if (!force && now - lastSave < 4000 && !(before < ACADEMY_VIDEO_REQUIRED && share >= ACADEMY_VIDEO_REQUIRED)) return;
      lastSave = now;
      progress.watched = share;
      saveAcademyState();
      if (before < ACADEMY_VIDEO_REQUIRED && share >= ACADEMY_VIDEO_REQUIRED) {
        showAcademyToast(`+${ACADEMY_XP.video} XP`);
        renderInvestmentProgress();
        renderInvestmentPathways();
        investmentLessonPanel.querySelector('.ac-step[aria-selected="true"]')?.classList.add('done');
        const theoryTab = investmentLessonPanel.querySelectorAll('.ac-step')[1];
        if (theoryTab) {
          theoryTab.disabled = false;
          theoryTab.querySelector('.ac-step-icon').replaceChildren(acIcon('bookOpen', 18));
        }
      }
    };

    video.addEventListener('loadedmetadata', () => {
      maxReached = progress.watched * video.duration;
      const resume = academyCurrent.videoTime || (progress.watched < 0.98 ? maxReached : 0);
      if (resume > 0 && resume < video.duration - 1) video.currentTime = resume;
      update();
    });
    video.addEventListener('timeupdate', () => {
      if (video.seeking) return;
      const time = video.currentTime;
      if (time > maxReached && time - maxReached < 2.5) maxReached = time;
      academyCurrent.videoTime = time;
      update();
      commit(false);
    });
    video.addEventListener('seeking', () => {
      if (video.currentTime > maxReached + 1) {
        video.currentTime = maxReached;
        hint.classList.remove('flash');
        void hint.offsetWidth;
        hint.classList.add('flash');
      }
    });
    video.addEventListener('ratechange', () => {
      if (video.playbackRate > 2) video.playbackRate = 2;
    });
    video.addEventListener('pause', () => commit(true));
    video.addEventListener('ended', () => {
      maxReached = video.duration;
      commit(true);
      update();
    });
    video.addEventListener('error', () => { videoError.hidden = false; });
    update();

    return acEl('div', { class: 'ac-step-body ac-video-step' },
      acEl('figure', { class: 'investment-lesson-video' },
        acEl('figcaption', {}, acEl('span', {}, 'ВИДЕОСАБАҚ'), acEl('strong', {}, lesson.lessonTitle)),
        video, videoError),
      acEl('div', { class: 'ac-watch' },
        acEl('div', { class: 'ac-watch-top' },
          acEl('span', {}, tl('Көрілді', 'Просмотрено', 'Watched')),
          percentLabel,
          acEl('small', {}, `${tl('Қажет', 'Нужно', 'Required')}: 85% · +${ACADEMY_XP.video} XP`)),
        acEl('div', { class: 'ac-watch-track' }, fill, acEl('b', { style: 'left:85%' })),
        hint),
      acEl('div', { class: 'ac-step-actions' }, nextButton));
  }

  function buildAcademyTheoryStep(lesson) {
    const progress = academyLesson(lesson.id);
    const explanation = acEl('p', { class: 'investment-lesson-explanation' }, lesson.explanation);
    const lessonBody = acEl('div', { class: 'investment-lesson-body' }, explanation, buildInvestmentLessonVisual(lesson.visual));
    const sections = acEl('div', { class: 'investment-lesson-sections' },
      lesson.sections.map((section, sectionIndex) => acEl('article', { class: 'investment-lesson-section' },
        acEl('span', { class: 'ac-section-number', 'aria-hidden': 'true' }, String(sectionIndex + 1)),
        acEl('h4', {}, section.heading),
        acEl('p', {}, section.text))));
    const terms = acEl('dl', { class: 'investment-lesson-terms' },
      lesson.terms.flatMap(([term, definition]) => [acEl('dt', {}, term), acEl('dd', {}, definition)]));
    const sideColumn = acEl('div', { class: 'ac-theory-side' },
      acEl('aside', { class: 'investment-lesson-outcomes' },
        acEl('h4', {}, 'Есте сақтаңыз'),
        acEl('ul', {}, lesson.takeaways.map((takeaway) => acEl('li', {}, takeaway)))),
      acEl('div', { class: 'ac-terms-card' }, acEl('h4', {}, 'Негізгі терминдер'), terms));
    const extras = acEl('div', { class: 'ac-theory-extras' },
      acEl('div', { class: 'investment-lesson-example' }, acEl('strong', {}, 'Өмірлік мысал'), acEl('p', {}, lesson.example)),
      acEl('aside', { class: 'investment-lesson-activity' }, acEl('strong', {}, lesson.activity.heading), acEl('p', {}, lesson.activity.text)),
      acEl('aside', { class: 'investment-lesson-deep-dive' }, acEl('h4', {}, lesson.deepDive.heading), acEl('p', {}, lesson.deepDive.text)));
    const finishButton = acEl('button', {
      type: 'button',
      class: 'ac-primary',
      onclick: () => {
        if (!progress.theory) {
          progress.theory = true;
          saveAcademyState();
          showAcademyToast(`+${ACADEMY_XP.theory} XP`);
          renderInvestmentProgress();
        }
        academyCurrent.step = 'quiz';
        renderAcademyPlayer();
        renderInvestmentPathways();
        investmentLessonPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, progress.theory
      ? tl('Квизге өту →', 'Перейти к квизу →', 'Go to the quiz →')
      : `${tl('Теорияны меңгердім, квизге өту', 'Теорию освоил, к квизу', 'I have read the theory, go to quiz')} · +${ACADEMY_XP.theory} XP →`);
    return acEl('div', { class: 'ac-step-body ac-theory-step' },
      acEl('div', { class: 'ac-theory-grid' }, acEl('div', { class: 'ac-theory-main' }, lessonBody, sections), sideColumn),
      extras,
      acEl('div', { class: 'ac-step-actions' }, finishButton));
  }

  function shuffleList(list) {
    const copy = list.slice();
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
  }

  function newAcademyQuiz(lessonId) {
    const bank = (window.FINPATH_QUIZZES && window.FINPATH_QUIZZES[lessonId]) || [];
    return {
      questions: shuffleList(bank).map((item) => {
        const order = shuffleList(item.o.map((_, optionIndex) => optionIndex));
        return { q: item.q, why: item.why, options: order.map((optionIndex) => item.o[optionIndex]), correct: order.indexOf(item.a) };
      }),
      index: 0,
      results: [],
      picked: null,
      score: 0,
      finished: false
    };
  }

  function buildAcademyQuizStep(lesson, index) {
    if (!academyCurrent.quiz) academyCurrent.quiz = newAcademyQuiz(lesson.id);
    const quiz = academyCurrent.quiz;
    const progress = academyLesson(lesson.id);
    if (!quiz.questions.length) {
      return acEl('div', { class: 'ac-step-body' }, acEl('p', {}, tl('Бұл модульге сұрақтар жүктелмеді.', 'Вопросы для этого модуля не загрузились.', 'Questions for this module did not load.')));
    }
    if (quiz.finished) return buildAcademyQuizResult(lesson, index, quiz, progress);

    const item = quiz.questions[quiz.index];
    const answered = quiz.picked !== null;
    const dots = acEl('div', { class: 'ac-quiz-dots', 'aria-hidden': 'true' }, quiz.questions.map((_, dotIndex) => acEl('i', {
      class: dotIndex < quiz.index ? (quiz.results[dotIndex] ? 'ok' : 'bad') : dotIndex === quiz.index ? 'current' : ''
    })));
    const options = acEl('div', { class: 'ac-quiz-options' }, item.options.map((option, optionIndex) => {
      let state = '';
      if (answered && optionIndex === item.correct) state = ' correct';
      else if (answered && optionIndex === quiz.picked) state = ' wrong';
      return acEl('button', {
        type: 'button',
        class: `ac-option${state}`,
        disabled: answered,
        onclick: () => {
          quiz.picked = optionIndex;
          quiz.results = quiz.results || [];
          quiz.results[quiz.index] = optionIndex === item.correct;
          if (optionIndex === item.correct) quiz.score += 1;
          renderAcademyPlayer();
        }
      }, acEl('span', { class: 'ac-option-letter', 'aria-hidden': 'true' }, 'ABCD'[optionIndex]), acEl('span', {}, tq(option)));
    }));
    const last = quiz.index === quiz.questions.length - 1;
    const feedback = answered
      ? acEl('div', { class: `ac-feedback ${quiz.picked === item.correct ? 'ok' : 'bad'}`, role: 'status' },
        acEl('strong', {}, acIcon(quiz.picked === item.correct ? 'checkCircle' : 'xCircle', 20), quiz.picked === item.correct ? `${tl('Дұрыс', 'Верно', 'Correct')}, +${ACADEMY_XP.perCorrect} XP` : tl('Қате', 'Неверно', 'Not quite')),
        acEl('p', {}, tq(item.why)),
        acEl('button', {
          type: 'button',
          class: 'ac-primary',
          onclick: () => {
            if (last) finishAcademyQuiz(lesson);
            else {
              quiz.index += 1;
              quiz.picked = null;
            }
            renderAcademyPlayer();
          }
        }, last ? tl('Нәтижені көру →', 'Посмотреть результат →', 'See the result →') : tl('Келесі сұрақ →', 'Следующий вопрос →', 'Next question →')))
      : null;
    return acEl('div', { class: 'ac-step-body ac-quiz-step' },
      acEl('div', { class: 'ac-quiz-head' },
        acEl('span', {}, `${tl('Сұрақ', 'Вопрос', 'Question')} ${quiz.index + 1} / ${quiz.questions.length}`),
        dots,
        acEl('small', {}, `${tl('Өту үшін', 'Для прохождения', 'To pass')}: ${ACADEMY_PASS_SCORE}/5 · ${tl('ең жақсы нәтиже', 'лучший результат', 'best')}: ${progress.best}/5`)),
      acEl('h4', { class: 'ac-question' }, tq(item.q)),
      options,
      feedback);
  }

  function finishAcademyQuiz(lesson) {
    const quiz = academyCurrent.quiz;
    const progress = academyLesson(lesson.id);
    const xpBefore = academyLessonXp(lesson.id);
    quiz.finished = true;
    quiz.firstPass = !progress.passed && quiz.score >= ACADEMY_PASS_SCORE;
    progress.best = Math.max(progress.best, quiz.score);
    if (quiz.score >= ACADEMY_PASS_SCORE) progress.passed = true;
    saveAcademyState();
    quiz.xpGained = academyLessonXp(lesson.id) - xpBefore;
    if (quiz.xpGained > 0) showAcademyToast(`+${quiz.xpGained} XP`);
    renderInvestmentProgress();
    renderInvestmentPathways();
  }

  function certificateSurprise() {
    const box = acEl('div', { class: 'ac-gift' });
    const open = () => {
      box.replaceChildren(
        acEl('span', { class: 'ac-gift-icon', 'aria-hidden': 'true' }, acIcon('award', 40)),
        acEl('strong', {}, `${tl('Құттықтаймыз', 'Поздравляем', 'Congratulations')}, ${localProfile.name}!`),
        acEl('p', {}, tl('Сіз «Инвестиция негіздері» курсын толық аяқтадыңыз. Міне, сіздің сертификатыңыз.', 'Вы полностью прошли курс «Основы инвестиций». Вот ваш сертификат.', 'You have completed the Investing Basics course. Here is your certificate.')),
        acEl('button', { type: 'button', class: 'ac-primary', onclick: () => window.FinPathCertificate.download(localProfile.name, 'Инвестиция негіздері') }, acIcon('arrowRight'), tl('PDF сертификатты жүктеу', 'Скачать PDF-сертификат', 'Download PDF certificate')));
      box.classList.add('is-open');
    };
    box.append(acEl('button', { type: 'button', class: 'ac-gift-closed', onclick: open },
      acEl('span', { class: 'ac-gift-icon', 'aria-hidden': 'true' }, acIcon('gift', 40)),
      acEl('strong', {}, tl('Сізге сыйлық бар!', 'Для вас подарок!', 'You have a gift!')),
      acEl('small', {}, tl('Ашу үшін басыңыз', 'Нажмите, чтобы открыть', 'Click to open'))));
    return box;
  }

  function buildAcademyQuizResult(lesson, index, quiz, progress) {
    const passed = quiz.score >= ACADEMY_PASS_SCORE;
    const stars = academyStars(quiz.score);
    const nextLesson = investmentLessons[index + 1];
    const actions = [];
    if (passed && nextLesson) {
      actions.push(acEl('button', { type: 'button', class: 'ac-primary', onclick: () => openInvestmentLesson(nextLesson.id) },
        `${tl('Келесі модуль', 'Следующий модуль', 'Next module')}: `, nextLesson.title, ' →'));
    }
    actions.push(acEl('button', { type: 'button', class: passed ? 'ac-secondary' : 'ac-primary', onclick: () => { academyCurrent.quiz = null; renderAcademyPlayer(); } },
      acIcon('refresh'), tl('Квизді қайта тапсыру', 'Пройти квиз заново', 'Retake the quiz')));
    if (!passed) {
      actions.push(acEl('button', { type: 'button', class: 'ac-secondary', onclick: () => { academyCurrent.step = 'theory'; renderAcademyPlayer(); } },
        acIcon('bookOpen'), tl('Теорияны қайталау', 'Повторить теорию', 'Review the theory')));
    }
    const confetti = passed
      ? acEl('div', { class: 'ac-confetti', 'aria-hidden': 'true' }, Array.from({ length: 22 }, (_, confettiIndex) => acEl('i', { style: `--i:${confettiIndex}` })))
      : null;
    let message;
    if (passed && !nextLesson) message = tl('Құттықтаймыз! Жалпы инвестиция курсын толық аяқтадыңыз.', 'Поздравляем! Вы полностью завершили курс общих инвестиций.', 'Congratulations! You have completed the whole investing course.');
    else if (quiz.firstPass) message = tl('Модуль аяқталды! Келесі модуль ашылды.', 'Модуль пройден! Следующий модуль открыт.', 'Module complete! The next module is unlocked.');
    else if (passed) message = tl('Жақсы нәтиже! XP жинау үшін 5/5 алып көріңіз.', 'Хороший результат! Попробуйте набрать 5/5 ради бонуса XP.', 'Nice! Try for 5/5 to earn the bonus XP.');
    else message = tl(`Өту үшін кемінде ${ACADEMY_PASS_SCORE} дұрыс жауап керек. Теорияны қайталап, қайта тапсырыңыз.`, `Для прохождения нужно минимум ${ACADEMY_PASS_SCORE} верных ответа. Повторите теорию и попробуйте снова.`, `You need at least ${ACADEMY_PASS_SCORE} correct answers. Review the theory and try again.`);

    return acEl('div', { class: `ac-step-body ac-result${passed ? ' passed' : ' failed'}` },
      confetti,
      acEl('div', { class: 'ac-result-score' },
        acEl('span', { class: 'ac-result-stars', 'aria-label': `${stars}/3` }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
        acEl('strong', {}, `${quiz.score} / ${quiz.questions.length}`),
        acEl('small', {}, quiz.xpGained > 0 ? `+${quiz.xpGained} XP` : `${tl('Ең жақсы', 'Лучший', 'Best')}: ${progress.best}/5`)),
      acEl('h4', {}, passed ? tl('Квиз тапсырылды', 'Квиз пройден', 'Quiz passed') : tl('Тағы бір рет көріңіз', 'Попробуйте ещё раз', 'Give it another go')),
      acEl('p', {}, message),
      passed && !nextLesson ? certificateSurprise() : null,
      acEl('div', { class: 'ac-step-actions' }, actions));
  }

  new MutationObserver(() => {
    if (!localProfile) return;
    renderInvestmentProgress();
    if (investmentPathways.childElementCount) renderInvestmentPathways();
    if (academyCurrent.lessonId) renderAcademyPlayer();
    if (!document.querySelector('.profile-page').hidden) renderProfile();
    else if (investmentLessonPanel.querySelector('.ac-placeholder')) renderInvestmentLessonPlaceholder();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  function initializeInvestmentScenarioSimulation() {
    const startButton = document.querySelector('#investment-simulation-start');
    const wizard = document.querySelector('#investment-simulation-wizard');
    const closeButton = document.querySelector('#investment-scenario-close');
    const form = document.querySelector('#investment-scenario-form');
    const steps = Array.from(form.querySelectorAll('.investment-scenario-step'));
    const backButton = document.querySelector('#investment-scenario-back');
    const nextButton = document.querySelector('#investment-scenario-next');
    const submitButton = document.querySelector('#investment-scenario-submit');
    const error = document.querySelector('#investment-scenario-error');
    const progress = document.querySelector('.investment-scenario-progress');
    const progressFill = document.querySelector('#investment-scenario-progress-fill');
    const results = document.querySelector('#investment-simulation-results');
    const reserveChoice = document.querySelector('#scenario-has-reserve');
    const reserveField = document.querySelector('#scenario-reserve-field');
    const reserveInput = document.querySelector('#scenario-reserve');
    let currentStep = 0;

    const renderStep = () => {
      steps.forEach((step, index) => {
        step.hidden = index !== currentStep;
      });
      backButton.hidden = currentStep === 0;
      nextButton.hidden = currentStep === steps.length - 1;
      submitButton.hidden = currentStep !== steps.length - 1;
      progress.setAttribute('aria-valuenow', String(currentStep + 1));
      progressFill.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
      error.hidden = true;
    };

    const validateCurrentStep = () => {
      const invalidField = steps[currentStep].querySelector(':invalid');
      if (invalidField) {
        invalidField.reportValidity();
        return false;
      }
      return true;
    };

    const currency = (value) => `${Math.round(value).toLocaleString('kk-KZ')} ₸`;
    const percent = (value) => `${value.toFixed(2).replace('.', ',')}%`;
    const labelForGoal = (value) => ({
      home: 'үй немесе баспана',
      education: 'білім',
      reserve: 'қаржылық қор',
      retirement: 'ұзақ мерзімді қор',
      other: 'жеке мақсатыңыз'
    })[value] || 'қаржылық мақсат';

    reserveChoice.addEventListener('change', () => {
      const hasReserve = reserveChoice.value === 'yes';
      reserveField.hidden = !hasReserve;
      reserveInput.required = hasReserve;
      reserveInput.disabled = !hasReserve;
      if (!hasReserve) reserveInput.value = '0';
    });

    startButton.addEventListener('click', () => {
      wizard.hidden = false;
      results.hidden = true;
      currentStep = 0;
      renderStep();
      wizard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    closeButton.addEventListener('click', () => {
      wizard.hidden = true;
      results.hidden = true;
      startButton.focus();
    });

    nextButton.addEventListener('click', () => {
      if (!validateCurrentStep()) return;
      currentStep += 1;
      renderStep();
    });

    backButton.addEventListener('click', () => {
      currentStep = Math.max(0, currentStep - 1);
      renderStep();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateCurrentStep()) return;
      error.hidden = true;

      const initial = Number(document.querySelector('#scenario-initial').value);
      const monthly = Number(document.querySelector('#scenario-monthly').value);
      const expenses = Number(document.querySelector('#scenario-expenses').value);
      const hasReserve = reserveChoice.value === 'yes';
      const reserve = hasReserve ? Number(reserveInput.value) : 0;
      const target = Number(document.querySelector('#scenario-target').value);
      const years = Number(document.querySelector('#scenario-years').value);
      const inflation = Number(document.querySelector('#scenario-inflation').value) / 100;
      const annualReturn = Number(document.querySelector('#scenario-return').value) / 100;
      const annualVolatility = Number(document.querySelector('#scenario-volatility').value) / 100;
      const values = [initial, monthly, expenses, reserve, target, years, inflation, annualReturn, annualVolatility];
      const nonNegativeValues = [initial, monthly, expenses, reserve, target, years, inflation, annualVolatility];
      if (!values.every(Number.isFinite) || nonNegativeValues.some((value) => value < 0) || years < 1 || years > 50
        || inflation >= 1 || annualReturn <= -1 || annualReturn > 1 || annualVolatility > 2) {
        error.textContent = 'Мәндерді тексеріңіз: мерзім 1–50 жыл, кіріс −99–100%, құбылмалылық 0–200% аралығында болуы керек.';
        error.hidden = false;
        return;
      }

      const months = Math.round(years * 12);
      const monthlyReturn = (1 + annualReturn) ** (1 / 12) - 1;
      let projectedBalance = initial;
      for (let month = 0; month < months; month += 1) {
        projectedBalance = projectedBalance * (1 + monthlyReturn) + monthly;
      }
      const totalContributions = initial + monthly * months;
      const projectedRealValue = projectedBalance / ((1 + inflation) ** years);
      const exactRealReturn = ((1 + annualReturn) / (1 + inflation) - 1) * 100;
      const monthlyWithoutReturns = Math.max(0, (target - initial) / months);

      const samples = [];
      const scenarioCount = 1000;
      const monthlyVolatility = annualVolatility / Math.sqrt(12);
      const logDrift = Math.log(1 + annualReturn) / 12 - (monthlyVolatility ** 2) / 2;
      for (let trial = 0; trial < scenarioCount; trial += 1) {
        let balance = initial;
        const path = [balance];
        for (let month = 0; month < months; month += 1) {
          balance *= Math.exp(logDrift + monthlyVolatility * normalRandom());
          balance += monthly;
          if ((month + 1) % 12 === 0) path.push(balance);
        }
        samples.push({ balance, path });
      }
      samples.sort((left, right) => left.balance - right.balance);
      const percentile = (fraction) => samples[Math.min(samples.length - 1, Math.floor(fraction * (samples.length - 1)))];
      const goalLikelihood = (samples.filter((sample) => sample.balance >= target).length / samples.length) * 100;
      const lowerScenario = percentile(0.05);
      const medianScenario = percentile(0.5);
      const upperScenario = percentile(0.95);
      const lowerRange = lowerScenario.balance;
      const median = medianScenario.balance;
      const upperRange = upperScenario.balance;

      results.replaceChildren();
      results.hidden = false;
      results.classList.remove('is-visible');

      const resultHeader = document.createElement('header');
      resultHeader.className = 'investment-scenario-result-heading';
      const resultLabel = document.createElement('span');
      resultLabel.className = 'investment-section-kicker';
      resultLabel.textContent = 'СІЗДІҢ ОҚУ СЦЕНАРИЙІҢІЗ';
      const resultTitle = document.createElement('h3');
      resultTitle.textContent = `${labelForGoal(document.querySelector('#scenario-goal').value)} мақсаты`;
      const resultIntro = document.createElement('p');
      resultIntro.textContent = `${years} жыл · ${currency(initial)} бастапқы сома · айына ${currency(monthly)} · енгізілген кіріс ${percent(annualReturn * 100)} · құбылмалылық ${percent(annualVolatility * 100)}`;
      resultHeader.append(resultLabel, resultTitle, resultIntro);

      const summaryGrid = document.createElement('div');
      summaryGrid.className = 'investment-scenario-summary';
      const summaries = [
        { label: 'Күрделі пайыз моделі', value: currency(projectedBalance), detail: `Өз салымыңыз: ${currency(totalContributions)}` },
        { label: 'Бүгінгі сатып алу қабілеті', value: currency(projectedRealValue), detail: `Сіз енгізген ${percent(inflation * 100)} мөлшерлемесімен` },
        { label: 'Нақты жылдық кіріс', value: percent(exactRealReturn), detail: 'Fisher теңдеуі бойынша' },
        { label: 'Модельдің медианасы', value: currency(median), detail: `Мақсатқа жеткен сынақ үлесі: ${percent(goalLikelihood)}` }
      ];
      summaries.forEach((item, index) => {
        const card = document.createElement('article');
        card.className = 'investment-scenario-metric';
        card.style.setProperty('--scenario-order', String(index));
        const label = document.createElement('span');
        label.textContent = item.label;
        const value = document.createElement('strong');
        value.textContent = item.value;
        const detail = document.createElement('small');
        detail.textContent = item.detail;
        card.append(label, value, detail);
        summaryGrid.append(card);
      });

      const chartCard = document.createElement('article');
      chartCard.className = 'investment-scenario-chart-card';
      const chartHeading = document.createElement('div');
      chartHeading.className = 'investment-scenario-chart-heading';
      const chartTitle = document.createElement('h4');
      chartTitle.textContent = 'Бір мақсат, әртүрлі ықтимал жол';
      const chartNote = document.createElement('p');
      chartNote.textContent = 'Monte Carlo модель · енгізілген кіріс пен құбылмалылыққа негізделген сценарийлер';
      chartHeading.append(chartTitle, chartNote);
      const chart = createLessonSvgElement('svg', {
        viewBox: '0 0 720 290',
        role: 'img',
        'aria-label': `${years} жыл ішіндегі модельдік сценарийлердің капитал өзгерісі`
      });
      [50, 100, 150, 200].forEach((y) => {
        chart.append(createLessonSvgElement('line', { x1: 58, x2: 690, y1: y, y2: y, class: 'scenario-chart-gridline' }));
      });
      chart.append(createLessonSvgElement('line', { x1: 58, x2: 690, y1: 235, y2: 235, class: 'scenario-chart-axis' }));
      const chartPaths = [
        { sample: lowerScenario, className: 'scenario-line-low' },
        { sample: medianScenario, className: 'scenario-line-mid' },
        { sample: upperScenario, className: 'scenario-line-high' }
      ];
      const pathValues = chartPaths.flatMap((path) => path.sample.path);
      const minimum = Math.min(...pathValues);
      const maximum = Math.max(...pathValues, minimum + 1);
      chartPaths.forEach(({ sample, className }) => {
        const pathValuesForLine = sample.path;
        const points = pathValuesForLine.map((value, index) => {
          const x = 62 + (index / years) * 620;
          const y = 222 - ((value - minimum) / (maximum - minimum)) * 174;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(' ');
        chart.append(createLessonSvgElement('polyline', { points, pathLength: 1, class: `scenario-chart-line ${className}` }));
      });
      const startLabel = createLessonSvgElement('text', { x: 62, y: 260, class: 'scenario-chart-label' });
      startLabel.textContent = 'Бастапқы нүкте';
      const endLabel = createLessonSvgElement('text', { x: 678, y: 260, class: 'scenario-chart-label', 'text-anchor': 'end' });
      endLabel.textContent = `${years} жыл`;
      chart.append(startLabel, endLabel);
      const legend = document.createElement('div');
      legend.className = 'investment-scenario-legend';
      [
        ['scenario-line-low', `Төмен сценарий · ${currency(lowerRange)}`],
        ['scenario-line-mid', `Медиана · ${currency(median)}`],
        ['scenario-line-high', `Жоғары сценарий · ${currency(upperRange)}`]
      ].forEach(([className, labelText]) => {
        const item = document.createElement('span');
        const marker = document.createElement('i');
        marker.className = className;
        const text = document.createElement('span');
        text.textContent = labelText;
        item.append(marker, text);
        legend.append(item);
      });
      chartCard.append(chartHeading, chart, legend);

      const journeyTitle = document.createElement('div');
      journeyTitle.className = 'investment-scenario-journey-heading';
      const journeyKicker = document.createElement('span');
      journeyKicker.className = 'investment-section-kicker';
      journeyKicker.textContent = 'КЕЛЕСІ ҚАДАМДАР';
      const journeyHeading = document.createElement('h4');
      journeyHeading.textContent = 'Мақсатқа қарай оқу және әрекет реті';
      journeyTitle.append(journeyKicker, journeyHeading);
      const journey = document.createElement('ol');
      journey.className = 'investment-scenario-journey';
      const reserveMessage = hasReserve
        ? `Енгізген резервіңіз: ${currency(reserve)}. Бұл модель оның сізге жеткілікті екенін бағаламайды.`
        : 'Сіз резервіңіз бар деп көрсетпедіңіз. Өз қажеттілігіңізге сай резервті бөлек жоспарлаңыз.';
      const gap = monthlyWithoutReturns - monthly;
      const savingMessage = monthlyWithoutReturns === 0
        ? 'Енгізген бастапқы соманың өзі мақсат сомасына тең немесе одан жоғары. Бұл есеп кіріс/шығын, салық және баға өзгерісін толық қамтымайды.'
        : gap > 0
          ? `Кіріс өсімін есептемейтін қарапайым салыстыруда мақсатқа жету үшін айына ${currency(monthlyWithoutReturns)} бөлу қажет болар еді. Бұл енгізген сомаңыздан ${currency(gap)} жоғары; мерзім, мақсат сомасы және айлық бюджетті есеп ретінде салыстырыңыз.`
          : `Кіріс пен инфляцияны есептемейтін қарапайым салыстыруда айына ${currency(monthly)} бөлу ${currency(monthlyWithoutReturns)} мөлшеріндегі межеден жоғары. Бұл мақсатқа жетуге кепіл емес.`;
      const journeySteps = [
        { title: '1. Қауіпсіздік қорын бағалаңыз', text: reserveMessage },
        { title: '2. Мақсат пен айлық мүмкіндікті салыстырыңыз', text: savingMessage },
        { title: '3. Күрделі пайыз бен инфляцияны бірге қараңыз', text: `${currency(totalContributions)} — сіз енгізген жалпы ақша; базалық модельдегі сома ${currency(projectedBalance)}. Бүгінгі сатып алу қабілеті инфляция болжамымен ${currency(projectedRealValue)} шамасында.` },
        { title: '4. Белгісіз сценарийлерді зерттеңіз', text: `Симуляциядағы 5–95 процентиль аралығы ${currency(lowerRange)} мен ${currency(upperRange)} аралығында, ал мақсат сомасына жеткен сынақ үлесі ${percent(goalLikelihood)} болды. Бұл тек модель ішіндегі нәтиже.` }
      ];
      journeySteps.forEach((step, index) => {
        const item = document.createElement('li');
        item.className = 'investment-scenario-step-card';
        item.style.setProperty('--scenario-order', String(index));
        const number = document.createElement('span');
        number.className = 'investment-scenario-step-number';
        number.textContent = String(index + 1).padStart(2, '0');
        const content = document.createElement('div');
        const heading = document.createElement('h5');
        heading.textContent = step.title;
        const copy = document.createElement('p');
        copy.textContent = step.text;
        content.append(heading, copy);
        item.append(number, content);
        journey.append(item);
      });

      const disclaimer = document.createElement('p');
      disclaimer.className = 'investment-scenario-disclaimer';
      disclaimer.textContent = 'Бұл — өзіңіз енгізген шарттар бойынша есептелген математикалық сценарий; нарықтағы нақты кірісті, комиссияны, салықты немесе инфляцияны болжамайды. Инвестициялық кеңес емес.';
      const recalculate = document.createElement('button');
      recalculate.type = 'button';
      recalculate.className = 'investment-scenario-edit';
      recalculate.textContent = 'Жауаптарды өзгертіп, қайта есептеу';
      recalculate.addEventListener('click', () => {
        results.hidden = true;
        currentStep = 0;
        renderStep();
        steps[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      results.append(resultHeader, summaryGrid, chartCard, journeyTitle, journey, disclaimer, recalculate);
      results.classList.remove('is-visible');
      requestAnimationFrame(() => results.classList.add('is-visible'));
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    reserveChoice.dispatchEvent(new Event('change'));
    renderStep();
  }

  renderInvestmentLessonPlaceholder();
  initializeInvestmentNotebook();
  initializeInvestmentScenarioSimulation();
  investmentPathways.addEventListener('click', (event) => {
    const card = event.target.closest('.investment-pathway-card');
    if (!card) return;
    investmentPathways.querySelectorAll('.investment-pathway-card').forEach((item) => item.setAttribute('aria-expanded', String(item === card)));
    openInvestmentLesson(card.dataset.lessonId);
  });

  const openNextInvestmentLesson = () => {
    const nextLesson = investmentLessons.find((lesson) => !completedInvestmentLessons.includes(lesson.id)) || investmentLessons[0];
    document.querySelector('#investment-pathways-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    investmentPathways.querySelectorAll('.investment-pathway-card').forEach((card) => {
      card.setAttribute('aria-expanded', String(card.dataset.lessonId === nextLesson.id));
    });
    openInvestmentLesson(nextLesson.id);
  };
  document.querySelector('#academy-open-general-investment').addEventListener('click', () => {
    academyOverview.hidden = true;
    generalInvestmentContent.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    openNextInvestmentLesson();
  });
  const budgetGameView = document.querySelector('#budget-game-view');
  const dailyCourseView = document.querySelector('#daily-course-view');
  document.querySelector('#academy-open-daily-course').addEventListener('click', () => {
    academyOverview.hidden = true;
    generalInvestmentContent.hidden = true;
    budgetGameView.hidden = true;
    dailyCourseView.hidden = false;
    document.dispatchEvent(new Event('finpath:open-daily-course'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#daily-course-back').addEventListener('click', () => {
    dailyCourseView.hidden = true;
    academyOverview.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#academy-open-budget-game').addEventListener('click', () => {
    academyOverview.hidden = true;
    generalInvestmentContent.hidden = true;
    budgetGameView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#budget-game-back').addEventListener('click', () => {
    budgetGameView.hidden = true;
    academyOverview.hidden = false;
    document.querySelector('#academy-open-budget-game').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#academy-back-to-overview').addEventListener('click', () => {
    generalInvestmentContent.hidden = true;
    academyOverview.hidden = false;
    document.querySelector('#academy-open-general-investment').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#investment-start-learning').addEventListener('click', openNextInvestmentLesson);

  let currentAssistantTab = 'home';
  const assistantViews = {
    home: ['home'],
    goals: ['goals'],
    news: ['news'],
    research: ['research'],
    broker: ['portfolio']
  };
  const assistantTabByPage = {
    home: 'home',
    portfolio: 'broker',
    broker: 'broker',
    goals: 'goals',
    news: 'news',
    research: 'research'
  };

  function finishPageNavigation() {
    if (pendingPageScrollTarget) {
      const destination = document.getElementById(pendingPageScrollTarget);
      pendingPageScrollTarget = null;
      if (!destination) throw new Error('Өту керек есептегіш беттен табылмады.');
      requestAnimationFrame(() => destination.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function activateAssistantTab(tab) {
    const views = assistantViews[tab];
    if (!views) throw new Error(`Ассистент бөлімі табылмады: ${tab}`);
    currentAssistantTab = tab;
    navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === 'assistant'));
    assistantTabsContainer.hidden = false;
    assistantTabs.forEach((item) => {
      const isActive = item.dataset.assistantTab === tab;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
    pageViews.forEach((view) => {
      const isTarget = views.includes(view.dataset.view);
      view.hidden = !isTarget;
      view.classList.toggle('active', isTarget);
    });
    if (tab === 'research') {
      currentChartSymbol = null;
      requestAnimationFrame(() => renderTradingView(assets[assetSelect.value]));
    }
    if (tab === 'broker') renderPortfolio();
    if (tab === 'goals') renderGoals();
    if (tab === 'news') renderNews();
    if (tab === 'home') {
      renderTeacherPanel();
      renderStudentMessages();
    }
    finishPageNavigation();
  }

  function activateTopLevelPage(page) {
    if (page === 'assistant') {
      activateAssistantTab(currentAssistantTab);
      return;
    }
    if (!['academy', 'ai', 'profile'].includes(page)) throw new Error(`Бөлім табылмады: ${page}`);
    navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === page));
    assistantTabsContainer.hidden = true;
    pageViews.forEach((view) => {
      const isTarget = view.dataset.view === page;
      view.hidden = !isTarget;
      view.classList.toggle('active', isTarget);
    });
    if (page === 'ai') renderFinpathAiMessages();
    if (page === 'profile') renderProfile();
    finishPageNavigation();
  }

  navItems.forEach((item) => {
    item.addEventListener('click', () => activateTopLevelPage(item.dataset.page));
  });

  assistantTabs.forEach((item) => {
    item.addEventListener('click', () => activateAssistantTab(item.dataset.assistantTab));
  });

  const profileInterestLabels = {
    budget: ['Ақшаны жоспарлау және шығынды түсіну', 'Планировать деньги и понимать расходы', 'Planning money and understanding spending'],
    learn: ['Инвестиция негіздерін үйрену', 'Изучить основы инвестиций', 'Learning investing basics'],
    portfolio: ['Портфельді бақылау және активтерді зерттеу', 'Следить за портфелем и изучать активы', 'Tracking a portfolio and researching assets'],
    goals: ['Қаржылық мақсатқа жоспар құру', 'Составить план для финансовой цели', 'Planning for a financial goal'],
    curious: ['Қаржы тақырыбына қызығушылық', 'Интерес к теме финансов', 'General interest in finance']
  };

  function profileAchievements() {
    const lessons = investmentLessons.map((lesson) => academyLesson(lesson.id));
    let gameBest = null;
    try {
      gameBest = JSON.parse(window.localStorage.getItem('finpath-budget-game-best') || 'null');
    } catch {
      gameBest = null;
    }
    let notebookSaved = false;
    try {
      notebookSaved = Boolean(window.localStorage.getItem(getUserStorageKey(investmentNotebookKey)));
    } catch {
      notebookSaved = false;
    }
    return [
      { icon: 'sprout', done: lessons[0].passed, title: ['Алғашқы қадам', 'Первый шаг', 'First step'], hint: ['1-модуль квизінен өтіңіз', 'Сдайте квиз 1-го модуля', 'Pass the module 1 quiz'] },
      { icon: 'play', done: lessons.every((item) => item.watched >= ACADEMY_VIDEO_REQUIRED), title: ['Видео марафон', 'Видеомарафон', 'Video marathon'], hint: ['7 видеосабақтың бәрін көріңіз', 'Посмотрите все 7 видеоуроков', 'Watch all 7 video lessons'] },
      { icon: 'star', done: lessons.some((item) => item.best >= 5), title: ['Мінсіз квиз', 'Идеальный квиз', 'Perfect quiz'], hint: ['Кез келген квизден 5/5 алыңыз', 'Наберите 5/5 в любом квизе', 'Score 5/5 on any quiz'] },
      { icon: 'graduation', done: lessons.every((item) => item.passed), title: ['Курс бітірушісі', 'Выпускник курса', 'Course graduate'], hint: ['7 модульдің бәрін аяқтаңыз', 'Пройдите все 7 модулей', 'Complete all 7 modules'] },
      { icon: 'trophy', done: Boolean(gameBest && gameBest.score >= 85), title: ['Бюджет шебері', 'Мастер бюджета', 'Budget master'], hint: ['«Бір ай өмір» ойынында 85+ ұпай жинаңыз', 'Наберите 85+ в игре «Один месяц жизни»', 'Score 85+ in One Month of Life'] },
      { icon: 'trendUp', done: portfolioPositions.length > 0, title: ['Алғашқы позиция', 'Первая позиция', 'First position'], hint: ['Оқу портфеліне актив қосыңыз', 'Добавьте актив в учебный портфель', 'Add an asset to your practice portfolio'] },
      { icon: 'compass', done: Object.values(goalTargets).some((value) => Number.isFinite(value) && value > 0), title: ['Жоспаршы', 'Планировщик', 'Planner'], hint: ['Кемінде бір мақсат сомасын енгізіңіз', 'Укажите сумму хотя бы одной цели', 'Set an amount for at least one goal'] },
      { icon: 'pencil', done: notebookSaved, title: ['Жазбагер', 'Ведёт записи', 'Note taker'], hint: ['Оқу дәптеріне жазба сақтаңыз', 'Сохраните запись в учебной тетради', 'Save a note in the study notebook'] }
    ];
  }

  // ---------- Профиль суреті ----------
  const avatarStorageKey = 'finpath-avatar-v1';
  const AVATAR_SIZE = 256;
  const AVATAR_MAX_BYTES = 8 * 1024 * 1024;
  const AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];

  function readAvatar() {
    if (!localProfile) return null;
    try {
      const value = window.localStorage.getItem(getUserStorageKey(avatarStorageKey));
      // Тек өзіміз жасаған data:image URL қабылданады.
      return value && /^data:image\/(?:webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(value) ? value : null;
    } catch {
      return null;
    }
  }

  async function saveAvatarFromFile(file) {
    if (!AVATAR_TYPES.includes(file.type)) throw new Error(tl('Тек PNG, JPEG, WebP немесе GIF сурет таңдаңыз.', 'Выберите изображение PNG, JPEG, WebP или GIF.', 'Choose a PNG, JPEG, WebP or GIF image.'));
    if (file.size > AVATAR_MAX_BYTES) throw new Error(tl('Сурет 8 МБ-тан аспауы керек.', 'Изображение должно быть не больше 8 МБ.', 'The image must be 8 MB or smaller.'));
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
    } catch {
      throw new Error(tl('Бұл файлды сурет ретінде ашу мүмкін болмады.', 'Не удалось открыть файл как изображение.', 'This file could not be opened as an image.'));
    }
    // Ортасынан шаршы кесіп, қайта саламыз: метадеректер (мысалы, GPS) жойылады.
    const side = Math.min(bitmap.width, bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = AVATAR_SIZE;
    canvas.height = AVATAR_SIZE;
    const context = canvas.getContext('2d');
    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, AVATAR_SIZE, AVATAR_SIZE);
    bitmap.close?.();
    let dataUrl = canvas.toDataURL('image/webp', 0.85);
    if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    try {
      window.localStorage.setItem(getUserStorageKey(avatarStorageKey), dataUrl);
    } catch {
      throw new Error(tl('Браузер жадында орын жетпеді.', 'В памяти браузера не хватило места.', 'There is not enough browser storage.'));
    }
  }

  function avatarElement(className) {
    const photo = readAvatar();
    const initials = (localProfile.name || localProfile.username).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');
    return acEl('span', { class: className, 'aria-hidden': 'true' }, photo ? acEl('img', { src: photo, alt: '' }) : initials);
  }

  document.querySelector('#pf-avatar-input').addEventListener('change', async (event) => {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file || !localProfile) return;
    const status = document.querySelector('#pf-avatar-status');
    try {
      await saveAvatarFromFile(file);
      renderProfile();
      updateRegistrationUI();
      document.querySelector('#pf-avatar-status').textContent = tl('Сурет сақталды.', 'Фото сохранено.', 'Photo saved.');
    } catch (error) {
      (document.querySelector('#pf-avatar-status') || status).textContent = error.message;
    }
  });

  function renderProfile() {
    if (!localProfile) return;
    const icon = (name, size = 20) => window.FinPathIcons.icon(name, { size });
    const xp = academyTotalXp();
    const levelIndex = academyLevels.reduce((found, level, index) => (xp >= level.xp ? index : found), 0);
    const level = academyLevels[levelIndex];
    const nextLevel = academyLevels[levelIndex + 1];
    const share = nextLevel ? (xp - level.xp) / (nextLevel.xp - level.xp) : 1;
    const initials = (localProfile.name || localProfile.username).split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');

    const hasPhoto = Boolean(readAvatar());
    const avatarButton = acEl('button', {
      type: 'button',
      class: 'pf-avatar',
      'aria-label': tl('Профиль суретін өзгерту', 'Изменить фото профиля', 'Change profile photo'),
      title: tl('Суретті өзгерту', 'Изменить фото', 'Change photo'),
      onclick: () => document.querySelector('#pf-avatar-input').click()
    }, hasPhoto ? acEl('img', { src: readAvatar(), alt: '' }) : initials, acEl('span', { class: 'pf-avatar-edit', 'aria-hidden': 'true' }, icon('camera', 22)));
    const avatarActions = acEl('div', { class: 'pf-avatar-actions' },
      acEl('button', { type: 'button', class: 'pf-link', onclick: () => document.querySelector('#pf-avatar-input').click() }, hasPhoto ? tl('Суретті өзгерту', 'Изменить фото', 'Change photo') : tl('Сурет қою', 'Добавить фото', 'Add a photo')),
      hasPhoto ? acEl('button', { type: 'button', class: 'pf-link', onclick: () => {
        window.localStorage.removeItem(getUserStorageKey(avatarStorageKey));
        renderProfile();
        updateRegistrationUI();
      } }, tl('Алып тастау', 'Удалить', 'Remove')) : null,
      acEl('span', { id: 'pf-avatar-status', role: 'status' }));
    document.querySelector('#pf-hero').replaceChildren(
      acEl('div', { class: 'pf-avatar-wrap' }, avatarButton, avatarActions),
      acEl('div', { class: 'pf-hero-copy' },
        acEl('h1', {}, localProfile.name || localProfile.username),
        acEl('p', {}, `@${localProfile.username}`),
        acEl('div', { class: 'pf-level' },
          acEl('span', { class: 'pf-level-icon', 'aria-hidden': 'true' }, icon(level.icon, 18)),
          acEl('strong', {}, `${tl('Деңгей', 'Уровень', 'Level')} ${levelIndex + 1}: ${tq(level.name)}`),
          acEl('small', {}, nextLevel ? `${xp} / ${nextLevel.xp} XP` : `${xp} XP`)),
        acEl('div', { class: 'pf-level-track', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(share * 100)), 'aria-label': 'XP' },
          acEl('i', { style: `width:${Math.round(share * 100)}%` }))));

    const done = investmentLessons.filter((lesson) => academyLesson(lesson.id).passed).length;
    const stars = investmentLessons.reduce((sum, lesson) => sum + academyStars(academyLesson(lesson.id).best), 0);
    let gameBest = null;
    try {
      gameBest = JSON.parse(window.localStorage.getItem('finpath-budget-game-best') || 'null');
    } catch {
      gameBest = null;
    }
    const goalsSet = Object.values(goalTargets).filter((value) => Number.isFinite(value) && value > 0).length;
    const stat = (name, value, label) => acEl('div', { class: 'pf-stat' },
      acEl('span', { class: 'pf-stat-icon', 'aria-hidden': 'true' }, icon(name, 18)),
      acEl('strong', {}, value),
      acEl('small', {}, label));
    document.querySelector('#pf-stats').replaceChildren(
      stat('bookOpen', `${done} / ${investmentLessons.length}`, tl('модуль аяқталды', 'модулей пройдено', 'modules done')),
      stat('star', `${stars} / ${investmentLessons.length * 3}`, tl('жұлдыз', 'звёзд', 'stars')),
      stat('trophy', gameBest && Number.isFinite(gameBest.score) ? `${gameBest.score} / 100` : '—', tl('бюджет ойыны', 'бюджетная игра', 'budget game')),
      stat('briefcase', String(portfolioPositions.length), tl('портфельдегі позиция', 'позиций в портфеле', 'portfolio positions')),
      stat('compass', `${goalsSet} / ${Object.keys(goalTargets).length}`, tl('мақсат сомасы қойылған', 'целей с суммой', 'goals with an amount')));

    const achievements = profileAchievements();
    document.querySelector('#pf-badge-count').textContent = `${achievements.filter((item) => item.done).length} / ${achievements.length}`;
    document.querySelector('#pf-badges').replaceChildren(...achievements.map((item) => acEl('article', { class: `pf-badge${item.done ? ' is-done' : ''}` },
      acEl('span', { class: 'pf-badge-icon', 'aria-hidden': 'true' }, icon(item.done ? item.icon : 'lock', 22)),
      acEl('div', {},
        acEl('strong', {}, tq(item.title)),
        acEl('small', {}, item.done ? tl('Алынды', 'Получено', 'Earned') : tq(item.hint))))));

    document.querySelector('#profile-name').value = localProfile.name || '';
    document.querySelector('#profile-username').value = localProfile.username || '';
    document.querySelector('#pf-password-username').value = localProfile.username || '';
    renderClassSection();
    const interest = profileInterestLabels[localProfile.interest];
    document.querySelector('#profile-interest').textContent = interest ? tq(interest) : (localProfile.interest || tl('Көрсетілмеген', 'Не указано', 'Not set'));
    document.querySelector('#profile-plan').textContent = localProfile.plan || tl('Көрсетілмеген', 'Не указано', 'Not set');
    const created = localProfile.createdAt ? new Date(localProfile.createdAt) : null;
    document.querySelector('#profile-created-row').hidden = !created || Number.isNaN(created.getTime());
    if (created && !Number.isNaN(created.getTime())) {
      // Кейбір браузерлерде қазақша ай атаулары жоқ, сондықтан оларды өзіміз береміз.
      const kkMonths = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];
      document.querySelector('#profile-created').textContent = uiPreferences.language === 'kk'
        ? `${created.getFullYear()} ж. ${created.getDate()} ${kkMonths[created.getMonth()]}`
        : created.toLocaleDateString(uiPreferences.language === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    }
  }

  document.querySelector('#pf-password-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.querySelector('#pf-password-status');
    const submit = document.querySelector('#pf-password-submit');
    const current = document.querySelector('#pf-current-password').value;
    const next = document.querySelector('#pf-new-password').value;
    const repeat = document.querySelector('#pf-new-password-repeat').value;
    status.classList.remove('is-error', 'is-success');
    const fail = (message) => {
      status.textContent = message;
      status.classList.add('is-error');
    };
    if (next.length < 10) return fail('Жаңа құпиясөз кемінде 10 таңбадан тұруы керек.');
    if (next !== repeat) return fail('Жаңа құпиясөздер сәйкес келмейді.');
    if (next === current) return fail('Жаңа құпиясөз қазіргісінен өзгеше болуы керек.');
    if (next.toLowerCase().includes(localProfile.username.toLowerCase())) return fail('Құпиясөзде логин болмауы керек.');
    submit.disabled = true;
    try {
      const accounts = getLocalAccounts();
      const account = accounts.find((item) => item.username === localProfile.username);
      if (!account) throw new Error('Осы браузерден аккаунт табылмады.');
      const iterations = Number.isInteger(account.iterations) ? account.iterations : LEGACY_PASSWORD_ITERATIONS;
      const currentHash = await hashLocalPassword(current, hexToBytes(account.salt), iterations);
      if (!constantTimeEqual(currentHash, hexToBytes(account.passwordHash))) {
        fail('Қазіргі құпиясөз қате.');
        return;
      }
      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      account.salt = bytesToHex(salt);
      account.passwordHash = bytesToHex(await hashLocalPassword(next, salt, PASSWORD_ITERATIONS));
      account.iterations = PASSWORD_ITERATIONS;
      window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
      event.target.reset();
      if (cloud() && cloud().isConnectedAs(localProfile && localProfile.username)) await cloud().changePassword(next).catch(() => {});
      status.textContent = 'Құпиясөз ауыстырылды.';
      status.classList.add('is-success');
    } catch (error) {
      fail(`Құпиясөзді ауыстыру мүмкін болмады: ${error.message}`);
    } finally {
      submit.disabled = false;
    }
  });

  function collectUserData() {
    const suffix = `:${localProfile.username}`;
    const data = {};
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key || !key.endsWith(suffix)) continue;
      const raw = window.localStorage.getItem(key);
      try {
        data[key.slice(0, -suffix.length)] = JSON.parse(raw);
      } catch {
        data[key.slice(0, -suffix.length)] = raw;
      }
    }
    return data;
  }

  document.querySelector('#pf-export').addEventListener('click', () => {
    const { username, name, interest, plan, createdAt } = localProfile;
    const payload = {
      exportedAt: new Date().toISOString(),
      account: { username, name, interest, plan, createdAt: createdAt || null },
      data: collectUserData()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `finpath-${username}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  const deleteConfirmInput = document.querySelector('#pf-delete-confirm');
  const deleteButton = document.querySelector('#pf-delete');
  deleteConfirmInput.addEventListener('input', () => {
    deleteButton.disabled = !localProfile || deleteConfirmInput.value.trim().toLowerCase() !== localProfile.username;
  });
  deleteButton.addEventListener('click', async () => {
    if (cloud() && cloud().isConnectedAs(localProfile && localProfile.username)) await cloud().deleteMe().catch(() => {});
    if (!localProfile || deleteConfirmInput.value.trim().toLowerCase() !== localProfile.username) return;
    const username = localProfile.username;
    try {
      const suffix = `:${username}`;
      const keys = [];
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (key && key.endsWith(suffix)) keys.push(key);
      }
      keys.forEach((key) => window.localStorage.removeItem(key));
      window.localStorage.setItem(localAccountsKey, JSON.stringify(getLocalAccounts().filter((item) => item.username !== username)));
      const guard = readLoginGuard();
      delete guard[username];
      window.localStorage.setItem(loginGuardKey, JSON.stringify(guard));
      deleteConfirmInput.value = '';
      deleteButton.disabled = true;
      accountLogoutButton.click();
    } catch (error) {
      document.querySelector('#pf-delete-status').textContent = `Өшіру мүмкін болмады: ${error.message}`;
    }
  });

  function localFinpathAiAnswer(question) {
    const lower = question.toLowerCase();
    const locale = uiPreferences.language;
    const monthlyPatterns = {
      kk: /ай\s*сайын\s*([\d\s]+(?:[.,]\d+)?)/i,
      ru: /(?:ежемесячно|каждый\s+месяц)\s*([\d\s]+(?:[.,]\d+)?)/i,
      en: /(?:monthly|each\s+month|per\s+month)\s*([\d\s]+(?:[.,]\d+)?)/i
    };
    const yearsPatterns = {
      kk: /(\d{1,2})\s*жыл/,
      ru: /(\d{1,2})\s*(?:лет|год|года)/,
      en: /(\d{1,2})\s*years?/
    };
    const monthlyMatch = question.match(monthlyPatterns[locale])
      || (locale === 'en' ? question.match(/([\d\s]+(?:[.,]\d+)?)\s*(?:per month|each month|monthly)/i) : null);
    const yearsMatch = lower.match(yearsPatterns[locale]);
    const asksForCalculation = {
      kk: /қанша|жина|бол|өс|есеп/.test(lower),
      ru: /сколько|накоп|будет|рассч/.test(lower),
      en: /how much|save|will be|calculate/.test(lower)
    }[locale];
    if (monthlyMatch && yearsMatch && asksForCalculation) {
      const monthlyText = monthlyMatch[1].trim().replace(/\s/g, '');
      const monthly = Number(/,\d{3}$/.test(monthlyText) ? monthlyText.replace(/,/g, '') : monthlyText.replace(',', '.'));
      const years = Number(yearsMatch[1]);
      if (Number.isFinite(monthly) && monthly > 0 && years > 0 && years <= 50) {
        const scenarios = [0, 0.08, 0.12].map((annualRate) => {
          const monthlyRate = (1 + annualRate) ** (1 / 12) - 1;
          let balance = 0;
          for (let month = 0; month < years * 12; month += 1) {
            balance *= 1 + monthlyRate;
            balance += monthly;
          }
          const label = {
            kk: 'сценарийі',
            ru: 'сценарий',
            en: 'scenario'
          }[locale];
          return `• ${Math.round(annualRate * 100)}% ${label}: ${formatMoney(balance)}`;
        });
        const opening = {
          kk: `Ай сайын ${formatMoney(monthly)} салып, ${years} жыл жинаудың оқу есебі:`,
          ru: `Учебный расчёт накоплений по ${formatMoney(monthly)} в месяц в течение ${years} лет:`,
          en: `Illustrative savings calculation for ${formatMoney(monthly)} per month over ${years} years:`
        }[locale];
        return `${opening}\n${scenarios.join('\n')}\n\n${translations[locale]['ai.assumption']}\n${translations[locale]['ai.method']}\n${translations[locale]['ai.noMarketData']}`;
      }
    }
    if (/күрделі пайыз|сложн\w*\s+процент|compound interest/.test(lower)) {
      return {
        kk: 'Күрделі пайызда бұрын есептелген өсім де келесі кезеңде өсім есептелетін сомаға қосылады. Ай сайынғы салым мен болжамды кірісті калькуляторда салыстырыңыз. Нәтиже — оқу сценарийі ғана.',
        ru: 'При сложном проценте начисленный доход добавляется к сумме, на которую начисляется доход в следующем периоде. Сравните ежемесячный взнос и предполагаемую доходность в калькуляторе. Это только учебный сценарий.',
        en: 'With compound interest, earned returns are added to the balance and can earn returns in later periods. Compare monthly contributions and an assumed rate in the calculator. This is an educational scenario only.'
      }[locale];
    }
    if (/инфляц|inflation/.test(lower)) {
      return {
        kk: 'Инфляция уақыт өте ақшаның сатып алу қабілетін төмендетуі мүмкін: бірдей сомаға тауар мен қызметтің азырақ мөлшері алынуы ықтимал. Нәтиже инфляция мен кіріске байланысты.',
        ru: 'Инфляция со временем может снизить покупательную способность денег: на ту же сумму можно будет купить меньше товаров и услуг. Результат зависит от инфляции и доходности.',
        en: 'Inflation can reduce purchasing power over time: the same amount may buy fewer goods and services. The effect depends on inflation and returns.'
      }[locale];
    }
    if (/\bvar\b|тәуекел|құбылмал|риск|волатиль|risk|volatil/.test(lower)) {
      return {
        kk: 'VaR таңдалған модель мен кезең негізінде ықтимал шығынды бағалайды. 95% VaR шығын бұдан аспайды деген кепіл емес; ерекше нарық жағдайында нәтиже модельден тыс болуы мүмкін.',
        ru: 'VaR оценивает возможный убыток на основе выбранной модели и периода. VaR 95% не гарантирует, что убыток не превысит оценку; необычные рыночные условия могут выйти за пределы модели.',
        en: 'VaR estimates potential losses using a selected model and time horizon. 95% VaR does not guarantee losses will stay below the estimate; unusual market conditions may fall outside the model.'
      }[locale];
    }
    if (/портфел|акция|нарық|жаңалық|баға|portfolio|stock|market|news|цена|новост|акци/.test(lower)) {
      return {
        kk: 'Бұл жергілікті көмекші нақты уақыттағы баға мен жаңалықтарды алмайды. Портфельге енгізілген деректерді брокерлік шоттан көріңіз; жаңалық пен бағаны ресми дереккөзден тексеріңіз.',
        ru: 'Этот локальный помощник не получает актуальные цены и новости. Данные портфеля доступны в разделе брокерского счёта; проверяйте новости и цены по официальным источникам.',
        en: 'This local assistant does not access live prices or news. Find entered portfolio data in Brokerage account; verify prices and news with official sources.'
      }[locale];
    }
    if (/мақсат|жинақ|цель|накоп|goal|sav/.test(lower)) {
      return {
        kk: 'Қаржылық жоспарды мақсат сомасы, мерзімі және ай сайын бөле алатын сома арқылы бастаңыз. «Менің мақсаттарым» бөлімінде бірнеше сценарийді салыстырыңыз.',
        ru: 'Начните финансовый план с суммы цели, срока и доступного ежемесячного взноса. Сравните сценарии в разделе «Мои цели».',
        en: 'Start a financial plan with a target amount, time horizon, and affordable monthly contribution. Compare scenarios in My goals.'
      }[locale];
    }
    return {
      kk: 'Мен қаржы ұғымдарын түсіндіруге және қарапайым жинақ сценарийлерін есептеуге көмектесемін. Күрделі пайыз, инфляция немесе жинақ жоспары туралы сұрап көріңіз.',
      ru: 'Я объясняю финансовые понятия и помогаю рассчитывать простые сценарии накоплений. Спросите о сложном проценте, инфляции или плане накоплений.',
      en: 'I explain financial concepts and help calculate simple savings scenarios. Ask about compound interest, inflation, or a savings plan.'
    }[locale];
  }

  function renderFinpathAiMessages() {
    const container = document.querySelector('#finpath-ai-messages');
    if (!finpathAiMessages.length) {
      finpathAiMessages.push({
        role: 'assistant',
        text: translations[uiPreferences.language]['ai.welcome']
      });
    }
    container.replaceChildren();
    finpathAiMessages.forEach((message) => {
      const bubble = document.createElement('article');
      bubble.className = `finpath-ai-message ${message.role}`;
      const role = document.createElement('strong');
      role.textContent = message.role === 'user' ? translations[uiPreferences.language]['ai.you'] : 'FinPath AI';
      const text = document.createElement('p');
      text.textContent = message.text;
      bubble.append(role, text);
      container.append(bubble);
    });
    container.scrollTop = container.scrollHeight;
  }

  function askFinpathAi(question) {
    const normalized = question.trim();
    if (!normalized) return;
    finpathAiMessages.push({ role: 'user', text: normalized });
    finpathAiMessages.push({ role: 'assistant', text: localFinpathAiAnswer(normalized) });
    renderFinpathAiMessages();
    document.querySelector('#finpath-ai-input').value = '';
  }

  document.querySelector('#finpath-ai-form').addEventListener('submit', (event) => {
    event.preventDefault();
    askFinpathAi(document.querySelector('#finpath-ai-input').value);
  });
  document.querySelector('#finpath-ai-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      document.querySelector('#finpath-ai-form').requestSubmit();
    }
  });
  document.querySelectorAll('[data-ai-prompt]').forEach((button) => {
    button.addEventListener('click', () => askFinpathAi(button.dataset.aiPrompt));
  });

  document.querySelector('#profile-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#profile-status');
    const name = document.querySelector('#profile-name').value.trim();
    if (!name) {
      status.textContent = 'Атыңызды енгізіңіз.';
      return;
    }
    try {
      const accounts = getLocalAccounts();
      const account = accounts.find((item) => item.username === localProfile.username);
      if (!account) throw new Error('Осы браузерден аккаунт табылмады.');
      account.name = name;
      window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
      localProfile.name = name;
      document.querySelector('#dashboard-greeting').textContent = `Сәлем, ${name}!`;
      status.textContent = 'Атыңыз сақталды.';
    } catch (error) {
      status.textContent = `Сақтау мүмкін болмады: ${error.message}`;
    }
  });

  document.querySelectorAll('[data-open-page]').forEach((button) => {
    button.addEventListener('click', () => {
      const page = button.dataset.openPage;
      pendingPageScrollTarget = button.dataset.scrollTarget || null;
      if (page === 'academy') activateTopLevelPage('academy');
      else if (assistantTabByPage[page]) activateAssistantTab(assistantTabByPage[page]);
      else throw new Error(`Ашылатын бөлім табылмады: ${page}`);
    });
  });

  document.querySelectorAll('[data-open-topic]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetView = `${button.dataset.openTopic}-details`;
      navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === 'assistant'));
      assistantTabsContainer.hidden = false;
      assistantTabs.forEach((item) => {
        const isActive = item.dataset.assistantTab === 'research';
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-current', isActive ? 'page' : 'false');
      });
      pageViews.forEach((view) => {
        const isTarget = view.dataset.view === targetView;
        view.hidden = !isTarget;
        view.classList.toggle('active', isTarget);
      });
      const destination = button.dataset.scrollTarget
        ? document.getElementById(button.dataset.scrollTarget)
        : null;
      if (button.dataset.scrollTarget && !destination) throw new Error('Өту керек есептегіш табылмады.');
      if (destination) {
        requestAnimationFrame(() => destination.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      currentAssistantTab = 'research';
    });
  });

  document.querySelector('#goal-navigator').addEventListener('click', (event) => {
    const button = event.target.closest('[data-add-goal]');
    if (!button) return;
      activateAssistantTab('broker');
      document.querySelector('#portfolio-goal').value = button.dataset.addGoal;
      document.querySelector('#portfolio-goal').dispatchEvent(new Event('change', { bubbles: true }));
  });
  document.querySelector('#goal-navigator').addEventListener('change', (event) => {
    const input = event.target.closest('[data-goal-target]');
    if (!input) return;
    if (!input.checkValidity()) {
      goalTargetStatus = 'Мақсат сомасы нөлден үлкен болуы керек.';
      document.querySelector('#goal-target-status').textContent = goalTargetStatus;
      return;
    }

    const target = input.value === '' ? null : Number(input.value);
    if (target !== null && (!Number.isFinite(target) || target <= 0)) {
      goalTargetStatus = 'Мақсат сомасының мәнін тексеріңіз.';
      document.querySelector('#goal-target-status').textContent = goalTargetStatus;
      return;
    }
    goalTargets[input.dataset.goalTarget] = target;
    try {
      window.localStorage.setItem(getUserStorageKey(goalTargetsStorageKey), JSON.stringify(goalTargets));
      goalTargetStatus = 'Мақсат сомасы осы браузерде сақталды.';
    } catch (error) {
      goalTargetStatus = `Мақсат сомасы сақталмады: ${error.message}`;
    }
    renderGoals();
  });

  if (portfolioForm) {
    portfolioForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!portfolioForm.reportValidity()) return;

      const quantity = Number(document.querySelector('#portfolio-quantity').value);
      const marketPrice = Number(document.querySelector('#portfolio-market-price').value);
      const asset = document.querySelector('#portfolio-asset').value;
      const goal = document.querySelector('#portfolio-goal').value;
      const customGoalInput = document.querySelector('#portfolio-custom-goal');
      const customGoal = customGoalInput.value.trim();
      if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1000000000
        || !Number.isFinite(marketPrice) || marketPrice <= 0 || !Object.hasOwn(portfolioAssets, asset) || !Object.hasOwn(portfolioGoals, goal)
        || (goal === 'other' && !customGoal)) {
        setPortfolioStatus('Активті, соңғы нарық бағасын және сатып алынған санын тексеріңіз.', true);
        return;
      }

      const id = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      portfolioPositions.unshift({ id, asset, quantity, priceUsd: marketPrice, marketPriceUsd: marketPrice, goal, customGoal, createdAt: Date.now() });
      savePortfolio();
      renderPortfolio();
    });
  }

  if (portfolioList) {
    portfolioList.addEventListener('change', (event) => {
      const input = event.target.closest('[data-position-price]');
      if (!input) return;
      const priceUsd = Number(input.value);
      if (!Number.isFinite(priceUsd) || priceUsd <= 0 || priceUsd > 1000000000) {
        setPortfolioStatus('Ағымдағы бірлік бағасы USD-мен нөлден үлкен болуы керек.', true);
        renderPortfolio();
        return;
      }
      const position = portfolioPositions.find((entry) => entry.id === input.dataset.positionPrice);
      if (!position) {
        setPortfolioStatus('Бағасын жаңарту керек позиция табылмады.', true);
        return;
      }
      position.marketPriceUsd = priceUsd;
      savePortfolio();
      renderPortfolio();
    });

    portfolioList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-position-id]');
      if (!button) return;
      portfolioPositions = portfolioPositions.filter((position) => position.id !== button.dataset.positionId);
      savePortfolio();
      renderPortfolio();
    });
  }

  const clearPortfolioButton = document.querySelector('#clear-portfolio');
  if (clearPortfolioButton) {
    clearPortfolioButton.addEventListener('click', () => {
      if (!window.confirm('Портфельдегі барлық позицияны өшіресіз бе?')) return;
      portfolioPositions = [];
      savePortfolio();
      renderPortfolio();
    });
  }

  if (portfolioForm) {
    const goalSelect = document.querySelector('#portfolio-goal');
    const customGoalField = document.querySelector('#portfolio-custom-goal-field');
    const customGoalInput = document.querySelector('#portfolio-custom-goal');
    const updateCustomGoalField = () => {
      const isCustom = goalSelect.value === 'other';
      customGoalField.hidden = !isCustom;
      customGoalInput.required = isCustom;
      if (!isCustom) customGoalInput.value = '';
    };
    goalSelect.addEventListener('change', updateCustomGoalField);
    updateCustomGoalField();
    document.querySelector('#portfolio-asset').addEventListener('change', (event) => {
      const asset = event.target.value;
      const unit = portfolioAssetUnits[asset];
      document.querySelector('#portfolio-quantity-label').textContent = `Осы сомаға алынатын ${unit.unit} саны`;
      const currency = getAssetCurrencyLabel(asset);
      document.querySelector('#portfolio-market-price-label').textContent = `Соңғы нарық бағасы, ${currency} / ${unit.priceUnit}`;
      document.querySelector('#portfolio-market-price').value = '';
      document.querySelector('#portfolio-quantity').value = '';
      setPortfolioStatus(`${portfolioAssets[asset]} үшін соңғы көрген баға мен сатып алған саныңызды енгізіңіз.`);
    });
  }

  const portfolioFxInput = document.querySelector('#portfolio-fx-rate');
  portfolioFxInput.addEventListener('change', () => {
    const rate = Number(portfolioFxInput.value);
    if (!portfolioFxInput.value) {
      usdKztRate = null;
      document.querySelector('#portfolio-fx-status').textContent = 'Теңгедегі есептер үшін USD/KZT бағамын қолмен енгізіңіз.';
    } else if (!Number.isFinite(rate) || rate < 1 || rate > 1000000) {
      document.querySelector('#portfolio-fx-status').textContent = 'Бағам 1 мен 1 000 000 аралығында болуы керек.';
      return;
    } else {
      usdKztRate = rate;
      document.querySelector('#portfolio-fx-status').textContent = 'USD/KZT бағамы осы браузерде сақталды.';
    }

    try {
      if (Number.isFinite(usdKztRate) && usdKztRate > 0) {
        window.localStorage.setItem(getUserStorageKey(portfolioFxStorageKey), String(usdKztRate));
      } else {
        window.localStorage.removeItem(getUserStorageKey(portfolioFxStorageKey));
      }
    } catch (error) {
      setPortfolioStatus(`USD/KZT бағамын сақтау мүмкін болмады: ${error.message}`, true);
    }
    renderPortfolio();
    renderGoals();
    renderDashboard();
  });

  if (compoundForm) {
    compoundForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!compoundForm.reportValidity()) return;
      updateCompoundInterest();
    });
    compoundForm.querySelectorAll('input').forEach((input) => {
      input.addEventListener('input', updateCompoundInterest);
    });
    compoundUsePortfolioButton.addEventListener('click', () => {
      const totalInvested = portfolioPositions.reduce((sum, position) => sum + getPositionInvested(position), 0);
      document.querySelector('#compound-initial').value = String(Math.round(totalInvested));
      updateCompoundInterest();
    });
    compoundHistoricalButton.addEventListener('click', () => {
      calculateHistoricalCompound().catch((error) => {
        document.querySelector('#compound-error').textContent = error.message;
        document.querySelector('#compound-error').hidden = false;
        document.querySelector('#compound-historical-status').textContent = 'Нақты тарихи есеп орындалмады.';
      });
    });
    updateCompoundInterest();
  }

  document.querySelector('#welcome-start').addEventListener('click', () => showWelcomeStep('questions'));
  document.querySelector('#welcome-back-intro').addEventListener('click', () => showWelcomeStep('intro'));
  document.querySelector('#welcome-back-questions').addEventListener('click', () => showWelcomeStep('questions'));
  document.querySelector('#welcome-login').addEventListener('click', openSignup);
  document.querySelector('#registration-login').addEventListener('click', openSignup);
  document.querySelector('#login-register').addEventListener('click', () => {
    signupDialog.close();
    welcomeScreen.hidden = false;
    showWelcomeStep('questions');
  });
  document.querySelector('#interest-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    registrationError.hidden = true;
    welcomeError.hidden = true;
    showWelcomeStep('register');
    document.querySelector('#registration-name').focus({ preventScroll: true });
  });

  registrationForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    registrationError.hidden = true;
    if (!registrationForm.reportValidity()) return;
    const submit = document.querySelector('#registration-submit');
    submit.disabled = true;
    try {
      const user = await createLocalAccount({
        name: document.querySelector('#registration-name').value.trim(),
        username: document.querySelector('#registration-username').value.trim(),
        password: document.querySelector('#registration-password').value,
        interest: document.querySelector('#signup-interest').value,
        plan: document.querySelector('#signup-plan').value.trim(),
        role: document.querySelector('input[name="account-role"]:checked')?.value || 'student'
      });
      registrationForm.reset();
      document.querySelector('#interest-form').reset();
      showAuthenticatedUser(user);
    } catch (error) {
      registrationError.textContent = error.message;
      registrationError.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });

  signupOpenButton.addEventListener('click', openSignup);
  document.querySelector('#signup-close').addEventListener('click', () => signupDialog.close());
  signupDialog.addEventListener('click', (event) => {
    if (event.target === signupDialog) signupDialog.close();
  });

  signupForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    signupError.hidden = true;
    if (!signupForm.reportValidity()) return;
    const submit = document.querySelector('#login-submit');
    submit.disabled = true;
    try {
      const user = await loginLocalAccount(
        document.querySelector('#login-username').value,
        document.querySelector('#login-password').value
      );
      signupForm.reset();
      signupDialog.close();
      showAuthenticatedUser(user);
    } catch (error) {
      signupError.textContent = error.message;
      signupError.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });

  accountLogoutButton.addEventListener('click', async () => {
    accountLogoutButton.disabled = true;
    try {
      window.localStorage.removeItem(localSessionKey);
      if (cloud()) cloud().signOut();
      cloudProfile = null;
      localProfile = null;
      document.body.classList.remove('role-teacher', 'role-adult');
      loadedUserStorageKey = null;
      appShell.hidden = true;
      welcomeScreen.hidden = false;
      showWelcomeStep('intro');
    } catch (error) {
      welcomeError.textContent = `Аккаунттан шығу мүмкін болмады: ${error.message}`;
      welcomeError.hidden = false;
    } finally {
      accountLogoutButton.disabled = false;
    }
  });

  // ===================== Бұлт: синхрондау, сыныптар, мұғалім тақтасы =====================
  let cloudProfile = null;
  let cloudPushTimer = null;
  const cloud = () => window.FinPathCloud;

  function readJsonKey(key) {
    try {
      return JSON.parse(window.localStorage.getItem(key) || 'null');
    } catch {
      return null;
    }
  }

  function collectCloudSnapshot() {
    const daily = readJsonKey(`finpath-daily-course-v1:${localProfile.username}`) || {};
    const gameBest = readJsonKey('finpath-budget-game-best');
    return {
      xp: academyTotalXp(),
      modules_done: investmentLessons.filter((lesson) => academyLesson(lesson.id).passed).length,
      stars: investmentLessons.reduce((sum, lesson) => sum + academyStars(academyLesson(lesson.id).best), 0),
      daily_done: Object.values(daily).filter((entry) => entry && entry.passed).length,
      game_best: gameBest && Number.isFinite(gameBest.score) ? gameBest.score : null,
      data: {
        academy: academyState,
        daily,
        gameBest,
        notebook: readJsonKey(getUserStorageKey(investmentNotebookKey))
      }
    };
  }

  function scheduleCloudPush() {
    if (!localProfile || !cloud() || !cloud().isConnectedAs(localProfile && localProfile.username)) return;
    window.clearTimeout(cloudPushTimer);
    cloudPushTimer = window.setTimeout(() => {
      cloud().pushProgress(collectCloudSnapshot()).catch(() => {});
    }, 1500);
  }
  document.addEventListener('finpath:progress-changed', scheduleCloudPush);

  async function syncFromCloud() {
    if (!localProfile || !cloud() || !cloud().isConnectedAs(localProfile && localProfile.username)) return;
    try {
      cloudProfile = await cloud().profile();
      if (cloudProfile) {
        const wantTeacher = accountRole() === 'teacher';
        if (wantTeacher !== (cloudProfile.role === 'teacher')) {
          await cloud().updateProfile({ role: wantTeacher ? 'teacher' : 'student' });
          cloudProfile = await cloud().profile();
        }
      }
      const remote = await cloud().pullProgress();
      const localXp = academyTotalXp();
      if (remote && remote.data && remote.xp > localXp) {
        // Бұлттағы прогресс жаңарақ: оны осы құрылғыға жазамыз.
        const { academy, daily, gameBest, notebook } = remote.data;
        if (academy) window.localStorage.setItem(getUserStorageKey(academyStateKey), JSON.stringify(academy));
        if (daily) window.localStorage.setItem(`finpath-daily-course-v1:${localProfile.username}`, JSON.stringify(daily));
        if (gameBest) window.localStorage.setItem('finpath-budget-game-best', JSON.stringify(gameBest));
        if (notebook) window.localStorage.setItem(getUserStorageKey(investmentNotebookKey), JSON.stringify(notebook));
        loadedUserStorageKey = null;
        initializeUserData();
      } else {
        await cloud().pushProgress(collectCloudSnapshot());
      }
    } catch {
      // Желі болмаса, сайт жергілікті режимде жұмыс істей береді.
    }
    renderClassSection();
    renderTeacherPanel();
    renderStudentMessages();
  }

  async function connectCloud(username, password, displayName, { throwErrors = false } = {}) {
    if (!cloud()) return;
    try {
      await cloud().connect(username, password, displayName);
    } catch (error) {
      if (throwErrors) throw error;
      return;
    }
    await syncFromCloud();
  }

  // Осы браузерде аккаунт жоқ болса, оны бұлттан қалпына келтіреміз.
  async function restoreAccountFromCloud(username, password) {
    if (!cloud()) return null;
    try {
      await cloud().signIn(username, password);
    } catch {
      return null;
    }
    const remoteProfile = await cloud().profile();
    if (!remoteProfile) return null;
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const account = {
      username,
      name: remoteProfile.display_name,
      interest: '',
      role: remoteProfile.role === 'teacher' ? 'teacher' : 'student',
      plan: '',
      salt: bytesToHex(salt),
      iterations: PASSWORD_ITERATIONS,
      passwordHash: bytesToHex(await hashLocalPassword(password, salt, PASSWORD_ITERATIONS)),
      createdAt: remoteProfile.created_at
    };
    const accounts = getLocalAccounts().filter((item) => item.username !== username);
    accounts.push(account);
    window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
    startLocalSession(username);
    window.setTimeout(syncFromCloud, 0);
    return account;
  }

  function cloudDate(value) {
    if (!value) return '—';
    const date = new Date(value);
    const minutes = Math.round((Date.now() - date.getTime()) / 60000);
    if (minutes < 60) return `${Math.max(1, minutes)} мин бұрын`;
    if (minutes < 1440) return `${Math.round(minutes / 60)} сағ бұрын`;
    return `${Math.round(minutes / 1440)} күн бұрын`;
  }

  function accountRole() {
    if (!localProfile) return 'student';
    if (['student', 'teacher', 'adult'].includes(localProfile.role)) return localProfile.role;
    return cloudProfile && cloudProfile.role === 'teacher' ? 'teacher' : 'student';
  }

  function saveAccountRole(role) {
    const accounts = getLocalAccounts();
    const account = accounts.find((item) => item.username === localProfile.username);
    if (account) {
      account.role = role;
      window.localStorage.setItem(localAccountsKey, JSON.stringify(accounts));
    }
    localProfile.role = role;
  }

  document.querySelector('#profile-role').addEventListener('change', async (event) => {
    saveAccountRole(event.target.value);
    applyRoleLayout();
    if (cloud() && cloud().isConnectedAs(localProfile.username)) {
      await cloud().updateProfile({ role: event.target.value === 'teacher' ? 'teacher' : 'student' }).catch(() => {});
      cloudProfile = await cloud().profile().catch(() => cloudProfile);
    }
    renderClassSection();
    renderTeacherPanel();
  });

  function renderClassSection() {
    const box = document.querySelector('#pf-class');
    if (!box || !localProfile) return;
    document.querySelector('#profile-role').value = accountRole();
    if (accountRole() === 'adult') {
      box.replaceChildren(acEl('p', {}, 'Сіз ересек пайдаланушысыз: сыныпқа қосылу қажет емес. Барлық сабақ пен құрал сізге ашық. Рөлді жоғарыдағы «Аккаунт ақпараты» бөлімінен өзгертуге болады.'));
      return;
    }
    if (!cloud() || !cloud().isConnectedAs(localProfile && localProfile.username) || !cloudProfile) {
      // Құпиясөз енгізілмеген (бет жаңартылған немесе ескі аккаунт): осы жерден бұлтқа қосыламыз.
      const passwordInput = acEl('input', { type: 'password', autocomplete: 'current-password', maxlength: '128', required: true });
      const connectStatus = acEl('p', { class: 'profile-status', role: 'status' });
      box.replaceChildren(
        acEl('p', {}, 'Сыныпқа қосылу және прогресті басқа құрылғыда көру үшін аккаунтыңызды бұлтқа қосыңыз. Ол үшін құпиясөзіңізді бір рет енгізіңіз.'),
        acEl('form', { class: 'pf-class-form', onsubmit: async (event) => {
          event.preventDefault();
          connectStatus.classList.remove('is-error');
          connectStatus.textContent = 'Қосылып жатыр...';
          try {
            const accounts = getLocalAccounts();
            const account = accounts.find((item) => item.username === localProfile.username);
            const iterations = Number.isInteger(account?.iterations) ? account.iterations : LEGACY_PASSWORD_ITERATIONS;
            const hash = account ? await hashLocalPassword(passwordInput.value, hexToBytes(account.salt), iterations) : null;
            if (!account || !constantTimeEqual(hash, hexToBytes(account.passwordHash))) throw new Error('Құпиясөз қате.');
            await connectCloud(localProfile.username, passwordInput.value, localProfile.name, { throwErrors: true });
            passwordInput.value = '';
            if (!cloudProfile) throw new Error('Бұлттан жауап келмеді.');
          } catch (error) {
            connectStatus.textContent = /already|registered/i.test(error.message)
              ? 'Бұл логин бұлтта басқа құпиясөзбен тіркелген. Басқа логинмен жаңа аккаунт ашыңыз.'
              : `Қосылу мүмкін болмады: ${error.message}`;
            connectStatus.classList.add('is-error');
          }
        } },
        acEl('label', { class: 'research-field' }, acEl('span', {}, 'Құпиясөз'), passwordInput),
        acEl('button', { type: 'submit', class: 'recalculate-button' }, 'Бұлтқа қосылу')),
        connectStatus);
      return;
    }
    const status = acEl('p', { class: 'profile-status', role: 'status' });
    if (accountRole() === 'teacher') {
      box.replaceChildren(
        acEl('p', {}, 'Сіз мұғалім ретінде тіркелдіңіз. Сыныптарыңыз бен оқушыларыңыздың прогресі басты бетте көрсетіледі.'),
        acEl('button', { type: 'button', class: 'recalculate-button', 'data-open-page': 'home', onclick: () => activateAssistantTab('home') }, 'Мұғалім тақтасын ашу'));
      return;
    }
    const input = acEl('input', { id: 'pf-class-code', type: 'text', maxlength: '6', autocomplete: 'off', placeholder: 'ABC123' });
    const list = acEl('ul', { class: 'pf-class-list' });
    cloud().myClasses().then((classes) => {
      list.replaceChildren(...(classes.length ? classes.map((item) => acEl('li', {},
        acEl('strong', {}, item.name),
        acEl('button', { type: 'button', class: 'pf-link-dark', onclick: async () => {
          await cloud().leaveClass(item.id).catch(() => {});
          renderClassSection();
        } }, 'Сыныптан шығу'))) : [acEl('li', { class: 'pf-class-empty' }, 'Әзірге ешбір сыныпқа қосылмағансыз.')]));
    }).catch(() => {});
    box.replaceChildren(
      acEl('form', { class: 'pf-class-form', onsubmit: async (event) => {
        event.preventDefault();
        status.classList.remove('is-error', 'is-success');
        try {
          const joined = await cloud().joinClass(input.value);
          if (!joined || !joined.id) throw new Error('табылмады');
          status.textContent = `«${joined.name}» сыныбына қосылдыңыз.`;
          status.classList.add('is-success');
          input.value = '';
          await cloud().pushProgress(collectCloudSnapshot());
          renderClassSection();
        } catch (error) {
          status.textContent = /табылмады/.test(error.message) ? 'Сынып коды табылмады. Кодты мұғалімнен тексеріңіз.' : `Қосылу мүмкін болмады: ${error.message}`;
          status.classList.add('is-error');
        }
      } },
      acEl('label', { class: 'research-field' }, acEl('span', {}, 'Мұғалім берген сынып коды'), input),
      acEl('button', { type: 'submit', class: 'recalculate-button' }, 'Сыныпқа қосылу')),
      status,
      list);
  }

  // ---------- Мұғалім кабинеті ----------
  let teacherSelectedClass = null;
  let teacherSelectedStudent = null;
  const DAILY_TITLES = ['Бюджет', 'Банк және карта', 'Несие', 'Салық және зейнетақы', 'Сақтандыру', 'Алаяқтық'];
  const DAY_MS = 24 * 60 * 60 * 1000;

  function applyRoleLayout() {
    document.body.classList.toggle('role-teacher', Boolean(localProfile) && accountRole() === 'teacher');
    document.body.classList.toggle('role-adult', Boolean(localProfile) && accountRole() === 'adult');
  }

  function studentSnapshot(row) {
    const student = row.student || {};
    const progress = (Array.isArray(student.progress) ? student.progress[0] : student.progress) || {};
    const data = progress.data || {};
    const lessons = (data.academy && data.academy.lessons) || {};
    return { student, progress, lessons, daily: data.daily || {}, lastActive: progress.updated_at || row.joined_at };
  }

  // Ережелерге негізделген талдау: оқушының сайттағы әрекеттерінен шығады.
  function studentInsights(snap) {
    const insights = [];
    const { progress, lessons } = snap;
    const idle = snap.lastActive ? (Date.now() - new Date(snap.lastActive).getTime()) / DAY_MS : 0;
    if (!progress.xp) insights.push({ level: 'warn', text: 'Әлі оқуды бастамаған' });
    else if (idle >= 7) insights.push({ level: 'warn', text: `${Math.floor(idle)} күннен бері белсенділік жоқ` });
    investmentLessons.forEach((lesson, index) => {
      const item = lessons[lesson.id];
      if (!item) return;
      if (!item.passed && item.best > 0 && item.best < ACADEMY_PASS_SCORE) {
        insights.push({ level: 'warn', text: `${index + 1}-модуль квизінде қиналып жүр (ең жақсысы ${item.best}/5)` });
      } else if (!item.passed && item.watched > 0 && item.watched < ACADEMY_VIDEO_REQUIRED) {
        insights.push({ level: 'info', text: `${index + 1}-модуль видеосын ${Math.round(item.watched * 100)}% көріп тоқтаған` });
      }
    });
    if ((progress.modules_done || 0) >= 7) insights.push({ level: 'good', text: 'Инвестиция курсын толық аяқтады' });
    else if ((progress.stars || 0) >= 12) insights.push({ level: 'good', text: 'Квиздерді жоғары нәтижемен тапсырып жүр' });
    if ((progress.daily_done || 0) >= 6) insights.push({ level: 'good', text: '«Күнделікті қаржы» курсын аяқтады' });
    return insights;
  }

  function classInsights(snaps) {
    const result = [];
    if (!snaps.length) return result;
    const inactive = snaps.filter((snap) => !snap.progress.xp || (Date.now() - new Date(snap.lastActive).getTime()) / DAY_MS >= 7).length;
    if (inactive) result.push({ level: 'warn', text: `${inactive} оқушы бір аптадан бері оқымаған немесе әлі бастамаған` });
    let hardest = null;
    investmentLessons.forEach((lesson, index) => {
      const struggling = snaps.filter((snap) => {
        const item = snap.lessons[lesson.id];
        return item && !item.passed && item.best > 0 && item.best < ACADEMY_PASS_SCORE;
      }).length;
      if (struggling && (!hardest || struggling > hardest.count)) hardest = { index, count: struggling, title: lesson.title };
    });
    if (hardest) result.push({ level: 'warn', text: `${hardest.index + 1}-модуль («${hardest.title}») ең қиын: ${hardest.count} оқушы квизден өте алмай жүр. Сабақта бірге талдаған дұрыс.` });
    const leaders = snaps.filter((snap) => (snap.progress.modules_done || 0) >= 5).length;
    if (leaders) result.push({ level: 'good', text: `${leaders} оқушы курстың көп бөлігін өтті: оларды көмекші ретінде тартуға болады` });
    if (!result.length) result.push({ level: 'good', text: 'Сынып біркелкі алға жылжып келеді' });
    return result;
  }

  const insightList = (items) => acEl('ul', { class: 'tp-insights' }, items.map((item) => acEl('li', { class: `is-${item.level}` }, item.text)));

  function moduleDistribution(snaps) {
    const counts = Array.from({ length: investmentLessons.length + 1 }, () => 0);
    snaps.forEach((snap) => { counts[Math.min(snap.progress.modules_done || 0, investmentLessons.length)] += 1; });
    const max = Math.max(1, ...counts);
    return acEl('div', { class: 'tp-dist', role: 'img', 'aria-label': 'Аяқталған модульдер бойынша оқушылар саны' },
      counts.map((count, done) => acEl('div', { class: 'tp-dist-col' },
        acEl('span', { class: 'tp-dist-val' }, String(count)),
        acEl('i', { style: `height:${(count / max) * 100}%` }),
        acEl('small', {}, String(done)))));
  }

  async function renderStudentDetail(container, snap, classId) {
    const { student, progress, lessons, daily } = snap;
    const moduleRows = investmentLessons.map((lesson, index) => {
      const item = lessons[lesson.id] || {};
      const status = item.passed ? 'Өтті' : item.best ? 'Квизде' : item.theory ? 'Теорияда' : item.watched ? 'Видеода' : '—';
      return acEl('tr', {},
        acEl('th', { scope: 'row' }, `${index + 1}. ${lesson.title}`),
        acEl('td', {}, item.watched ? `${Math.round(item.watched * 100)}%` : '—'),
        acEl('td', {}, item.theory ? '✓' : '—'),
        acEl('td', {}, item.best ? `${item.best}/5` : '—'),
        acEl('td', { class: item.passed ? 'tp-ok' : '' }, status));
    });
    const messageInput = acEl('textarea', { rows: '3', maxlength: '1000', placeholder: 'Мысалы: 3-модульдің теориясын қайта оқып шық, сосын квизді тапсыр.', 'aria-label': 'Хабар мәтіні' });
    const messageStatus = acEl('p', { class: 'profile-status', role: 'status' });
    const history = acEl('ul', { class: 'tp-messages' });
    const loadHistory = async () => {
      const items = await cloud().sentMessages(student.id).catch(() => null);
      if (!items) {
        history.replaceChildren(acEl('li', { class: 'tp-empty' }, 'Хабарлар қолжетімсіз: Supabase-те migration-002 іске қосылуы керек.'));
        return;
      }
      history.replaceChildren(...(items.length ? items.map((item) => acEl('li', {},
        acEl('p', {}, item.body),
        acEl('small', {}, `${cloudDate(item.created_at)} · ${item.read_at ? 'оқылды' : 'әлі оқылмаған'}`))) : [acEl('li', { class: 'tp-empty' }, 'Әзірге хабар жіберілмеген.')]));
    };
    container.replaceChildren(
      acEl('div', { class: 'tp-detail-head' },
        acEl('h3', {}, student.display_name || student.username),
        acEl('button', { type: 'button', class: 'pf-link-dark', onclick: () => { teacherSelectedStudent = null; container.replaceChildren(); container.hidden = true; } }, 'Жабу ×')),
      insightList(studentInsights(snap).length ? studentInsights(snap) : [{ level: 'good', text: 'Ерекше белгі жоқ, қалыпты оқып жүр' }]),
      acEl('div', { class: 'tp-table-wrap' }, acEl('table', { class: 'tp-table' },
        acEl('thead', {}, acEl('tr', {}, ['Инвестиция модулі', 'Видео', 'Теория', 'Квиз', 'Күйі'].map((title) => acEl('th', { scope: 'col' }, title)))),
        acEl('tbody', {}, moduleRows))),
      acEl('div', { class: 'tp-daily' }, DAILY_TITLES.map((title, index) => {
        const item = daily[index] || {};
        return acEl('span', { class: item.passed ? 'is-done' : '' }, `${title}: ${item.best ? `${item.best}/5` : '—'}`);
      })),
      acEl('p', { class: 'tp-meta' }, `Бюджет ойыны: ${progress.game_best == null ? 'ойнамаған' : `${progress.game_best}/100`} · XP: ${progress.xp || 0} · Соңғы белсенділік: ${cloudDate(snap.lastActive)}`),
      acEl('form', { class: 'tp-message-form', onsubmit: async (event) => {
        event.preventDefault();
        const body = messageInput.value.trim();
        if (!body) return;
        messageStatus.classList.remove('is-error', 'is-success');
        try {
          await cloud().sendMessage(classId, student.id, body);
          messageInput.value = '';
          messageStatus.textContent = 'Хабар жіберілді.';
          messageStatus.classList.add('is-success');
          loadHistory();
        } catch (error) {
          messageStatus.textContent = `Жіберу мүмкін болмады: ${error.message}`;
          messageStatus.classList.add('is-error');
        }
      } }, acEl('h4', {}, 'Оқушыға хабар жазу'), messageInput, acEl('button', { type: 'submit', class: 'recalculate-button' }, 'Жіберу')),
      messageStatus,
      history);
    container.hidden = false;
    loadHistory();
  }

  async function renderTeacherPanel() {
    const panel = document.querySelector('#teacher-panel');
    if (!panel) return;
    applyRoleLayout();
    const isTeacher = Boolean(localProfile && accountRole() === 'teacher' && cloudProfile && cloudProfile.role === 'teacher' && cloud() && cloud().isConnectedAs(localProfile && localProfile.username));
    panel.hidden = !(localProfile && accountRole() === 'teacher');
    if (!localProfile || accountRole() !== 'teacher') return;
    if (!isTeacher) {
      panel.replaceChildren(acEl('h2', {}, 'Сыныптар'), acEl('p', { class: 'tp-empty' }, 'Сыныптарды көру үшін аккаунтты бұлтқа қосыңыз: Профиль → Сынып бөлімінде құпиясөзді енгізіңіз.'));
      return;
    }
    let classes = [];
    try {
      classes = (await cloud().myClasses()).filter((item) => item.teacher_id === cloud().userId());
    } catch {
      panel.replaceChildren(acEl('p', {}, 'Сыныптарды жүктеу мүмкін болмады. Интернетті тексеріңіз.'));
      return;
    }
    if (!teacherSelectedClass || !classes.some((item) => item.id === teacherSelectedClass)) teacherSelectedClass = classes[0] ? classes[0].id : null;
    const nameInput = acEl('input', { type: 'text', maxlength: '60', placeholder: 'Мысалы, 9 «А» сыныбы', required: true, 'aria-label': 'Сынып атауы' });
    const head = acEl('div', { class: 'tp-head' },
      acEl('h2', {}, 'Сыныптар'),
      acEl('form', { class: 'tp-create', onsubmit: async (event) => {
        event.preventDefault();
        if (!nameInput.value.trim()) return;
        const created = await cloud().createClass(nameInput.value.trim()).catch(() => null);
        if (created) teacherSelectedClass = created.id;
        renderTeacherPanel();
      } }, nameInput, acEl('button', { type: 'submit', class: 'recalculate-button' }, 'Сынып ашу')));
    if (!classes.length) {
      panel.replaceChildren(head, acEl('p', { class: 'tp-empty' }, 'Алғашқы сыныбыңызды ашыңыз. Әр сыныпқа код беріледі, оқушылар оны профильде енгізіп қосылады.'));
      return;
    }
    const current = classes.find((item) => item.id === teacherSelectedClass);
    const rows = await cloud().roster(current.id).catch(() => []);
    const snaps = rows.map(studentSnapshot);
    const avg = (pick) => (snaps.length ? Math.round(snaps.reduce((sum, snap) => sum + (pick(snap) || 0), 0) / snaps.length) : 0);
    const active7 = snaps.filter((snap) => snap.progress.xp && (Date.now() - new Date(snap.lastActive).getTime()) < 7 * DAY_MS).length;
    const finished = snaps.filter((snap) => (snap.progress.modules_done || 0) >= investmentLessons.length).length;
    const stat = (value, label) => acEl('div', { class: 'tp-stat' }, acEl('strong', {}, value), acEl('small', {}, label));
    const detail = acEl('div', { class: 'tp-detail', hidden: true });
    const table = acEl('table', { class: 'tp-table tp-roster' },
      acEl('thead', {}, acEl('tr', {}, ['Оқушы', 'XP', 'Инвестиция', 'Күнделікті қаржы', 'Ойын', 'Белсенділік', 'Белгі'].map((title) => acEl('th', { scope: 'col' }, title)))),
      acEl('tbody', {}, snaps.length ? snaps.map((snap) => {
        const flags = studentInsights(snap);
        const worst = flags.find((item) => item.level === 'warn') || flags.find((item) => item.level === 'good');
        const open = () => { teacherSelectedStudent = snap.student.id; renderStudentDetail(detail, snap, current.id); detail.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        return acEl('tr', { class: 'tp-row', tabindex: '0', onclick: open, onkeydown: (event) => { if (event.key === 'Enter') open(); } },
          acEl('th', { scope: 'row' }, acEl('strong', {}, snap.student.display_name || '—'), acEl('small', {}, `@${snap.student.username || ''}`)),
          acEl('td', {}, String(snap.progress.xp || 0)),
          acEl('td', {}, acEl('span', { class: 'tp-bar' }, acEl('i', { style: `width:${((snap.progress.modules_done || 0) / 7) * 100}%` })), ` ${snap.progress.modules_done || 0}/7`),
          acEl('td', {}, `${snap.progress.daily_done || 0}/6`),
          acEl('td', {}, snap.progress.game_best == null ? '—' : `${snap.progress.game_best}`),
          acEl('td', {}, cloudDate(snap.lastActive)),
          acEl('td', {}, worst ? acEl('span', { class: `tp-flag is-${worst.level}` }, worst.text) : ''));
      }) : [acEl('tr', {}, acEl('td', { colspan: '7', class: 'tp-empty' }, 'Әзірге оқушы жоқ. Жоғарыдағы кодты оқушыларға беріңіз.'))]));

    panel.replaceChildren(head,
      acEl('div', { class: 'tp-tabs' }, classes.map((item) => acEl('button', {
        type: 'button', class: `tp-tab${item.id === teacherSelectedClass ? ' active' : ''}`,
        onclick: () => { teacherSelectedClass = item.id; teacherSelectedStudent = null; renderTeacherPanel(); }
      }, item.name))),
      acEl('div', { class: 'tp-code' },
        acEl('span', {}, 'Сынып коды:'), acEl('strong', {}, current.code),
        acEl('button', { type: 'button', class: 'pf-link-dark', onclick: () => navigator.clipboard?.writeText(current.code) }, 'Көшіру'),
        acEl('button', { type: 'button', class: 'pf-link-dark tp-refresh', onclick: () => renderTeacherPanel() }, 'Жаңарту')),
      acEl('div', { class: 'tp-stats' },
        stat(String(snaps.length), 'оқушы'),
        stat(String(avg((snap) => snap.progress.xp)), 'орташа XP'),
        stat(`${avg((snap) => snap.progress.modules_done)}/7`, 'орташа модуль'),
        stat(`${active7}/${snaps.length}`, 'осы аптада белсенді'),
        stat(String(finished), 'курсты аяқтады')),
      acEl('div', { class: 'tp-overview' },
        acEl('section', {}, acEl('h3', {}, 'Сынып бойынша талдау'), insightList(classInsights(snaps))),
        acEl('section', {}, acEl('h3', {}, 'Аяқталған модульдер (оқушы саны)'), moduleDistribution(snaps))),
      acEl('h3', { class: 'tp-sub' }, 'Оқушылар'),
      acEl('p', { class: 'tp-hint' }, 'Толық прогресті көру және хабар жазу үшін оқушыны басыңыз.'),
      acEl('div', { class: 'tp-table-wrap' }, table),
      detail);
    if (teacherSelectedStudent) {
      const snap = snaps.find((item) => item.student.id === teacherSelectedStudent);
      if (snap) renderStudentDetail(detail, snap, current.id);
    }
  }

  // Оқушының басты бетіндегі мұғалім хабарлары.
  async function renderStudentMessages() {
    const box = document.querySelector('#student-messages');
    if (!box) return;
    box.hidden = true;
    if (!localProfile || accountRole() === 'teacher' || !cloud() || !cloud().isConnectedAs(localProfile.username)) return;
    const items = await cloud().inbox().catch(() => []);
    if (!items.length) return;
    box.replaceChildren(acEl('h2', {}, 'Мұғалімнен хабарлар'),
      acEl('ul', { class: 'tp-messages' }, items.slice(0, 5).map((item) => acEl('li', { class: item.read_at ? '' : 'is-new' },
        acEl('p', {}, item.body), acEl('small', {}, `${cloudDate(item.created_at)}${item.read_at ? '' : ' · жаңа'}`)))));
    box.hidden = false;
    items.filter((item) => !item.read_at).forEach((item) => cloud().markRead(item.id).catch(() => {}));
  }

  // Калькулятордың нәтиже тақталары мен графигі нақты сан шыққанда ғана көрінеді.
  document.querySelectorAll('.learning-results, .monte-carlo-stats, .compound-results').forEach((group) => {
    const card = group.closest('.learning-simulator, .monte-carlo-card, .compound-panel');
    if (!card) return;
    const sync = () => card.classList.toggle('has-result', [...group.querySelectorAll('strong')]
      .some((value) => value.textContent.trim() && value.textContent.trim() !== '—'));
    new MutationObserver(sync).observe(group, { subtree: true, childList: true, characterData: true });
    sync();
  });

  restoreSession();

  if (researchForm) {
    researchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!researchForm.reportValidity()) return;
      try {
        updateResearch().catch((error) => {
          document.querySelector('#goal-impact-text').textContent = error.message;
        });
      } catch (error) {
        document.querySelector('#goal-impact-text').textContent = error.message;
      }
    });

    updateResearch().catch((error) => {
      document.querySelector('#goal-impact-text').textContent = error.message;
    });
  }

  if (assetSelect) {
    assetSelect.addEventListener('change', () => {
      try {
        updateResearch().catch((error) => {
          document.querySelector('#goal-impact-text').textContent = error.message;
        });
      } catch (error) {
        document.querySelector('#goal-impact-text').textContent = error.message;
      }
    });
  }

  if (monteCarloButton) {
    monteCarloButton.addEventListener('click', () => {
      try {
        if (!document.querySelector('#mc-return').checkValidity() || !document.querySelector('#mc-volatility').checkValidity()) {
          throw new Error('Кіріс болжамы мен құбылмалылық мәндерін тексеріңіз.');
        }
        calculateGoalProbability();
      } catch (error) {
        document.querySelector('#goal-impact-text').textContent = error.message;
      }
    });
  }

  if (fisherForm) {
    fisherForm.addEventListener('submit', (event) => event.preventDefault());
    fisherForm.querySelectorAll('input').forEach((input) => {
      input.addEventListener('input', updateFisherCalculation);
    });
    updateFisherCalculation();
  }

  document.querySelector('#learn-mc-run').addEventListener('click', updateLearningMonteCarlo);
  document.querySelectorAll('#learn-risk-capital, #learn-risk-return, #learn-risk-volatility, #learn-risk-free')
    .forEach((input) => input.addEventListener('input', updateLearningRisk));
  document.querySelectorAll('#learn-fisher-capital, #learn-fisher-nominal, #learn-fisher-inflation, #learn-fisher-years')
    .forEach((input) => input.addEventListener('input', updateLearningFisher));
  updateLearningMonteCarlo();
  updateLearningRisk();
  updateLearningFisher();

  if (tradingViewContainer && chartSizeSmaller && chartSizeLarger && chartSizeValue) {
    const minimumChartHeight = 320;
    const maximumChartHeight = 720;
    const chartHeightStep = 80;
    let chartHeight = Math.round(parseFloat(window.getComputedStyle(tradingViewContainer).height));

    function updateChartSize(change) {
      chartHeight = Math.max(minimumChartHeight, Math.min(maximumChartHeight, chartHeight + change));
      tradingViewContainer.style.setProperty('--tradingview-chart-height', `${chartHeight}px`);
      chartSizeValue.textContent = `${chartHeight} px`;
      chartSizeSmaller.disabled = chartHeight === minimumChartHeight;
      chartSizeLarger.disabled = chartHeight === maximumChartHeight;
    }

    updateChartSize(0);
    chartSizeSmaller.addEventListener('click', () => updateChartSize(-chartHeightStep));
    chartSizeLarger.addEventListener('click', () => updateChartSize(chartHeightStep));
  }

});
