export type Language = 'ru' | 'kz';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface StandardItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  area: string;
  duration: string;
  scope: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  quote: string;
}

export interface StepItem {
  num: string;
  title: string;
}

export interface SiteContent {
  nav: {
    services: string;
    standards: string;
    projects: string;
    team: string;
    testimonials: string;
    contacts: string;
    cta: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    downloadingPdf: string;
    directorName: string;
    directorRole: string;
    directorBadge: string;
  };
  stats: Array<{
    main: string;
    accent: string;
    label: string;
  }>;
  services: {
    heading: string;
    items: ServiceItem[];
  };
  standards: {
    heading: string;
    items: StandardItem[];
  };
  projects: {
    heading: string;
    areaLabel: string;
    durationLabel: string;
    scopeLabel: string;
    items: ProjectItem[];
  };
  team: {
    heading: string;
    directorName: string;
    directorRole: string;
    directorQuote: string;
    members: TeamMember[];
  };
  testimonials: {
    heading: string;
    items: TestimonialItem[];
  };
  process: {
    heading: string;
    steps: StepItem[];
  };
  leadForm: {
    heading: string;
    subheading: string;
    requisitesLabel: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    guaranteeTitle: string;
    guaranteeText: string;
    fields: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      phone: string;
      fileLabel: string;
      fileHint: string;
      fileSelect: string;
      fileRemove: string;
      submit: string;
      submitting: string;
    };
    errors: {
      nameRequired: string;
      companyRequired: string;
      phoneInvalid: string;
      fileTooLarge: string;
      fileInvalidType: string;
      submitFailed: string;
    };
    success: string;
    resetAction: string;
  };
  footer: {
    legalName: string;
    binLabel: string;
    address: string;
    copyright: string;
    navTitle: string;
    contactsTitle: string;
  };
  mobileActions: {
    callLabel: string;
    whatsappLabel: string;
  };
}

export const COMPANY_INFO = {
  bin: '210140038340',
  phoneDisplay: '+7 (701) 740-38-40',
  phoneHref: 'tel:+77017403840',
  whatsappHref: 'https://wa.me/77017403840',
  email: 'info@astanaservicegroup.kz',
  emailHref: 'mailto:info@astanaservicegroup.kz',
};

