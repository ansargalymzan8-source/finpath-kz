// «Бір ай өмір» — бюджет ойыны. Мәтіндер осы файлдың ішінде үш тілде берілген,
// сондықтан ойын түбірі data-i18n арқылы жалпы аудармадан шығарылған.
(() => {
  'use strict';

  const root = document.querySelector('#budget-game');
  if (!root) return;

  const L = (kk, ru, en) => ({ kk, ru, en });
  const lang = () => (['kk', 'ru', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'kk');
  const tr = (value) => (value && typeof value === 'object' ? value[lang()] : value);
  const money = (value) => `${new Intl.NumberFormat('ru-RU').format(Math.round(value))} ₸`;
  const BEST_KEY = 'finpath-budget-game-best';
  const ic = (name, size = 20) => window.FinPathIcons.icon(name, { size });

  const UI = {
    kicker: L('ҚАРЖЫЛЫҚ САУАТТЫЛЫҚ · ОЙЫН', 'ФИНАНСОВАЯ ГРАМОТНОСТЬ · ИГРА', 'FINANCIAL LITERACY · GAME'),
    title: L('Бір ай өмір', 'Один месяц жизни', 'One Month of Life'),
    lead: L(
      'Айлық табысыңды бөл, ай бойы кездейсоқ оқиғалардан өт және ай соңында нәтижеңді көр: жинай алдың ба, әлде қарызға кірдің бе?',
      'Распредели месячный доход, пройди через случайные события и узнай итог: удалось накопить или пришлось влезть в долги?',
      'Split your monthly income, get through random events, and see the result: did you save money or end up in debt?'
    ),
    back: L('← Академияға қайту', '← Назад в академию', '← Back to academy'),
    chooseRole: L('Кейіпкеріңді таңда', 'Выбери персонажа', 'Choose your character'),
    income: L('Айлық табыс', 'Доход в месяц', 'Monthly income'),
    classCode: L('Сынып коды', 'Код класса', 'Class code'),
    classCodeHint: L(
      'Міндетті емес. Мұғалім бір код берсе, бүкіл сынып бірдей оқиғалармен ойнайды.',
      'Необязательно. Если учитель даст один код, весь класс получит одинаковые события.',
      'Optional. If a teacher shares one code, the whole class gets the same events.'
    ),
    start: L('Бастау', 'Начать', 'Start'),
    best: L('Ең жақсы нәтижең', 'Твой лучший результат', 'Your best score'),
    stepPlan: L('1. Бюджет', '1. Бюджет', '1. Budget'),
    stepMonth: L('2. Ай', '2. Месяц', '2. Month'),
    stepResult: L('3. Қорытынды', '3. Итог', '3. Result'),
    planTitle: L('Табысыңды бөл', 'Распредели доход', 'Split your income'),
    planLead: L(
      'Әр санатқа қанша ақша бөлетініңді таңда. Тамақ пен жолдың шамамен қанша тұратыны көрсетілген: одан аз бөлсең, ай ішінде ақша жетпей қалады.',
      'Реши, сколько денег выделить на каждую категорию. Для еды и проезда указана примерная стоимость: если выделишь меньше, деньги закончатся раньше.',
      'Decide how much goes to each category. Food and transport show their typical cost: plan less and you will run short during the month.'
    ),
    fixed: L('Міндетті төлем', 'Обязательный платёж', 'Fixed payment'),
    usually: L('Әдетте кетеді', 'Обычно уходит', 'Usually costs'),
    unallocated: L('Бөлінбеген ақша', 'Нераспределённые деньги', 'Unallocated money'),
    overBudget: L('Табыстан асып кетті', 'Больше дохода', 'Over your income'),
    unallocatedHint: L(
      'Жоспарсыз қалған ақша оңай жұмсалып кетеді. Оны жинаққа не резервке бөл.',
      'Деньги без плана легко потратить. Отправь их в накопления или резерв.',
      'Money without a plan is easy to spend. Put it into savings or the reserve.'
    ),
    overHint: L(
      'Табысыңнан көп бөлдің. Бір санатты азайт.',
      'Ты распределил больше, чем заработал. Уменьши одну из категорий.',
      'You planned more than you earn. Reduce a category.'
    ),
    rule: L('50/30/20 ережесі', 'Правило 50/30/20', 'The 50/30/20 rule'),
    ruleText: L(
      'Табыстың шамамен 50%-ы қажеттіліктерге, 30%-ы қалауларға, 20%-ы жинаққа.',
      'Примерно 50% дохода на необходимое, 30% на желания, 20% в накопления.',
      'Roughly 50% of income for needs, 30% for wants, 20% for savings.'
    ),
    needs: L('Қажеттілік', 'Необходимое', 'Needs'),
    wants: L('Қалау', 'Желания', 'Wants'),
    savingsShare: L('Жинақ пен резерв', 'Накопления и резерв', 'Savings and reserve'),
    autofill: L('Ереже бойынша толтыру', 'Заполнить по правилу', 'Fill by the rule'),
    reset: L('Тазалау', 'Сбросить', 'Reset'),
    startMonth: L('Айды бастау →', 'Начать месяц →', 'Start the month →'),
    week: L('апта', 'неделя', 'week'),
    weekOf: L('-апта', '-я неделя', ''),
    wallet: L('Бос ақша', 'Свободные деньги', 'Free cash'),
    savings: L('Жинақ', 'Накопления', 'Savings'),
    debt: L('Қарыз', 'Долг', 'Debt'),
    mood: L('Көңіл-күй', 'Настроение', 'Mood'),
    envelopes: L('Бюджет конверттері', 'Конверты бюджета', 'Budget envelopes'),
    weekLog: L('Апта басындағы шығындар', 'Расходы в начале недели', 'Start-of-week costs'),
    choose: L('Не істейсің?', 'Что будешь делать?', 'What will you do?'),
    free: L('Тегін', 'Бесплатно', 'Free'),
    next: L('Жалғастыру →', 'Дальше →', 'Continue →'),
    finish: L('Ай қорытындысын көру →', 'Посмотреть итог месяца →', 'See the month result →'),
    paidFrom: L('Қайдан төленді', 'Откуда оплачено', 'Paid from'),
    gainTo: L('Түсті', 'Поступило', 'Received'),
    debtAdded: L('Қарызға қосылды', 'Добавлено к долгу', 'Added to debt'),
    resultKicker: L('АЙ ҚОРЫТЫНДЫСЫ', 'ИТОГ МЕСЯЦА', 'MONTH RESULT'),
    score: L('ұпай', 'очков', 'points'),
    leftTotal: L('Ай соңында қалған ақша', 'Осталось в конце месяца', 'Left at month end'),
    smartChoices: L('Саналы шешімдер', 'Разумные решения', 'Smart choices'),
    planVsFact: L('Жоспар мен нақты шығын', 'План и фактические расходы', 'Plan vs actual spending'),
    plan: L('Жоспар', 'План', 'Plan'),
    fact: L('Нақты', 'Факт', 'Actual'),
    lessons: L('Осы айдан алатын сабақ', 'Чему учит этот месяц', 'What this month teaches'),
    playAgain: L('Қайта ойнау', 'Сыграть ещё раз', 'Play again'),
    otherRole: L('Басқа кейіпкер', 'Другой персонаж', 'Another character'),
    gameCode: L('Ойын коды', 'Код игры', 'Game code'),
    gameCodeHint: L('Достарың осы кодпен дәл сондай оқиғаларда ойнай алады.', 'С этим кодом друзья получат те же события.', 'Friends can use this code to get the same events.'),
    newRecord: L('Жаңа рекорд!', 'Новый рекорд!', 'New record!'),
    savedMoney: L('Жинақ конверті', 'Конверт накоплений', 'Savings envelope'),
    shortfall: L('жетпеді', 'не хватило', 'short by')
  };

  const CATEGORIES = [
    { id: 'housing', icon: 'home', color: '#7c8cf8', group: 'needs', name: L('Тұрғын үй', 'Жильё', 'Housing') },
    { id: 'food', icon: 'food', color: '#35c48a', group: 'needs', name: L('Тамақ', 'Еда', 'Food') },
    { id: 'transport', icon: 'bus', color: '#f2b544', group: 'needs', name: L('Жол', 'Проезд', 'Transport') },
    { id: 'phone', icon: 'phone', color: '#4cb7e8', group: 'needs', name: L('Байланыс', 'Связь', 'Phone') },
    { id: 'fun', icon: 'ticket', color: '#f0719b', group: 'wants', name: L('Ойын-сауық', 'Развлечения', 'Fun') },
    { id: 'reserve', icon: 'shield', color: '#a782f2', group: 'savings', name: L('Резерв', 'Резерв', 'Reserve'), hint: L('күтпеген шығынға', 'на непредвиденное', 'for surprises') },
    { id: 'savings', icon: 'piggy', color: '#18a66d', group: 'savings', name: L('Жинақ', 'Накопления', 'Savings'), hint: L('өзіңе төле', 'заплати себе', 'pay yourself') }
  ];
  const SOURCE_NAMES = {
    reserve: L('резерв', 'резерв', 'reserve'),
    cash: L('бос ақша', 'свободные деньги', 'free cash'),
    savings: L('жинақ', 'накопления', 'savings')
  };

  const ROLES = [
    {
      id: 'pupil', icon: 'backpack', scale: 0.2, step: 500, income: 30000,
      name: L('Мектеп оқушысы', 'Школьник', 'School student'),
      about: L('Ата-анаң ай сайын қалта ақша береді. Тамақ үйде, бірақ мектепте тамақтану, жол мен байланыс — өзіңнен.', 'Родители дают карманные деньги на месяц. Дома кормят, но обеды в школе, проезд и связь — на тебе.', 'Your parents give you monthly pocket money. Meals at home are covered, but school lunches, transport and phone are on you.'),
      incomeNote: L('қалта ақша', 'карманные деньги', 'pocket money'),
      fixed: { housing: 0 }, min: { food: 9000, transport: 3000, phone: 2500 }
    },
    {
      id: 'student', icon: 'graduation', scale: 0.45, step: 1000, income: 150000,
      name: L('Студент', 'Студент', 'University student'),
      about: L('Шәкіртақы мен кешкі жартылай жұмыс. Жатақханада тұрасың, тамақ пен жолды өзің төлейсің.', 'Стипендия и подработка по вечерам. Живёшь в общежитии, еду и проезд оплачиваешь сам.', 'A scholarship plus an evening part-time job. You live in a dorm and pay for food and transport yourself.'),
      incomeNote: L('шәкіртақы + жұмыс', 'стипендия + подработка', 'scholarship + job'),
      fixed: { housing: 30000 }, min: { food: 45000, transport: 7000, phone: 4000 }
    },
    {
      id: 'worker', icon: 'briefcase', scale: 1, step: 1000, income: 380000,
      name: L('Жас маман', 'Молодой специалист', 'Young professional'),
      about: L('Алғашқы жұмыс, салықтан кейінгі жалақы. Пәтер жалдайсың, коммуналдық төлемдер де өзіңде.', 'Первая работа, зарплата после налогов. Снимаешь квартиру и сам платишь коммунальные услуги.', 'Your first job, take-home pay after tax. You rent a flat and pay the utilities yourself.'),
      incomeNote: L('жалақы', 'зарплата', 'salary'),
      fixed: { housing: 140000 }, min: { food: 80000, transport: 15000, phone: 6000 }
    }
  ];

  // Сомалар «Жас маман» үшін; басқа кейіпкерлерге scale арқылы азайтылады.
  const EVENTS = [
    {
      id: 'phone-broken', icon: 'phone',
      title: L('Телефон экраны сынды', 'Разбился экран телефона', 'Your phone screen cracked'),
      text: L('Телефон қолыңнан түсіп кетті, экранының жартысы жарылды.', 'Телефон выскользнул из рук, половина экрана в трещинах.', 'The phone slipped out of your hand and half the screen is cracked.'),
      choices: [
        { label: L('Шеберханада жөндету', 'Починить в мастерской', 'Repair it at a shop'), cost: 30000, from: 'reserve', mood: 0, smart: true,
          note: L('Резерв дәл осындай күтпеген шығынға керек.', 'Резерв нужен именно для таких неожиданностей.', 'This is exactly what a reserve is for.') },
        { label: L('Арзан қорғаныш шыны жапсыру', 'Наклеить дешёвое стекло', 'Put on a cheap screen protector'), cost: 6000, from: 'reserve', mood: -6, smart: true,
          note: L('Арзан шешім: телефон жұмыс істейді, бірақ экран сынық күйінде қалды.', 'Дешёвое решение: телефон работает, но экран так и остался треснутым.', 'Cheap fix: the phone works, but the screen stays cracked.') },
        { label: L('Жаңасын бөліп төлеуге алу', 'Купить новый в рассрочку', 'Buy a new one in instalments'), cost: 25000, from: 'phone', mood: 10, smart: false,
          note: L('Енді 12 ай бойы әр айда осы төлем болады: келесі айлардың бюджеті алдын ала бос емес.', 'Теперь 12 месяцев подряд будет такой платёж: бюджет следующих месяцев уже занят.', 'Now this payment repeats for 12 months: future budgets are already committed.') }
      ]
    },
    {
      id: 'birthday', icon: 'cake',
      title: L('Досыңның туған күні', 'День рождения друга', "Your friend's birthday"),
      text: L('Жақын досың сенбіде туған күнін тойлайды.', 'Лучший друг празднует день рождения в субботу.', 'Your best friend is celebrating on Saturday.'),
      choices: [
        { label: L('Қымбат сыйлық алу', 'Купить дорогой подарок', 'Buy an expensive gift'), cost: 15000, from: 'fun', mood: 8, smart: null,
          note: L('Досың қуанды, бірақ бұл ойын-сауық конвертінің едәуір бөлігі.', 'Друг рад, но это заметная часть конверта на развлечения.', 'Your friend is happy, but that is a big chunk of your fun envelope.') },
        { label: L('Достармен бірігіп ортақ сыйлық алу', 'Скинуться с друзьями на общий подарок', 'Chip in for a group gift'), cost: 5000, from: 'fun', mood: 10, smart: true,
          note: L('Ақылды шешім: сыйлық жақсы, шығын аз.', 'Умное решение: подарок хороший, расходы небольшие.', 'Smart: a great gift at a small cost.') },
        { label: L('Бармай қалу', 'Не пойти', 'Skip the party'), cost: 0, from: 'fun', mood: -15, smart: false,
          note: L('Ақша үнемделді, бірақ достармен қарым-қатынас та маңызды.', 'Деньги сэкономлены, но отношения с друзьями тоже важны.', 'You saved money, but friendships matter too.') }
      ]
    },
    {
      id: 'sale', icon: 'tag',
      title: L('Үлкен жеңілдік: кроссовка 40% арзан', 'Большая скидка: кроссовки на 40% дешевле', 'Big sale: sneakers 40% off'),
      text: L('Сүйікті дүкенде «тек бүгін» деген жеңілдік басталды.', 'В любимом магазине началась распродажа «только сегодня».', 'Your favourite shop has a "today only" sale.'),
      choices: [
        { label: L('Бірден сатып алу', 'Сразу купить', 'Buy them now'), cost: 35000, from: 'fun', mood: 12, smart: false, impulse: true,
          note: L('Жоспарда болмаған сатып алу. Жеңілдік — ақшаны үнемдеу емес, жұмсау.', 'Незапланированная покупка. Скидка — это не экономия, а трата.', 'An unplanned purchase. A discount is still spending, not saving.') },
        { label: L('Тізімге жазып, келесі айға жоспарлау', 'Записать и запланировать на следующий месяц', 'Write it down and plan it for next month'), cost: 0, from: 'fun', mood: -3, smart: true,
          note: L('48 сағат ережесі импульсивті сатып алудан қорғайды.', 'Правило 48 часов защищает от импульсивных покупок.', 'The 48-hour rule protects you from impulse buys.') }
      ]
    },
    {
      id: 'scam', icon: 'message',
      title: L('Күдікті SMS', 'Подозрительное SMS', 'A suspicious text'),
      text: L('«Банк: картаңыз бұғатталды. Ашу үшін SMS-кодты осы нөмірге жіберіңіз».', '«Банк: ваша карта заблокирована. Для разблокировки отправьте SMS-код на этот номер».', '"Bank: your card is blocked. Send the SMS code to this number to unlock it."'),
      choices: [
        { label: L('Кодты жіберу', 'Отправить код', 'Send the code'), cost: 50000, from: 'savings', mood: -20, smart: false, scam: true,
          note: L('Бұл алаяқтық еді. Банк ешқашан SMS-код сұрамайды.', 'Это были мошенники. Банк никогда не просит SMS-код.', 'It was a scam. A bank never asks for an SMS code.') },
        { label: L('Банктің ресми нөміріне өзім хабарласу', 'Самому позвонить в банк по официальному номеру', 'Call the bank on its official number'), cost: 0, from: 'cash', mood: 2, smart: true,
          note: L('Дұрыс! Банкке тек картаның артындағы ресми нөмір арқылы хабарлас.', 'Верно! Звони в банк только по номеру на обороте карты.', 'Correct! Only contact your bank via the number on the back of your card.') }
      ]
    },
    {
      id: 'sick', icon: 'thermometer',
      title: L('Ауырып қалдың', 'Ты заболел', 'You got sick'),
      text: L('Тұмау тиді, басың ауырып, қызуың көтерілді.', 'Простуда: болит голова и поднялась температура.', 'You caught a cold, with a headache and a fever.'),
      choices: [
        { label: L('Дәріханадан дәрі алу', 'Купить лекарства в аптеке', 'Buy medicine at the pharmacy'), cost: 8000, from: 'reserve', mood: 0, smart: true,
          note: L('Денсаулыққа кететін шығынды резервтен төлеген дұрыс.', 'Расходы на здоровье правильно оплачивать из резерва.', 'Health costs are a good use of the reserve.') },
        { label: L('Ештеңе алмай шыдау', 'Ничего не покупать и терпеть', 'Tough it out without medicine'), cost: 0, from: 'reserve', mood: -12, smart: false,
          note: L('Денсаулықтан үнемдеу кейін қымбатқа түсуі мүмкін.', 'Экономия на здоровье может потом обойтись дороже.', 'Saving on health can cost more later.') }
      ]
    },
    {
      id: 'side-job', icon: 'bulb',
      title: L('Қосымша табыс мүмкіндігі', 'Возможность подработать', 'A chance to earn extra'),
      text: L('Демалыс күндері бір шағын жұмыс ұсынылды: біреуге сабақ түсіндіру немесе шағын тапсырыс.', 'На выходных предложили небольшую работу: помочь с уроками или выполнить заказ.', 'Someone offers a small weekend job: tutoring or a quick gig.'),
      choices: [
        { label: L('Келісу', 'Согласиться', 'Take the job'), gain: 25000, to: 'cash', mood: -5, smart: true,
          note: L('Қосымша табыс — бюджетті кеңейтудің ең сенімді жолы.', 'Дополнительный доход — самый надёжный способ расширить бюджет.', 'Extra income is the most reliable way to grow a budget.') },
        { label: L('Демалуды таңдау', 'Выбрать отдых', 'Rest instead'), gain: 0, to: 'cash', mood: 6, smart: null,
          note: L('Демалыс та керек: шаршап қалмау маңызды.', 'Отдых тоже нужен: важно не выгореть.', 'Rest matters too: burnout is real.') }
      ]
    },
    {
      id: 'late', icon: 'car',
      title: L('Кешігіп барасың', 'Ты опаздываешь', "You're running late"),
      text: L('Автобус кетіп қалды, сабаққа немесе жұмысқа кешігесің.', 'Автобус ушёл, ты опаздываешь на учёбу или работу.', 'You missed the bus and will be late.'),
      choices: [
        { label: L('Такси шақыру', 'Вызвать такси', 'Call a taxi'), cost: 4000, from: 'transport', mood: 2, smart: null,
          note: L('Жол конвертінен тыс шығын. Бір рет болса — қалыпты.', 'Расход сверх конверта на проезд. Один раз — нормально.', 'An extra transport cost. Fine once in a while.') },
        { label: L('Келесі автобусты күту', 'Подождать следующий автобус', 'Wait for the next bus'), cost: 0, from: 'transport', mood: -6, smart: null,
          note: L('Ақша үнемделді, бірақ кешігу салдары болуы мүмкін.', 'Деньги сэкономлены, но опоздание может иметь последствия.', 'You saved money, but being late can have consequences.') }
      ]
    },
    {
      id: 'loan-ad', icon: 'banknote', roles: ['student', 'worker'],
      title: L('«Бірінші несие 0%!»', '«Первый займ под 0%!»', '"First loan at 0%!"'),
      text: L('Телефонға жарнама келді: «5 минутта картаңызға ақша. Анықтама керек емес».', 'Пришла реклама: «Деньги на карту за 5 минут. Без справок».', 'An ad pops up: "Money on your card in 5 minutes. No paperwork."'),
      choices: [
        { label: L('Несие алу', 'Взять займ', 'Take the loan'), gain: 50000, to: 'cash', debt: 60000, mood: 5, smart: false, loan: true,
          note: L('Онлайн-несие тез беріледі, бірақ мерзімі өтсе өсімпұл қосылады. Енді қайтару керек сома өсіп кетті.', 'Онлайн-займ выдают быстро, но при просрочке начисляются пени. Сумма к возврату выросла.', 'Online loans are fast, but late fees pile up. You now owe more than you received.') },
        { label: L('Жарнаманы елемеу', 'Проигнорировать рекламу', 'Ignore the ad'), gain: 0, to: 'cash', mood: 0, smart: true,
          note: L('Дұрыс. Қажеттілік болмаса, қарыз алмау — ең арзан шешім.', 'Верно. Если нет необходимости, не брать в долг — самое дешёвое решение.', 'Right. Not borrowing when you do not need to is the cheapest choice.') }
      ]
    },
    {
      id: 'lend', icon: 'handshake', roles: ['pupil'],
      title: L('Досың қарыз сұрайды', 'Друг просит в долг', 'A friend asks to borrow money'),
      text: L('Сыныптасың: «Келесі аптада қайтарамын, қарызға бере тұршы» дейді.', 'Одноклассник: «Одолжи, верну на следующей неделе».', 'A classmate says: "Lend me some, I\'ll pay you back next week."'),
      choices: [
        { label: L('Қарызға беру', 'Одолжить', 'Lend it'), cost: 25000, from: 'fun', mood: 4, smart: null,
          note: L('Қайтпаса да ренжімейтін соманы ғана қарызға бер.', 'Одалживай только ту сумму, которую не жалко потерять.', 'Only lend what you could afford never to get back.') },
        { label: L('Сыпайы түрде бас тарту', 'Вежливо отказать', 'Politely say no'), cost: 0, from: 'fun', mood: -4, smart: true,
          note: L('«Жоқ» деу де қаржылық дағды.', 'Уметь сказать «нет» — тоже финансовый навык.', 'Saying no is a financial skill too.') }
      ]
    },
    {
      id: 'gift-money', icon: 'gift',
      title: L('Әжең ақша берді', 'Бабушка дала денег', 'Grandma gave you money'),
      text: L('Әжең қонаққа келіп: «Өзіңе бірдеңе ал» деп ақша берді.', 'Бабушка пришла в гости и дала денег: «Купи себе что-нибудь».', 'Grandma visits and gives you money: "Buy yourself something."'),
      choices: [
        { label: L('Жинаққа салу', 'Отложить в накопления', 'Put it into savings'), gain: 10000, to: 'savings', mood: 3, smart: true,
          note: L('Күтпеген табыстың бір бөлігін жинаққа салу — жақсы әдет.', 'Откладывать часть неожиданного дохода — хорошая привычка.', 'Saving unexpected income is a great habit.') },
        { label: L('Бірден ойын-сауыққа жұмсау', 'Сразу потратить на развлечения', 'Spend it on fun right away'), gain: 10000, to: 'fun', mood: 8, smart: null,
          note: L('Қуаныш бар, бірақ ақша тез таусылды.', 'Радость есть, но деньги быстро закончились.', 'Fun, but the money is gone quickly.') }
      ]
    },
    {
      id: 'subscription', icon: 'tv',
      title: L('Жазылым автоматты төленді', 'Подписка списалась автоматически', 'A subscription renewed automatically'),
      text: L('Тегін сынақ мерзімі бітті, картадан стриминг жазылымы ұсталды.', 'Бесплатный период закончился, с карты списали плату за стриминг.', 'The free trial ended and a streaming fee was charged.'),
      choices: [
        { label: L('Жазылымды қалдыру', 'Оставить подписку', 'Keep the subscription'), cost: 3000, from: 'fun', mood: 3, smart: null,
          note: L('Енді бұл ай сайынғы тұрақты шығын.', 'Теперь это ежемесячный постоянный расход.', 'This is now a fixed monthly cost.') },
        { label: L('Төлемді төлеп, жазылымнан бас тарту', 'Оплатить и отменить подписку', 'Pay and cancel it'), cost: 3000, from: 'fun', mood: 0, smart: true,
          note: L('Автотөлемдерді жиі тексеріп тұр: ұсақ жазылымдар үлкен сома құрайды.', 'Регулярно проверяй автоплатежи: мелкие подписки складываются в крупную сумму.', 'Check auto-payments often: small subscriptions add up.') }
      ]
    },
    {
      id: 'cafe', icon: 'coffee',
      title: L('Достар кафеге шақырды', 'Друзья зовут в кафе', 'Friends invite you to a cafe'),
      text: L('Сабақтан кейін бәрі фастфудқа барғысы келеді.', 'После занятий все хотят пойти в фастфуд.', 'After class everyone wants fast food.'),
      choices: [
        { label: L('Бару', 'Пойти', 'Go'), cost: 7000, from: 'fun', mood: 8, smart: null,
          note: L('Жоспарлы ойын-сауық — қалыпты шығын.', 'Запланированные развлечения — нормальная трата.', 'Planned fun is a normal expense.') },
        { label: L('Достарды үйге шақырып, өзім тамақ дайындау', 'Позвать друзей домой и приготовить самому', 'Invite them over and cook'), cost: 2500, from: 'food', mood: 7, smart: true,
          note: L('Көңілді әрі үнемді.', 'Весело и экономно.', 'Fun and frugal.') },
        { label: L('Бармау', 'Не идти', 'Stay home'), cost: 0, from: 'fun', mood: -6, smart: null,
          note: L('Үнемдедің, бірақ көңіл-күй түсті.', 'Сэкономил, но настроение упало.', 'You saved, but your mood dropped.') }
      ]
    },
    {
      id: 'utilities', icon: 'receipt', roles: ['student', 'worker'],
      title: L('Коммуналдық төлем көтерілді', 'Выросли коммунальные платежи', 'Utility bills went up'),
      text: L('Осы айдағы жылу мен жарық төлемі күткеннен қымбат болды.', 'Счёт за отопление и свет в этом месяце оказался выше ожидаемого.', 'This month the heating and electricity bill is higher than expected.'),
      choices: [
        { label: L('Төлеу', 'Оплатить', 'Pay it'), cost: 12000, from: 'reserve', mood: -2, smart: null,
          note: L('Міндетті шығынның өзі өзгеруі мүмкін: резерв осы үшін керек.', 'Даже обязательные расходы могут вырасти: для этого и нужен резерв.', 'Even fixed costs can rise; that is why you keep a reserve.') }
      ]
    },
    {
      id: 'school-trip', icon: 'map', roles: ['pupil'],
      title: L('Сынып экскурсияға барады', 'Класс едет на экскурсию', 'Your class is going on a trip'),
      text: L('Сенбіде бүкіл сынып музейге және табиғатқа барады.', 'В субботу весь класс едет в музей и на природу.', 'On Saturday the whole class is going to a museum and the countryside.'),
      choices: [
        { label: L('Бару', 'Поехать', 'Go'), cost: 30000, from: 'fun', mood: 10, smart: null,
          note: L('Тәжірибе мен естелік — ақшаны жақсы жұмсау.', 'Впечатления и воспоминания — хорошая трата денег.', 'Experiences are a good use of money.') },
        { label: L('Бармау', 'Не ехать', 'Skip it'), cost: 0, from: 'fun', mood: -8, smart: null,
          note: L('Ақша қалды, бірақ сынып онсыз кетті.', 'Деньги остались, но класс уехал без тебя.', 'The money stayed, but the class went without you.') }
      ]
    },
    {
      id: 'game-skin', icon: 'gamepad', roles: ['pupil', 'student'],
      title: L('Ойынға жаңа скин шықты', 'В игре вышел новый скин', 'A new in-game skin dropped'),
      text: L('Сүйікті ойыныңда шектеулі уақытқа ғана сатылатын скин пайда болды.', 'В любимой игре появился скин, который продаётся ограниченное время.', 'Your favourite game has a limited-time skin.'),
      choices: [
        { label: L('Сатып алу', 'Купить', 'Buy it'), cost: 25000, from: 'fun', mood: 6, smart: false, impulse: true,
          note: L('«Шектеулі уақыт» — сатушылардың асықтыратын тәсілі.', '«Ограниченное время» — приём, чтобы заставить спешить.', '"Limited time" is a trick to rush you.') },
        { label: L('Сатып алмау', 'Не покупать', 'Skip it'), cost: 0, from: 'fun', mood: -3, smart: true,
          note: L('Бір аптадан кейін бұл скин есіңнен де шығып кетеді.', 'Через неделю ты о нём и не вспомнишь.', "In a week you won't even remember it.") }
      ]
    },
    {
      id: 'course', icon: 'book',
      title: L('Онлайн курсқа жеңілдік', 'Скидка на онлайн-курс', 'A discount on an online course'),
      text: L('Ағылшын тілі немесе бағдарламалау курсына жарты бағамен жазылуға болады.', 'Можно записаться на курс английского или программирования за полцены.', 'You can join an English or coding course at half price.'),
      choices: [
        { label: L('Курсқа жазылу', 'Записаться на курс', 'Sign up'), cost: 10000, from: 'fun', mood: 4, smart: true,
          note: L('Білімге салынған ақша — өзіңе жасалған инвестиция.', 'Деньги на обучение — инвестиция в себя.', 'Spending on learning is investing in yourself.') },
        { label: L('Кейінге қалдыру', 'Отложить', 'Maybe later'), cost: 0, from: 'fun', mood: 0, smart: null,
          note: L('Жақсы мүмкіндіктер қайта шығады, бірақ уақыт та қымбат.', 'Хорошие возможности появляются снова, но время тоже ценно.', 'Good chances come back, but time is valuable too.') }
      ]
    },
    {
      id: 'cashback', icon: 'card',
      title: L('Кэшбэк түсті', 'Пришёл кэшбэк', 'Cashback arrived'),
      text: L('Өткен айдағы сатып алуларың үшін картаңа кэшбэк қайтарылды.', 'За покупки прошлого месяца на карту вернулся кэшбэк.', 'Cashback from last month\'s purchases landed on your card.'),
      choices: [
        { label: L('Жинаққа салу', 'Отложить в накопления', 'Move it to savings'), gain: 4000, to: 'savings', mood: 2, smart: true,
          note: L('Кішкентай сома да уақыт өте үлкен жинақ құрайды.', 'Даже небольшие суммы со временем складываются в крупные накопления.', 'Small amounts add up over time.') },
        { label: L('Бос ақшаға қосу', 'Добавить к свободным деньгам', 'Keep it as free cash'), gain: 4000, to: 'cash', mood: 2, smart: null,
          note: L('Ақша қолда, бірақ жоспары жоқ.', 'Деньги есть, но у них нет плана.', 'You have the money, but no plan for it.') }
      ]
    }
  ];

  const EDITABLE = ['food', 'transport', 'phone', 'fun', 'reserve', 'savings'];
  const ESSENTIALS = ['food', 'transport', 'phone'];

  const state = {
    screen: 'intro',
    roleId: 'student',
    codeInput: '',
    seed: 0,
    alloc: {},
    month: null
  };

  const roleOf = () => ROLES.find((role) => role.id === state.roleId);
  const scaled = (amount, role) => Math.max(role.step, Math.round((amount * role.scale) / role.step) * role.step);

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value + 0x6d2b79f5) >>> 0;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function h(tag, attrs = {}, ...children) {
    const element = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key === 'class') element.className = value;
      else if (key === 'text') element.textContent = value;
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

  function readBest() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(BEST_KEY) || 'null');
      return parsed && Number.isFinite(parsed.score) ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveBest(result) {
    const best = readBest();
    if (best && best.score >= result.score) return false;
    try {
      window.localStorage.setItem(BEST_KEY, JSON.stringify({ score: result.score, role: state.roleId }));
      document.dispatchEvent(new Event('finpath:progress-changed'));
    } catch {
      return false;
    }
    return true;
  }

  function stepper(active) {
    const steps = [UI.stepPlan, UI.stepMonth, UI.stepResult];
    return h('ol', { class: 'bg-stepper', 'aria-label': tr(UI.title) },
      steps.map((label, index) => h('li', { class: index < active ? 'done' : index === active ? 'active' : '', 'aria-current': index === active ? 'step' : null }, tr(label))));
  }

  function header() {
    return h('header', { class: 'bg-hero' },
      h('div', { class: 'bg-hero-mark', 'aria-hidden': 'true' }, ic('wallet', 120)),
      h('div', { class: 'bg-hero-copy' },
        h('span', { class: 'bg-kicker' }, tr(UI.kicker)),
        h('h1', {}, tr(UI.title)),
        h('p', {}, tr(UI.lead))));
  }

  // ---------- 1. Кіріспе ----------
  function renderIntro() {
    const best = readBest();
    const roleCards = ROLES.map((role) => h('button', {
      type: 'button',
      class: `bg-role${role.id === state.roleId ? ' selected' : ''}`,
      'aria-pressed': String(role.id === state.roleId),
      onclick: () => { state.roleId = role.id; render(); }
    },
    h('span', { class: 'bg-role-avatar', 'aria-hidden': 'true' }, ic(role.icon, 28)),
    h('strong', {}, tr(role.name)),
    h('span', { class: 'bg-role-income' }, money(role.income), h('small', {}, ` · ${tr(role.incomeNote)}`)),
    h('p', {}, tr(role.about))));

    const codeInput = h('input', {
      id: 'bg-class-code', type: 'text', inputmode: 'numeric', maxlength: '6', autocomplete: 'off',
      placeholder: '2026', value: state.codeInput,
      oninput: (event) => { event.target.value = event.target.value.replace(/\D/g, ''); state.codeInput = event.target.value; }
    });

    return h('div', { class: 'bg-screen bg-intro' },
      header(),
      h('section', { class: 'bg-panel' },
        h('h2', {}, tr(UI.chooseRole)),
        h('div', { class: 'bg-roles' }, roleCards),
        h('div', { class: 'bg-intro-footer' },
          h('label', { class: 'bg-code', for: 'bg-class-code' },
            h('span', {}, tr(UI.classCode)), codeInput, h('small', {}, tr(UI.classCodeHint))),
          best ? h('div', { class: 'bg-best' }, h('span', {}, tr(UI.best)), h('strong', {}, `${best.score} / 100`)) : null,
          h('button', { type: 'button', class: 'bg-primary', onclick: startPlanning }, `${tr(UI.start)} →`))));
  }

  function startPlanning() {
    const role = roleOf();
    const typed = Number.parseInt(state.codeInput, 10);
    state.seed = Number.isFinite(typed) && typed > 0 ? typed : 1000 + Math.floor(Math.random() * 9000);
    state.alloc = Object.fromEntries(EDITABLE.map((id) => [id, 0]));
    state.alloc.housing = role.fixed.housing;
    state.screen = 'plan';
    render();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- 2. Бюджет ----------
  const allocatedTotal = () => Object.values(state.alloc).reduce((sum, value) => sum + value, 0);

  function fillByRule() {
    const role = roleOf();
    const income = role.income;
    const round = (value) => Math.round(value / role.step) * role.step;
    Object.assign(state.alloc, role.min);
    state.alloc.savings = round(income * 0.2);
    state.alloc.reserve = round(income * 0.1);
    state.alloc.fun = Math.max(0, income - allocatedTotal() + state.alloc.fun);
  }

  function donut(role) {
    const size = 180;
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    const segments = CATEGORIES.filter((category) => state.alloc[category.id] > 0).map((category) => {
      const share = Math.min(state.alloc[category.id] / role.income, 1);
      const length = share * circumference;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      Object.entries({ cx: size / 2, cy: size / 2, r: radius, fill: 'none', stroke: category.color, 'stroke-width': 22,
        'stroke-dasharray': `${length} ${circumference - length}`, 'stroke-dashoffset': -offset }).forEach(([key, value]) => circle.setAttribute(key, value));
      offset += length;
      return circle;
    });
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svg.setAttribute('aria-hidden', 'true');
    const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    Object.entries({ cx: size / 2, cy: size / 2, r: radius, fill: 'none', stroke: 'rgba(255,255,255,.08)', 'stroke-width': 22 }).forEach(([key, value]) => track.setAttribute(key, value));
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('transform', `rotate(-90 ${size / 2} ${size / 2})`);
    group.append(track, ...segments);
    svg.append(group);
    return svg;
  }

  function renderPlan() {
    const role = roleOf();
    const left = role.income - allocatedTotal();
    const groupShare = (group) => CATEGORIES.filter((category) => category.group === group)
      .reduce((sum, category) => sum + (state.alloc[category.id] || 0), 0) / role.income;

    const rows = CATEGORIES.filter((category) => category.id !== 'housing' || role.fixed.housing > 0).map((category) => {
      const isFixed = category.id === 'housing';
      const value = state.alloc[category.id] || 0;
      const min = role.min[category.id];
      const below = min && value < min;
      const control = isFixed
        ? h('span', { class: 'bg-fixed-tag' }, tr(UI.fixed))
        : h('input', {
          type: 'range', min: '0', max: String(role.income - role.fixed.housing), step: String(role.step), value: String(value),
          'aria-label': tr(category.name), style: `--bg-color:${category.color}`,
          oninput: (event) => { state.alloc[category.id] = Number(event.target.value); updatePlan(); }
        });
      return h('div', { class: `bg-alloc-row${below ? ' below' : ''}`, 'data-cat': category.id },
        h('span', { class: 'bg-alloc-icon', style: `--bg-color:${category.color}`, 'aria-hidden': 'true' }, ic(category.icon, 22)),
        h('div', { class: 'bg-alloc-main' },
          h('div', { class: 'bg-alloc-label' },
            h('strong', {}, tr(category.name)),
            min ? h('small', {}, `${tr(UI.usually)} ≈ ${money(min)}`) : category.hint ? h('small', {}, tr(category.hint)) : null,
            h('output', { class: 'bg-alloc-value' }, money(value))),
          control));
    });

    const ruleBar = (label, share, target, color) => h('div', { class: 'bg-rule-row' },
      h('span', {}, `${tr(label)} · ${Math.round(share * 100)}%`),
      h('div', { class: 'bg-rule-track' },
        h('i', { style: `width:${Math.min(share * 100, 100)}%;background:${color}` }),
        h('b', { style: `left:${target}%`, title: `${target}%` })));

    return h('div', { class: 'bg-screen bg-plan' },
      stepper(0),
      h('div', { class: 'bg-plan-layout' },
        h('section', { class: 'bg-panel' },
          h('div', { class: 'bg-panel-heading' },
            h('div', {}, h('h2', {}, tr(UI.planTitle)), h('p', {}, tr(UI.planLead))),
            h('span', { class: 'bg-role-chip' }, ic(role.icon, 16), `${tr(role.name)}, ${money(role.income)}`)),
          h('div', { class: 'bg-alloc-list' }, rows),
          h('div', { class: 'bg-plan-tools' },
            h('button', { type: 'button', class: 'bg-ghost', onclick: () => { fillByRule(); render(); } }, ic('scale', 18), tr(UI.autofill)),
            h('button', { type: 'button', class: 'bg-ghost', onclick: () => { EDITABLE.forEach((id) => { state.alloc[id] = 0; }); render(); } }, tr(UI.reset)))),
        h('aside', { class: 'bg-panel bg-summary' },
          h('div', { class: 'bg-donut' }, donut(role),
            h('div', { class: 'bg-donut-center' },
              h('small', {}, left >= 0 ? tr(UI.unallocated) : tr(UI.overBudget)),
              h('strong', { class: left < 0 ? 'negative' : left === 0 ? 'zero' : '' }, money(Math.abs(left))))),
          h('p', { class: `bg-summary-hint${left < 0 ? ' negative' : ''}` }, left < 0 ? tr(UI.overHint) : left > 0 ? tr(UI.unallocatedHint) : '✓'),
          h('div', { class: 'bg-rule' },
            h('strong', {}, tr(UI.rule)), h('p', {}, tr(UI.ruleText)),
            ruleBar(UI.needs, groupShare('needs'), 50, '#4cb7e8'),
            ruleBar(UI.wants, groupShare('wants'), 30, '#f0719b'),
            ruleBar(UI.savingsShare, groupShare('savings'), 20, '#18a66d')),
          h('button', { type: 'button', class: 'bg-primary', disabled: left < 0, onclick: startMonth }, tr(UI.startMonth)))));
  }

  // Сырғытқыш қозғалғанда фокус жоғалмауы үшін бетті толық қайта салмаймыз.
  function updatePlan() {
    const role = roleOf();
    const left = role.income - allocatedTotal();
    root.querySelectorAll('.bg-alloc-row').forEach((row) => {
      const id = row.dataset.cat;
      const value = state.alloc[id] || 0;
      row.querySelector('.bg-alloc-value').textContent = money(value);
      row.classList.toggle('below', Boolean(role.min[id] && value < role.min[id]));
    });
    const summary = root.querySelector('.bg-summary');
    const fresh = renderPlan().querySelector('.bg-summary');
    summary.replaceWith(fresh);
    root.querySelector('.bg-summary .bg-primary').disabled = left < 0;
  }

  // ---------- 3. Ай ----------
  function startMonth() {
    const role = roleOf();
    const random = mulberry32(state.seed * 7919 + ROLES.indexOf(role) * 104729);
    const pool = EVENTS.filter((event) => !event.roles || event.roles.includes(role.id));
    for (let index = pool.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      [pool[index], pool[swap]] = [pool[swap], pool[index]];
    }
    const env = { ...state.alloc, cash: role.income - allocatedTotal() };
    env.housing = 0;
    state.month = {
      env,
      debt: 0,
      mood: 70,
      events: pool.slice(0, 8),
      index: 0,
      week: 0,
      phase: 'week',
      weekLog: [],
      lastOutcome: null,
      spent: Object.fromEntries(CATEGORIES.map((category) => [category.id, 0])),
      fromSavingsOrDebt: 0,
      smart: 0,
      smartPossible: 0,
      flags: { scam: false, impulse: false, loan: false, shortfall: false }
    };
    state.month.spent.housing = role.fixed.housing;
    if (state.alloc.fun === 0) state.month.mood -= 10;
    runWeekStart();
    state.screen = 'month';
    render();
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function pay(amount, category) {
    const month = state.month;
    const order = [category, 'reserve', 'cash', 'savings'].filter((source, index, list) => list.indexOf(source) === index);
    let remaining = amount;
    const used = [];
    order.forEach((source) => {
      if (remaining <= 0) return;
      const take = Math.min(month.env[source] || 0, remaining);
      if (take > 0) {
        month.env[source] -= take;
        remaining -= take;
        used.push({ source, amount: take });
        if (source === 'savings' && category !== 'savings') month.fromSavingsOrDebt += take;
      }
    });
    if (remaining > 0) {
      month.debt += remaining;
      month.fromSavingsOrDebt += remaining;
      used.push({ source: 'debt', amount: remaining });
    }
    month.spent[category] = (month.spent[category] || 0) + amount;
    return used;
  }

  function runWeekStart() {
    const role = roleOf();
    const month = state.month;
    month.weekLog = [];
    ESSENTIALS.forEach((id) => {
      const need = id === 'phone' ? (month.week === 0 ? role.min.phone : 0) : role.min[id] / 4;
      if (!need) return;
      const before = month.env[id];
      const used = pay(need, id);
      const short = Math.max(0, need - before);
      if (short > 0 && state.alloc[id] < role.min[id]) month.flags.shortfall = true;
      month.weekLog.push({ id, amount: need, short, used: used.filter((item) => item.source !== id) });
    });
  }

  function chooseOption(choice) {
    const role = roleOf();
    const month = state.month;
    const event = month.events[month.index];
    const outcome = { choice, used: [], gain: 0, debt: 0 };
    if (event.choices.some((option) => option.smart === true)) {
      month.smartPossible += 1;
      if (choice.smart === true) month.smart += 1;
    }
    if (choice.cost) {
      const cost = scaled(choice.cost, role);
      outcome.cost = cost;
      outcome.used = pay(cost, choice.from === 'cash' ? 'fun' : choice.from);
    }
    if (choice.gain) {
      const gain = scaled(choice.gain, role);
      outcome.gain = gain;
      if (choice.to === 'fun') {
        // Бірден жұмсалған табыс: конвертке түспейді, шығын ретінде есептеледі.
        month.spent.fun += gain;
      } else {
        month.env[choice.to] += gain;
      }
    }
    if (choice.debt) {
      outcome.debt = scaled(choice.debt, role);
      month.debt += outcome.debt;
      month.env.cash = Math.max(0, month.env.cash);
    }
    if (choice.scam) month.flags.scam = true;
    if (choice.impulse) month.flags.impulse = true;
    if (choice.loan) month.flags.loan = true;
    month.mood = Math.max(0, Math.min(100, month.mood + choice.mood));
    month.lastOutcome = outcome;
    month.phase = 'outcome';
    render();
  }

  function advance() {
    const month = state.month;
    month.index += 1;
    month.lastOutcome = null;
    if (month.index >= month.events.length) {
      // Ойын-сауыққа бөлінген ақша ай бойы ұсақ-түйекке жұмсалады деп есептеледі.
      month.spent.fun += month.env.fun;
      month.env.fun = 0;
      state.screen = 'result';
      render();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const newWeek = Math.floor(month.index / 2);
    if (newWeek !== month.week) {
      month.week = newWeek;
      runWeekStart();
      month.phase = 'week';
    } else {
      month.phase = 'event';
    }
    render();
  }

  function hud() {
    const month = state.month;
    const chip = (icon, label, value, extra = '') => h('div', { class: `bg-hud-chip ${extra}` },
      h('span', { 'aria-hidden': 'true' }, ic(icon, 22)), h('small', {}, tr(label)), h('strong', {}, value));
    const moodIcon = month.mood >= 70 ? 'smile' : month.mood >= 45 ? 'neutral' : month.mood >= 25 ? 'frown' : 'sad';
    return h('div', { class: 'bg-hud' },
      chip('wallet', UI.wallet, money(month.env.cash)),
      chip('piggy', UI.savings, money(month.env.savings)),
      chip('trendDown', UI.debt, money(month.debt), month.debt > 0 ? 'danger' : ''),
      h('div', { class: 'bg-hud-chip bg-hud-mood' },
        h('span', { 'aria-hidden': 'true' }, ic(moodIcon, 22)), h('small', {}, tr(UI.mood)),
        h('div', { class: 'bg-mood-track', role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(month.mood), 'aria-label': tr(UI.mood) },
          h('i', { style: `width:${month.mood}%` }))));
  }

  function road() {
    const month = state.month;
    const progress = (month.index + (month.phase === 'outcome' ? 1 : 0)) / month.events.length;
    return h('div', { class: 'bg-road', 'aria-hidden': 'true' },
      h('div', { class: 'bg-road-line' }, h('i', { style: `width:${progress * 100}%` })),
      [0, 1, 2, 3].map((week) => h('span', { class: `bg-road-stop${week < month.week ? ' done' : week === month.week ? ' active' : ''}`, style: `left:${week * 33.333}%` },
        h('b', {}, String(week + 1)), h('small', {}, lang() === 'en' ? `${tr(UI.week)} ${week + 1}` : `${week + 1}${tr(UI.weekOf)}`))),
      h('span', { class: 'bg-road-runner', style: `left:${progress * 100}%` }, ic(roleOf().icon, 18)));
  }

  function envelopes() {
    const month = state.month;
    return h('div', { class: 'bg-envelopes' },
      h('h3', {}, tr(UI.envelopes)),
      CATEGORIES.filter((category) => category.id !== 'housing').map((category) => {
        const planned = state.alloc[category.id] || 0;
        const left = month.env[category.id] || 0;
        const share = planned > 0 ? Math.max(0, Math.min(1, left / planned)) : 0;
        return h('div', { class: 'bg-envelope' },
          h('span', { 'aria-hidden': 'true', style: `color:${category.color}` }, ic(category.icon, 20)),
          h('div', {},
            h('div', { class: 'bg-envelope-top' }, h('small', {}, tr(category.name)), h('strong', {}, money(left))),
            h('div', { class: 'bg-envelope-track' }, h('i', { style: `width:${share * 100}%;background:${category.color}` }))));
      }));
  }

  function usedList(used) {
    if (!used.length) return null;
    return h('ul', { class: 'bg-used' }, used.map((item) => {
      if (item.source === 'debt') return h('li', { class: 'danger' }, ic('trendDown', 16), `${tr(UI.debtAdded)}: ${money(item.amount)}`);
      const category = CATEGORIES.find((entry) => entry.id === item.source);
      const name = category ? tr(category.name) : tr(SOURCE_NAMES[item.source]);
      const warn = item.source === 'savings' ? ' warn' : '';
      return h('li', { class: warn.trim() }, ic(category ? category.icon : 'wallet', 16), `${name}: −${money(item.amount)}`);
    }));
  }

  function renderMonth() {
    const role = roleOf();
    const month = state.month;
    const event = month.events[month.index];
    let stage;

    if (month.phase === 'week') {
      stage = h('article', { class: 'bg-card bg-week-card' },
        h('span', { class: 'bg-card-icon', 'aria-hidden': 'true' }, ic('calendar', 34)),
        h('h3', {}, lang() === 'en' ? `${tr(UI.week)[0].toUpperCase()}${tr(UI.week).slice(1)} ${month.week + 1}` : `${month.week + 1}${tr(UI.weekOf)}`),
        h('p', {}, tr(UI.weekLog)),
        h('ul', { class: 'bg-week-log' }, month.weekLog.map((item) => {
          const category = CATEGORIES.find((entry) => entry.id === item.id);
          return h('li', { class: item.short > 0 ? 'short' : '' },
            h('span', {}, ic(category.icon, 16), tr(category.name)),
            h('strong', {}, `−${money(item.amount)}`),
            item.short > 0 ? h('small', {}, ic('alert', 14), ` ${tr(UI.shortfall)} ${money(item.short)} → ${item.used.map((used) => (used.source === 'debt' ? tr(UI.debt) : tr(SOURCE_NAMES[used.source]))).join(', ')}`) : null);
        })),
        h('button', { type: 'button', class: 'bg-primary', onclick: () => { month.phase = 'event'; render(); } }, tr(UI.next)));
    } else if (month.phase === 'event') {
      stage = h('article', { class: 'bg-card bg-event-card', 'aria-live': 'polite' },
        h('span', { class: 'bg-card-icon', 'aria-hidden': 'true' }, ic(event.icon, 34)),
        h('span', { class: 'bg-card-count' }, `${month.index + 1} / ${month.events.length}`),
        h('h3', {}, tr(event.title)),
        h('p', {}, tr(event.text)),
        h('strong', { class: 'bg-choose' }, tr(UI.choose)),
        h('div', { class: 'bg-choices' }, event.choices.map((choice) => {
          const price = choice.cost ? `−${money(scaled(choice.cost, role))}` : choice.gain ? `+${money(scaled(choice.gain, role))}` : tr(UI.free);
          return h('button', { type: 'button', class: `bg-choice${choice.gain ? ' gain' : choice.cost ? '' : ' free'}`, onclick: () => chooseOption(choice) },
            h('span', {}, tr(choice.label)), h('b', {}, price));
        })));
    } else {
      const outcome = month.lastOutcome;
      const good = outcome.choice.smart === true;
      const bad = outcome.choice.smart === false;
      const last = month.index + 1 >= month.events.length;
      stage = h('article', { class: `bg-card bg-outcome-card${good ? ' good' : bad ? ' bad' : ''}`, 'aria-live': 'polite' },
        h('span', { class: 'bg-card-icon', 'aria-hidden': 'true' }, ic(good ? 'checkCircle' : bad ? 'alert' : 'thought', 34)),
        h('h3', {}, tr(outcome.choice.label)),
        h('p', {}, tr(outcome.choice.note)),
        outcome.used.length ? h('div', { class: 'bg-outcome-block' }, h('small', {}, tr(UI.paidFrom)), usedList(outcome.used)) : null,
        outcome.gain ? h('div', { class: 'bg-outcome-block gain' }, h('small', {}, tr(UI.gainTo)), h('strong', {}, `+${money(outcome.gain)}`)) : null,
        outcome.debt ? h('div', { class: 'bg-outcome-block danger' }, h('small', {}, tr(UI.debtAdded)), h('strong', {}, money(outcome.debt))) : null,
        h('span', { class: `bg-mood-delta${outcome.choice.mood < 0 ? ' down' : ''}` }, `${tr(UI.mood)} ${outcome.choice.mood > 0 ? '+' : ''}${outcome.choice.mood}`),
        h('button', { type: 'button', class: 'bg-primary', onclick: advance }, last ? tr(UI.finish) : tr(UI.next)));
    }

    return h('div', { class: 'bg-screen bg-month' },
      stepper(1),
      hud(),
      road(),
      h('div', { class: 'bg-month-layout' }, stage, h('aside', { class: 'bg-panel' }, envelopes())));
  }

  // ---------- 4. Қорытынды ----------
  function computeResult() {
    const role = roleOf();
    const month = state.month;
    const leftTotal = Object.entries(month.env).reduce((sum, [key, value]) => sum + (key === 'housing' ? 0 : value), 0);
    const net = leftTotal - month.debt;
    const savePts = Math.max(0, Math.min(1, net / role.income / 0.35)) * 35;
    const debtPts = month.debt === 0 ? 20 : Math.max(0, 20 - (month.debt / role.income) * 100);
    const moodPts = (month.mood / 100) * 20;
    const smartPts = month.smartPossible ? (month.smart / month.smartPossible) * 25 : 25;
    const score = Math.round(savePts + debtPts + moodPts + smartPts);
    return { leftTotal, net, score };
  }

  function resultTitle(score) {
    if (score >= 85) return { icon: 'trophy', text: L('Қаржы шебері', 'Мастер финансов', 'Money master') };
    if (score >= 70) return { icon: 'star', text: L('Сенімді жоспаршы', 'Уверенный планировщик', 'Confident planner') };
    if (score >= 50) return { icon: 'thumbsUp', text: L('Жаман емес, бірақ әлі де өсуге болады', 'Неплохо, но есть куда расти', 'Not bad, with room to grow') };
    if (score >= 30) return { icon: 'tired', text: L('Ай әрең жетті', 'Еле дотянул до конца месяца', 'Barely made it through the month') };
    return { icon: 'pit', text: L('Қарыз тұзағына түстің', 'Ты попал в долговую ловушку', 'You fell into a debt trap') };
  }

  function lessons(result) {
    const role = roleOf();
    const month = state.month;
    const list = [];
    if (month.flags.scam) list.push(L('Банк, полиция немесе «ұтыс» ұйымдастырушылары ешқашан SMS-код сұрамайды. Күмән болса — қоңырауды үзіп, банктің ресми нөміріне өзің хабарлас.', 'Банк, полиция или «организаторы розыгрыша» никогда не просят SMS-код. Сомневаешься — положи трубку и сам позвони в банк по официальному номеру.', 'Banks, police and "prize draws" never ask for SMS codes. If in doubt, hang up and call your bank on its official number.'));
    if (month.debt > 0) list.push(L(`Ай соңында ${money(month.debt)} қарыз қалды. Қарыз келесі айдың табысын алдын ала жейді, ал кешіктірілсе өсімпұл қосылады.`, `В конце месяца остался долг ${money(month.debt)}. Долг заранее съедает доход следующего месяца, а при просрочке растёт из-за пеней.`, `You ended the month owing ${money(month.debt)}. Debt eats next month's income in advance and grows with late fees.`));
    if (state.alloc.reserve < role.income * 0.05 && month.fromSavingsOrDebt > 0) list.push(L('Күтпеген шығындар жинақтан немесе қарыздан төленді. Табыстың 5–10%-ын резервке қалдырсаң, жинағың сақталады.', 'Непредвиденные расходы оплачивались из накоплений или в долг. Оставляй 5–10% дохода в резерве — и накопления останутся целы.', 'Surprise costs came out of savings or debt. Keep 5–10% of income as a reserve to protect your savings.'));
    if (state.alloc.savings < role.income * 0.1) list.push(L('«Алдымен өзіңе төле»: табыс түскен күні оның 10–20%-ын бірден жинаққа сал. Қалғанын сосын бөл.', '«Сначала заплати себе»: в день получения дохода сразу откладывай 10–20%, а остальное распределяй потом.', '"Pay yourself first": move 10–20% into savings the day you get paid, then budget the rest.'));
    if (month.flags.shortfall) list.push(L('Тамақ пен жолға нақты керек сомадан аз бөлдің, сондықтан ақша басқа конверттерден алынды. Негізгі шығындарды шынайы бағамен жоспарла.', 'На еду и проезд выделено меньше, чем нужно, поэтому деньги брались из других конвертов. Планируй основные расходы по реальным ценам.', 'You planned less than food and transport really cost, so money came from other envelopes. Budget essentials at real prices.'));
    if (month.flags.impulse) list.push(L('«Тек бүгін» және «шектеулі уақыт» — асықтыратын тәсілдер. Жоспарда жоқ затты сатып алмас бұрын 48 сағат күт.', '«Только сегодня» и «ограниченное время» — приёмы, чтобы ты поспешил. Подожди 48 часов перед незапланированной покупкой.', '"Today only" and "limited time" are tricks to rush you. Wait 48 hours before an unplanned purchase.'));
    if (month.flags.loan) list.push(L('Онлайн-несиенің «0%» деген жарнамасы көбіне бірінші мерзімге ғана қатысты. Несие алмас бұрын жылдық тиімді сыйақы мөлшерлемесін (ЖТСМ) тексер.', 'Реклама «0%» у онлайн-займов обычно касается только первого срока. Перед займом смотри годовую эффективную ставку (ГЭСВ).', 'A "0%" online loan ad usually covers only the first term. Check the annual effective rate before borrowing.'));
    if (month.mood < 40) list.push(L('Тым қатаң үнемдеу де жақсы емес: көңіл-күй түскенде адамдар кейін бір-ақ рет көп жұмсап қояды. Ойын-сауыққа да аз да болса бөл.', 'Слишком жёсткая экономия тоже вредна: когда настроение падает, люди потом срываются на крупные траты. Выделяй немного и на радости.', 'Being too strict backfires: when mood drops, people later splurge. Keep a little for fun.'));
    if (result.score >= 85) list.push(L('Керемет нәтиже! Келесі қадам — жинақты депозитке салып, күрделі пайызбен өсіру. Академиядағы «Күрделі пайыз» құралын қара.', 'Отличный результат! Следующий шаг — положить накопления на депозит и растить их сложным процентом. Загляни в инструмент «Сложный процент» в академии.', 'Excellent! Next step: put your savings in a deposit and grow them with compound interest. Try the compound interest tool in the academy.'));
    if (list.length < 2) list.push(L('Бюджетті әр ай сайын қайта қарап отыр: нақты шығындарды жоспармен салыстырсаң, келесі ай дәлірек болады.', 'Пересматривай бюджет каждый месяц: сравнивай факт с планом, и следующий месяц будет точнее.', 'Review your budget every month: compare actual spending to the plan and next month will be more accurate.'));
    return list.slice(0, 4);
  }

  function renderResult() {
    const role = roleOf();
    const month = state.month;
    const result = computeResult();
    if (!month.recorded) {
      month.recorded = true;
      month.newRecord = saveBest(result);
    }
    const title = resultTitle(result.score);
    const ringLength = 2 * Math.PI * 54;
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    ring.setAttribute('viewBox', '0 0 128 128');
    ring.setAttribute('aria-hidden', 'true');
    ring.innerHTML = `<circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="12"/><circle class="bg-score-arc" cx="64" cy="64" r="54" fill="none" stroke="url(#bg-score-gradient)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${ringLength}" stroke-dashoffset="${ringLength * (1 - result.score / 100)}" transform="rotate(-90 64 64)" style="--bg-ring:${ringLength}"/><defs><linearGradient id="bg-score-gradient" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8ff0c0"/><stop offset="1" stop-color="#f6d365"/></linearGradient></defs>`;

    const maxValue = Math.max(...CATEGORIES.map((category) => Math.max(state.alloc[category.id] || 0, category.id === 'savings' || category.id === 'reserve' ? 0 : month.spent[category.id] || 0)), 1);
    const bars = CATEGORIES.filter((category) => !['savings', 'reserve'].includes(category.id) && (state.alloc[category.id] || month.spent[category.id]))
      .map((category) => {
        const planned = state.alloc[category.id] || 0;
        const actual = month.spent[category.id] || 0;
        return h('div', { class: `bg-compare-row${actual > planned ? ' over' : ''}` },
          h('span', {}, ic(category.icon, 16), tr(category.name)),
          h('div', { class: 'bg-compare-bars' },
            h('i', { class: 'plan', style: `width:${(planned / maxValue) * 100}%` }),
            h('i', { class: 'fact', style: `width:${(actual / maxValue) * 100}%;background:${category.color}` })),
          h('small', {}, `${money(planned)} → ${money(actual)}`));
      });

    const confetti = result.score >= 70
      ? h('div', { class: 'bg-confetti', 'aria-hidden': 'true' }, Array.from({ length: 24 }, (_, index) => h('i', { style: `--i:${index}` })))
      : null;

    return h('div', { class: 'bg-screen bg-result' },
      stepper(2),
      h('section', { class: 'bg-result-hero' },
        confetti,
        h('div', { class: 'bg-score' }, ring, h('div', {}, h('strong', {}, String(result.score)), h('small', {}, tr(UI.score)))),
        h('div', { class: 'bg-result-copy' },
          h('span', { class: 'bg-kicker' }, tr(UI.resultKicker)),
          h('h2', {}, ic(title.icon, 30), tr(title.text)),
          month.newRecord ? h('span', { class: 'bg-record' }, ic('sparkle', 14), tr(UI.newRecord)) : null,
          h('p', {}, `${tr(role.name)}. ${tr(UI.income)}: ${money(role.income)}`))),
      h('div', { class: 'bg-stats' },
        h('div', {}, h('small', {}, tr(UI.leftTotal)), h('strong', { class: result.leftTotal > 0 ? 'pos' : '' }, money(result.leftTotal))),
        h('div', {}, h('small', {}, tr(UI.savedMoney)), h('strong', {}, money(month.env.savings))),
        h('div', {}, h('small', {}, tr(UI.debt)), h('strong', { class: month.debt > 0 ? 'neg' : 'pos' }, money(month.debt))),
        h('div', {}, h('small', {}, tr(UI.mood)), h('strong', {}, `${month.mood} / 100`)),
        h('div', {}, h('small', {}, tr(UI.smartChoices)), h('strong', {}, `${month.smart} / ${month.smartPossible}`))),
      h('div', { class: 'bg-result-layout' },
        h('section', { class: 'bg-panel' },
          h('h3', {}, tr(UI.planVsFact)),
          h('div', { class: 'bg-compare-legend' }, h('span', { class: 'plan' }, tr(UI.plan)), h('span', { class: 'fact' }, tr(UI.fact))),
          bars),
        h('section', { class: 'bg-panel' },
          h('h3', {}, tr(UI.lessons)),
          h('ol', { class: 'bg-lessons' }, lessons(result).map((lesson) => h('li', {}, tr(lesson)))))),
      h('div', { class: 'bg-result-actions' },
        h('div', { class: 'bg-code-show' }, h('small', {}, tr(UI.gameCode)), h('strong', {}, String(state.seed)), h('span', {}, tr(UI.gameCodeHint))),
        h('button', { type: 'button', class: 'bg-ghost', onclick: () => { state.screen = 'intro'; state.month = null; render(); } }, tr(UI.otherRole)),
        h('button', { type: 'button', class: 'bg-primary', onclick: () => { state.codeInput = ''; startPlanning(); } }, ic('refresh', 18), tr(UI.playAgain))));
  }

  function render() {
    const screens = { intro: renderIntro, plan: renderPlan, month: renderMonth, result: renderResult };
    const view = screens[state.screen]();
    if (state.screen !== 'intro') {
      view.prepend(h('button', { type: 'button', class: 'bg-back', onclick: () => { state.screen = 'intro'; state.month = null; render(); } }, '← ' + tr(UI.title)));
    }
    root.replaceChildren(view);
  }

  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