export const CONTENT: Record<Language, SiteContent> = {
  ru: {
    nav: {
      services: 'Услуги',
      standards: 'Преимущества',
      projects: 'Проекты',
      team: 'Команда',
      testimonials: 'Отзывы',
      contacts: 'Контакты',
      cta: 'Рассчитать смету',
    },
    hero: {
      kicker: 'B2B СТРОИТЕЛЬСТВО И ГЕНПОДРЯД ПО ВСЕМУ КАЗАХСТАНУ',
      h1: 'Надежный строительный партнер для бизнеса и девелоперов',
      subtitle:
        'Выполняем строительно-монтажные работы, возведение коммерческих и промышленных объектов под ключ. Фиксируем смету в договоре и соблюдаем сроки с финансовой гарантией.',
      primaryCta: 'Получить коммерческое предложение',
      secondaryCta: 'Скачать презентацию (PDF)',
      downloadingPdf: 'Формирование PDF...',
      directorName: 'Абишев Асхат Нуржанович',
      directorRole: 'Генеральный директор / Руководитель проектов',
      directorBadge: 'ТОО «Астана Сервис Групп» · БИН 210140038340',
    },
    stats: [
      {
        main: '12',
        accent: '+',
        label: 'лет опыта в B2B-строительстве',
      },
      {
        main: '45 000',
        accent: '+',
        label: 'м² сданных коммерческих площадей',
      },
      {
        main: '100',
        accent: '%',
        label: 'соблюдение утвержденной сметы',
      },
      {
        main: 'I / II',
        accent: '',
        label: 'категория строительной лицензии',
      },
    ],
    services: {
      heading: 'Основные направления работы',
      items: [
        {
          id: 'genpodryad',
          title: 'Генеральный подряд',
          summary:
            'Полное управление строительным процессом: от подготовки площадки и координации субподрядчиков до ввода объекта в эксплуатацию.',
          items: [
            'Подготовка стройплощадки и разработка ППР',
            'Координация субподрядных организаций и технадзора',
            'Сдача объекта государственной приемочной комиссии',
          ],
        },
        {
          id: 'monolith',
          title: 'Монолитные и каркасные работы',
          summary:
            'Возведение железобетонных конструкций, металлокаркасов, складов, логистических центров и производственных цехов.',
          items: [
            'Устройство фундаментов и промышленных полов с топпингом',
            'Монтаж быстровозводимых металлоконструкций и сэндвич-панелей',
            'Усиление и реконструкция существующих несущих конструкций',
          ],
        },
        {
          id: 'engineering',
          title: 'Инженерные сети и коммуникации',
          summary:
            'Проектирование и монтаж систем электроснабжения, вентиляции, водоснабжения, отопления и слаботочных сетей.',
          items: [
            'Промышленная приточно-вытяжная вентиляция и кондиционирование',
            'Силовые электросети, ТП, освещение и автоматизация',
            'Наружные и внутренние сети ВК, тепловые узлы и пожаротушение',
          ],
        },
        {
          id: 'fitout',
          title: 'Коммерческая отделка (Fit-out)',
          summary:
            'Капитальный ремонт и оснащение бизнес-центров, торговых площадей, офисов и промышленных помещений по стандартам заказчика.',
          items: [
            'Чистовая отделка офисов класса A/B+ и ритейл-площадок',
            'Монтаж перегородок, акустических потолков и фасадных систем',
            'Адаптация помещений под брендбук и технологические нормы',
          ],
        },
      ],
    },
    standards: {
      heading: 'Стандарты работы для корпоративных клиентов',
      items: [
        {
          title: 'Фиксированная стоимость',
          description:
            'Цена закрепляется в договоре после утверждения ПСД и не растет в процессе стройки.',
        },
        {
          title: 'Ответственность за сроки',
          description:
            'Работаем по четкому графику производства работ с прописанной ответственностью за каждый день просрочки.',
        },
        {
          title: 'Работа с НДС и полный пакет документов',
          description:
            'Предоставляем исполнительную документацию, акты КС-2/КС-3 и сертификаты на все материалы.',
        },
        {
          title: 'Собственный парк техники и ИТР',
          description:
            'Штатные инженеры с сертификатами и собственная спецтехника исключают простои на объекте.',
        },
      ],
    },
    projects: {
      heading: 'Реализованные объекты',
      areaLabel: 'Площадь',
      durationLabel: 'Срок',
      scopeLabel: 'Вид работ',
      items: [
        {
          id: 'astana-hub-cargo',
          title: 'Логистический комплекс «Astana Hub Cargo»',
          city: 'г. Астана',
          area: '12 400 м²',
          duration: '8 месяцев',
          scope: 'Генподряд, металлокаркас, инженерные сети',
          image: '/src/assets/images/webp/project-astana-cargo.webp',
        },
        {
          id: 'esil-plaza',
          title: 'Бизнес-центр класса B+ «Esil Plaza»',
          city: 'г. Астана',
          area: '8 500 м²',
          duration: '6 месяцев',
          scope: 'Монолитные работы и коммерческий Fit-out',
          image: '/src/assets/images/webp/project-esil-plaza.webp',
        },
        {
          id: 'saryarka-tech',
          title: 'Производственно-складской цех «Saryarka Tech»',
          city: 'г. Астана',
          area: '6 200 м²',
          duration: '5 месяцев',
          scope: 'Промышленные полы, вентиляция, электроснабжение',
          image: '/src/assets/images/webp/project-saryarka-tech.webp',
        },
      ],
    },
    team: {
      heading: 'Руководство и ключевая команда',
      directorName: 'Абишев Асхат Нуржанович',
      directorRole: 'Генеральный директор / Руководитель проектов',
      directorQuote:
        '«В B2B-строительстве репутация стоит дороже любого контракта. Я лично контролирую ключевые этапы на каждом объекте, чтобы вы получили результат точно в срок и без скрытых доплат.»',
      members: [
        {
          id: 'erlan',
          name: 'Ерлан Сағындықов',
          role: 'Главный инженер',
          experience:
            'Опыт 14 лет. Технический контроль, соответствие СНиП и качество монолитных работ.',
          image: '/src/assets/images/webp/team-erlan.webp',
        },
        {
          id: 'aleksey',
          name: 'Алексей Морозов',
          role: 'Руководитель сметно-договорного отдела',
          experience:
            'Опыт 11 лет. Точный расчет ПСД, оптимизация бюджета заказчика и закрытие актов.',
          image: '/src/assets/images/webp/team-aleksey.webp',
        },
        {
          id: 'aidos',
          name: 'Айдос Төлегенов',
          role: 'Начальник строительного участка',
          experience:
            'Опыт 10 лет. Ежедневная координация бригад, техника безопасности и соблюдение графика.',
          image: '/src/assets/images/webp/team-aidos.webp',
        },
        {
          id: 'dmitry',
          name: 'Дмитрий Ковалев',
          role: 'Инженер по снабжению и логистике',
          experience:
            'Опыт 9 лет. Прямые поставки сертифицированных материалов с заводов без задержек.',
          image: '/src/assets/images/webp/team-dmitry.webp',
        },
        {
          id: 'madina',
          name: 'Мәдина Нұрғалиева',
          role: 'Руководитель по работе с B2B-клиентами',
          experience:
            'Опыт 8 лет. Сопровождение контрактов, тендерная документация и отчетность для заказчика.',
          image: '/src/assets/images/webp/team-madina.webp',
        },
      ],
    },
    testimonials: {
      heading: 'Отзывы корпоративных заказчиков',
      items: [
        {
          id: 'kazlogistics',
          author: 'Нұрлан Бекмұратов',
          role: 'Директор по развитию',
          company: 'ТОО «KazLogistics Group»',
          quote:
            '«Привлекали команду для строительства складского терминала площадью 6 000 м². Понравился системный подход: еженедельные фотоотчеты, строгое следование смете и сдача объекта на 10 дней раньше срока.»',
        },
        {
          id: 'qazaq-retail',
          author: 'Сергей Ким',
          role: 'Операционный директор',
          company: '«Qazaq Retail Development»',
          quote:
            '«Для нас как для сети торговых центров критически важны сроки и работа с НДС. Подрядчик показал высокий уровень организации инженерных работ и оперативно закрыл всю исполнительную документацию.»',
        },
        {
          id: 'steppe-agro',
          author: 'Әлібек Жұмабаев',
          role: 'Управляющий партнер',
          company: 'ТОО «Steppe Agro Invest»',
          quote:
            '«Надежный партнер, с которым не нужно ежедневно стоять над душой на стройплощадке. Руководитель лично погружен в проект, все технические вопросы решались грамотно и без лишней бюрократии.»',
        },
      ],
    },
    process: {
      heading: 'Как мы начинаем работу',
      steps: [
        { num: '01', title: 'Заявка и анализ ТЗ' },
        { num: '02', title: 'Выезд инженера на объект' },
        { num: '03', title: 'Точный расчет сметы (24 часа)' },
        { num: '04', title: 'Договор и выход на площадку' },
      ],
    },
    leadForm: {
      heading: 'Получите расчет сметы и коммерческое предложение в течение 24 часов',
      subheading:
        'Передайте исходные данные или проектную документацию в инженерно-сметный отдел. Подготовим детализированный расчет стоимости, график производства работ и пакет уставных документов для аккредитации.',
      requisitesLabel: 'Юридические реквизиты',
      phoneLabel: 'Телефон отдела продаж',
      emailLabel: 'Электронная почта',
      addressLabel: 'Офис в Астане',
      guaranteeTitle: 'Прозрачные условия контракта',
      guaranteeText:
        'Плательщик НДС · Акты КС-2 / КС-3 · Фиксация цены в договоре · Выезд инженера по Астане и регионам РК',
      fields: {
        name: 'Ваше имя',
        namePlaceholder: 'Например, Ербол Нурланов',
        company: 'Название компании',
        companyPlaceholder: 'ТОО «Название компании»',
        phone: 'Контактный телефон',
        fileLabel: 'Прикрепить ТЗ или проект (PDF, DWG, XLSX — до 20 МБ)',
        fileHint: 'Перетащите файл сюда или нажмите для выбора',
        fileSelect: 'Выбрать файл',
        fileRemove: 'Удалить',
        submit: 'Отправить заявку на расчет',
        submitting: 'Отправка заявки...',
      },
      errors: {
        nameRequired: 'Укажите ваше имя',
        companyRequired: 'Укажите название организации',
        phoneInvalid: 'Введите корректный номер телефона РК (+7 7XX XXX-XX-XX)',
        fileTooLarge: 'Размер файла превышает 20 МБ',
        fileInvalidType: 'Допустимые форматы: PDF, DWG, XLSX, XLS',
        submitFailed: 'Не удалось отправить заявку. Повторите попытку или позвоните нам.',
      },
      success:
        'Спасибо! Ваша заявка принята. Инженер-сметчик свяжется с вами в течение 2 часов.',
      resetAction: 'Отправить еще одну заявку',
    },
    footer: {
      legalName: 'ТОО «Астана Сервис Групп»',
      binLabel: 'БИН: 210140038340',
      address: 'г. Астана, район Нұра, ул. Кайыма Мухамедханова, д. 8, оф. 615',
      copyright: '© 2026 ТОО «Астана Сервис Групп». Все права защищены.',
      navTitle: 'Разделы',
      contactsTitle: 'Реквизиты и контакты',
    },
    mobileActions: {
      callLabel: 'Позвонить',
      whatsappLabel: 'Написать в WhatsApp',
    },
  },
  kz: {
    nav: {
      services: 'Қызметтер',
      standards: 'Артықшылықтар',
      projects: 'Жобалар',
      team: 'Команда',
      testimonials: 'Пікірлер',
      contacts: 'Байланыс',
      cta: 'Сметаны есептеу',
    },
    hero: {
      kicker: 'ҚАЗАҚСТАН БОЙЫНША B2B ҚҰРЫЛЫС ЖӘНЕ БАС МЕРДІГЕРЛІК',
      h1: 'Бизнес пен девелоперлерге арналған сенімді құрылыс серіктесі',
      subtitle:
        'Коммерциялық және өнеркәсіптік нысандарды кілтке тапсыру арқылы құрылыс-монтаж жұмыстарын орындаймыз. Сметаны келісімшартта бекітеміз және мерзімдерді қаржылық кепілдікпен сақтаймыз.',
      primaryCta: 'Коммерциялық ұсыныс алу',
      secondaryCta: 'Презентацияны жүктеу (PDF)',
      downloadingPdf: 'PDF дайындалуда...',
      directorName: 'Абишев Асхат Нуржанович',
      directorRole: 'Бас директор / Жобалар жетекшісі',
      directorBadge: '«Астана Сервис Групп» ЖШС · БСН 210140038340',
    },
    stats: [
      {
        main: '12',
        accent: '+',
        label: 'жыл B2B құрылыс саласындағы тәжірибе',
      },
      {
        main: '45 000',
        accent: '+',
        label: 'м² тапсырылған коммерциялық аумақ',
      },
      {
        main: '100',
        accent: '%',
        label: 'бекітілген сметаның қатаң сақталуы',
      },
      {
        main: 'I / II',
        accent: '',
        label: 'санатты құрылыс лицензиясы',
      },
    ],
    services: {
      heading: 'Жұмыстың негізгі бағыттары',
      items: [
        {
          id: 'genpodryad',
          title: 'Бас мердігерлік',
          summary:
            'Құрылыс процесін толық басқару: алаңды дайындау мен қосалқы мердігерлерді үйлестіруден бастап нысанды пайдалануға беруге дейін.',
          items: [
            'Құрылыс алаңын дайындау және ЖӨЖ әзірлеу',
            'Қосалқы мердігер ұйымдар мен техникалық қадағалауды үйлестіру',
            'Нысанды мемлекеттік қабылдау комиссиясына тапсыру',
          ],
        },
        {
          id: 'monolith',
          title: 'Монолитті және қаңқалы жұмыстар',
          summary:
            'Темірбетон конструкцияларын, металл қаңқаларды, қоймаларды, логистикалық орталықтар мен өндірістік цехтарды тұрғызу.',
          items: [
            'Іргетас пен топпингті өнеркәсіптік едендерді орнату',
            'Тез тұрғызылатын металл конструкциялар мен сэндвич-панельдер монтажы',
            'Қолданыстағы тірек конструкцияларды күшейту және қайта жаңарту',
          ],
        },
        {
          id: 'engineering',
          title: 'Инженерлік желілер мен коммуникациялар',
          summary:
            'Электрмен жабдықтау, желдету, сумен жабдықтау, жылыту және әлсіз токты желілерді жобалау және монтаждау.',
          items: [
            'Өнеркәсіптік ішке тарту-сыртқа сору желдетуі және баптау жүйелері',
            'Күштік электр желілері, ТП, жарықтандыру және автоматтандыру',
            'Сыртқы және ішкі су-кәріз желілері, жылу тораптары мен өрт сөндіру',
          ],
        },
        {
          id: 'fitout',
          title: 'Коммерциялық әрлеу (Fit-out)',
          summary:
            'Бизнес-орталықтарды, сауда алаңдарын, кеңселер мен өндірістік үй-жайларды тапсырыс беруші стандарттары бойынша күрделі жөндеу.',
          items: [
            'A/B+ санатты кеңселер мен ритейл алаңдарын таза әрлеу',
            'Қалқаларды, акустикалық төбелер мен қасбет жүйелерін монтаждау',
            'Үй-жайларды брендбук пен технологиялық нормаларға бейімдеу',
          ],
        },
      ],
    },
    standards: {
      heading: 'Корпоративтік клиенттерге арналған жұмыс стандарттары',
      items: [
        {
          title: 'Бекітілген құн',
          description:
            'Баға ЖСҚ бекітілгеннен кейін келісімшартта нақтыланады және құрылыс барысында өспейді.',
        },
        {
          title: 'Мерзім үшін жауапкершілік',
          description:
            'Кешіктірілген әр күн үшін жауапкершілік көрсетілген нақты жұмыс кестесі бойынша жұмыс істейміз.',
        },
        {
          title: 'ҚҚС-пен жұмыс және толық құжаттар пакеті',
          description:
            'Орындаушылық құжаттаманы, КС-2/КС-3 актілерін және барлық материалдарға сертификаттарды ұсынамыз.',
        },
        {
          title: 'Жеке техника паркі және ИТҚ',
          description:
            'Сертификатталған штаттық инженерлер мен жеке арнайы техника нысандағы тоқтап қалуларды болдырмайды.',
        },
      ],
    },
    projects: {
      heading: 'Іске асырылған нысандар',
      areaLabel: 'Ауданы',
      durationLabel: 'Мерзімі',
      scopeLabel: 'Жұмыс түрі',
      items: [
        {
          id: 'astana-hub-cargo',
          title: '«Astana Hub Cargo» логистикалық кешені',
          city: 'Астана қ.',
          area: '12 400 м²',
          duration: '8 ай',
          scope: 'Бас мердігерлік, металл қаңқа, инженерлік желілер',
          image: '/src/assets/images/webp/project-astana-cargo.webp',
        },
        {
          id: 'esil-plaza',
          title: 'B+ санатты «Esil Plaza» бизнес-орталығы',
          city: 'Астана қ.',
          area: '8 500 м²',
          duration: '6 ай',
          scope: 'Монолитті жұмыстар және коммерциялық Fit-out',
          image: '/src/assets/images/webp/project-esil-plaza.webp',
        },
        {
          id: 'saryarka-tech',
          title: '«Saryarka Tech» өндірістік-қойма цехы',
          city: 'Астана қ.',
          area: '6 200 м²',
          duration: '5 ай',
          scope: 'Өнеркәсіптік едендер, желдету, электрмен жабдықтау',
          image: '/src/assets/images/webp/project-saryarka-tech.webp',
        },
      ],
    },
    team: {
      heading: 'Басшылық және негізгі команда',
      directorName: 'Абишев Асхат Нуржанович',
      directorRole: 'Бас директор / Жобалар жетекшісі',
      directorQuote:
        '«B2B құрылыста бедел кез келген келісімшарттан қымбат. Нысанды дәл мерзімінде және жасырын үстеме төлемсіз қабылдауыңыз үшін әрбір нысандағы негізгі кезеңдерді өзім жеке бақылаймын.»',
      members: [
        {
          id: 'erlan',
          name: 'Ерлан Сағындықов',
          role: 'Бас инженер',
          experience:
            'Тәжірибесі 14 жыл. Техникалық бақылау, ҚНжЕ сәйкестігі және монолит жұмыстарының сапасы.',
          image: '/src/assets/images/webp/team-erlan.webp',
        },
        {
          id: 'aleksey',
          name: 'Алексей Морозов',
          role: 'Сметалық-келісімшарт бөлімінің басшысы',
          experience:
            'Тәжірибесі 11 жыл. ЖСҚ дәл есептеу, тапсырыс беруші бюджетін оңтайландыру және актілерді жабу.',
          image: '/src/assets/images/webp/team-aleksey.webp',
        },
        {
          id: 'aidos',
          name: 'Айдос Төлегенов',
          role: 'Құрылыс учаскесінің бастығы',
          experience:
            'Тәжірибесі 10 жыл. Бригадаларды күнделікті үйлестіру, қауіпсіздік техникасы және кестені сақтау.',
          image: '/src/assets/images/webp/team-aidos.webp',
        },
        {
          id: 'dmitry',
          name: 'Дмитрий Ковалев',
          role: 'Жабдықтау және логистика инженері',
          experience:
            'Тәжірибесі 9 жыл. Сертификатталған материалдарды зауыттардан кідіріссіз тікелей жеткізу.',
          image: '/src/assets/images/webp/team-dmitry.webp',
        },
        {
          id: 'madina',
          name: 'Мәдина Нұрғалиева',
          role: 'B2B-клиенттермен жұмыс жөніндегі жетекші',
          experience:
            'Тәжірибесі 8 жыл. Келісімшарттарды сүйемелдеу, тендерлік құжаттама және тапсырыс берушіге есептілік.',
          image: '/src/assets/images/webp/team-madina.webp',
        },
      ],
    },
    testimonials: {
      heading: 'Корпоративтік тапсырыс берушілердің пікірлері',
      items: [
        {
          id: 'kazlogistics',
          author: 'Нұрлан Бекмұратов',
          role: 'Даму жөніндегі директор',
          company: '«KazLogistics Group» ЖШС',
          quote:
            '«Ауданы 6 000 м² қойма терминалын салу үшін команданы тарттық. Жүйелі тәсіл ұнады: апта сайынғы фотоесептер, сметаны қатаң сақтау және нысанды мерзімінен 10 күн бұрын тапсыру.»',
        },
        {
          id: 'qazaq-retail',
          author: 'Сергей Ким',
          role: 'Операциялық директор',
          company: '«Qazaq Retail Development»',
          quote:
            '«Сауда орталықтары желісі ретінде біз үшін мерзімдер мен ҚҚС-пен жұмыс істеу өте маңызды. Мердігер инженерлік жұмыстарды ұйымдастырудың жоғары деңгейін көрсетіп, барлық орындаушылық құжаттаманы жедел жапты.»',
        },
        {
          id: 'steppe-agro',
          author: 'Әлібек Жұмабаев',
          role: 'Басқарушы серіктес',
          company: '«Steppe Agro Invest» ЖШС',
          quote:
            '«Құрылыс алаңында күн сайын бақылап тұруды қажет етпейтін сенімді серіктес. Басшы жобаға жеке өзі араласады, барлық техникалық мәселелер сауатты әрі артық бюрократиясыз шешілді.»',
        },
      ],
    },
    process: {
      heading: 'Жұмысты қалай бастаймыз',
      steps: [
        { num: '01', title: 'Өтінім және ТТ талдау' },
        { num: '02', title: 'Инженердің нысанға шығуы' },
        { num: '03', title: 'Сметаны дәл есептеу (24 сағат)' },
        { num: '04', title: 'Келісімшарт және алаңға шығу' },
      ],
    },
    leadForm: {
      heading: '24 сағат ішінде смета есебі мен коммерциялық ұсыныс алыңыз',
      subheading:
        'Бастапқы деректерді немесе жобалық құжаттаманы инженерлік-сметалық бөлімге жолдаңыз. Құнның егжей-тегжейлі есебін, жұмыс кестесін және аккредитацияға қажетті құжаттар пакетін дайындаймыз.',
      requisitesLabel: 'Заңды деректемелер',
      phoneLabel: 'Сату бөлімінің телефоны',
      emailLabel: 'Электрондық пошта',
      addressLabel: 'Астанадағы кеңсе',
      guaranteeTitle: 'Келісімшарттың ашық шарттары',
      guaranteeText:
        'ҚҚС төлеуші · КС-2 / КС-3 актілері · Бағаны келісімшартта бекіту · Астана және ҚР өңірлері бойынша инженердің шығуы',
      fields: {
        name: 'Сіздің атыңыз',
        namePlaceholder: 'Мысалы, Ербол Нұрланов',
        company: 'Компания атауы',
        companyPlaceholder: '«Компания атауы» ЖШС',
        phone: 'Байланыс телефоны',
        fileLabel: 'ТТ немесе жобаны тіркеу (PDF, DWG, XLSX — 20 МБ дейін)',
        fileHint: 'Файлды осында сүйреп апарыңыз немесе таңдау үшін басыңыз',
        fileSelect: 'Файл таңдау',
        fileRemove: 'Өшіру',
        submit: 'Есептеуге өтінім жіберу',
        submitting: 'Өтінім жіберілуде...',
      },
      errors: {
        nameRequired: 'Атыңызды көрсетіңіз',
        companyRequired: 'Ұйым атауын көрсетіңіз',
        phoneInvalid: 'ҚР телефон нөмірін дұрыс енгізіңіз (+7 7XX XXX-XX-XX)',
        fileTooLarge: 'Файл өлшемі 20 МБ-тан аспауы тиіс',
        fileInvalidType: 'Рұқсат етілген форматтар: PDF, DWG, XLSX, XLS',
        submitFailed: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе бізге қоңырау шалыңыз.',
      },
      success:
        'Рақмет! Өтініміңіз қабылданды. Смета инженері сізбен 2 сағат ішінде байланысады.',
      resetAction: 'Тағы бір өтінім жіберу',
    },
    footer: {
      legalName: '«Астана Сервис Групп» ЖШС',
      binLabel: 'БСН: 210140038340',
      address: 'Астана қ., Нұра ауданы, Қайым Мұхамедханов көшесі, 8-үй, 615-кеңсе',
      copyright: '© 2026 «Астана Сервис Групп» ЖШС. Барлық құқықтар қорғалған.',
      navTitle: 'Бөлімдер',
      contactsTitle: 'Деректемелер және байланыс',
    },
    mobileActions: {
      callLabel: 'Қоңырау шалу',
      whatsappLabel: 'WhatsApp-қа жазу',
    },
  },
};
