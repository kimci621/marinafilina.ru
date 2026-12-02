/* Единый источник контента сайта. Все тексты/ссылки/пути — здесь, а не в HTML.
   Тексты взяты из Figma-файла (Vqk4caBmuxaYm2lQ67wR11) — тот же файл, что уже
   вычитан в продакшн-проекте marina-landing (data/content.json). */

window.SITE_CONTENT = {
  brand: {
    name: 'Марина Филина',
    pseudonym: 'WithArt',
    role: 'Арт-директор и графический дизайнер',
  },

  meta: {
    // спрос по Wordstat (ноябрь 2026): «разработка фирменного стиля» ~5 300/мес, «бренд дизайнер» ~4 400,
    // «арт директор бренда» ~100, «внештатный арт директор» почти ноль
    title: 'Марина Филина — бренд-дизайнер и внештатный арт-директор. Разработка фирменного стиля',
    description: 'Бренд-дизайнер и внештатный арт-директор Марина Филина (WithArt). Разработка логотипа и фирменного стиля от 80 000 ₽, нейминг, брендбук. Арт-дирекшн подрядчиков: 20 часов в месяц за 50 000 ₽.',
  },

  nav: {
    links: [
      { label: 'Работы', href: '#work', cursorLabel: 'ОТКРЫТЬ' },
      { label: 'Обо мне', href: '#about', cursorLabel: 'ОТКРЫТЬ' },
      { label: 'Стоимость', href: '#terms', cursorLabel: 'ОТКРЫТЬ' },
      { label: 'Написать', href: '#contact', cursorLabel: 'НАПИСАТЬ', cta: true },
    ],
  },

  hero: {
    lines: [
      ['Внештатный', 'арт-директор'],
      [{ text: 'бренда.', accent: true }],
    ],
    sub: 'Я Марина Филина, бренд-дизайнер. Беру визуал бренда на себя, чтобы вы занимались стратегией, а бренд не расползался на десяток случайных решений.',
    scrollLabel: 'Смотреть работы',
  },

  strip: ['Логотип', 'Нейминг', 'Фирменный стиль', 'Айдентика', 'Гайдлайны', 'Арт-дирекшн', 'Tone of Voice', 'Генеративная графика'],

  work: {
    eyebrowIndex: '01',
    eyebrowLabel: 'Избранные работы',
    intro: 'Эти пять проектов я довела до системы, которая работает без меня: подрядчики открывают брендбук и не задают лишних вопросов.',
    cta: { title: 'Шестой проект может быть вашим', linkText: 'Написать', suffix: ' и обсудить бренд на бесплатной консультации' },
    projects: [
      {
        slug: 'faculty-amm',
        seoTitle: 'Редизайн фирменного стиля факультета ПММ ВГУ — кейс Марины Филиной', // <title> страницы кейса
        index: 'P.01',
        color: 'a',
        title: 'Факультет ПММ ВГУ',
        subtitle: 'Редизайн фирменного стиля',
        cardDescription: 'К 55-летию факультета: логотип, цвето-знаковая система по направлениям и генеративная графика, которая сама собирает визуал к любому поводу.',
        description: 'Нужно было обновить айдентику, с которой факультет прожил 25 лет, и не отнять у выпускников и преподавателей знак, к которому они привыкли. Я сохранила математическую логику знака и разложила её на систему цветов и обозначений, свою для каждого направления. А ещё написала генеративный алгоритм: графику к новому поводу факультет получает без дизайнера в штате.',
        services: ['Логотип', 'Фирменный стиль', 'Гайдлайны', 'Брошюры и каталог', 'Генеративная графика'],
        covers: ['images/projects/faculty-amm/cover-1.webp', 'images/projects/faculty-amm/cover-2.webp', 'images/projects/faculty-amm/cover-3.webp'],
        photos: [
          { src: 'images/projects/faculty-amm/main.webp', mobile: 'images/projects/faculty-amm/main-mobile.webp', wide: true },
          { src: 'images/projects/faculty-amm/a4-1.webp' },
          { src: 'images/projects/faculty-amm/a4-2.webp' },
          { src: 'images/projects/faculty-amm/banner.webp', mobile: 'images/projects/faculty-amm/banner-mobile.jpg', wide: true },
          { src: 'images/projects/faculty-amm/busstop.webp', mobile: 'images/projects/faculty-amm/busstop-mobile.webp', wide: true },
          { src: 'images/projects/faculty-amm/shopper.webp' },
          { src: 'images/projects/faculty-amm/tshirt.webp' },
        ],
      },
      {
        slug: 'syntepart',
        seoTitle: 'Ребрендинг завода Syntepart: нейминг, логотип, фирменный стиль — кейс Марины Филиной', // <title> страницы кейса
        index: 'P.02',
        color: 'b',
        title: 'Механический завод Syntepart',
        subtitle: 'Нейминг, логотип, фирменный стиль, позиционирование, иллюстрации, носители',
        cardDescription: 'Ребрендинг механического завода с полувековой историей: новое имя, логотип и визуальная система, выросшие из его наследия.',
        description: 'Завод работал с советских времён и держался на репутации у заказчиков. Нужно было перевести это наследие на язык, понятный B2B-рынку сегодня, и не превратить завод в очередное безликое производство. Имя, логотип и визуальную систему я строила на его собственной истории.',
        services: ['Нейминг', 'Логотип', 'Фирменный стиль', 'Иллюстрации'],
        covers: ['images/projects/syntepart/cover-1.webp', 'images/projects/syntepart/cover-2.webp', 'images/projects/syntepart/cover-3.webp'],
        photos: [
          { src: 'images/projects/syntepart/main.webp', mobile: 'images/projects/syntepart/main-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/apparel.webp', mobile: 'images/projects/syntepart/apparel-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/b-c.webp' },
          { src: 'images/projects/syntepart/beer.webp', mobile: 'images/projects/syntepart/beer-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/books.webp' },
          { src: 'images/projects/syntepart/cliche.webp', mobile: 'images/projects/syntepart/cliche-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/font.webp', mobile: 'images/projects/syntepart/font-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/hoodie.webp' },
          { src: 'images/projects/syntepart/park.webp' },
          { src: 'images/projects/syntepart/posters.webp', mobile: 'images/projects/syntepart/posters-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/shopper.webp', mobile: 'images/projects/syntepart/shopper-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/storage.webp' },
          { src: 'images/projects/syntepart/tracker.webp' },
          { src: 'images/projects/syntepart/warn.webp', mobile: 'images/projects/syntepart/warn-mobile.webp', wide: true },
          { src: 'images/projects/syntepart/eng.webp' },
          { src: 'images/projects/syntepart/ru.webp' },
        ],
      },
      {
        slug: 'fittin',
        seoTitle: 'Редизайн фирменного стиля IT-компании Fittin — кейс Марины Филиной', // <title> страницы кейса
        index: 'P.03',
        color: 'c',
        title: 'IT-компания Fittin',
        subtitle: 'Редизайн фирменного стиля',
        cardDescription: 'Компания переключилась на мобильную разработку, и айдентику пришлось строить заново: логотип и фирменный стиль под новую аудиторию.',
        description: 'Компания сменила продукт, и старая айдентика больше не отвечала ни новому рынку, ни новой аудитории. Подкрашивать старый стиль было бессмысленно, поэтому я собрала систему заново, от логотипа до тона коммуникации, под мобильные продукты и людей, которые их выбирают.',
        services: ['Логотип', 'Фирменный стиль', 'Айдентика'],
        covers: ['images/projects/fittin/cover-1.webp', 'images/projects/fittin/cover-2.webp', 'images/projects/fittin/cover-3.webp'],
        photos: [
          { src: 'images/projects/fittin/main.webp', mobile: 'images/projects/fittin/main-mobile.webp', wide: true },
          { src: 'images/projects/fittin/abc.webp', mobile: 'images/projects/fittin/abc-mobile.webp', wide: true },
          { src: 'images/projects/fittin/book.webp', mobile: 'images/projects/fittin/book-mobile.webp', wide: true },
          { src: 'images/projects/fittin/c-d.webp', mobile: 'images/projects/fittin/c-d-mobile.webp', wide: true },
          { src: 'images/projects/fittin/card.webp' },
          { src: 'images/projects/fittin/guide.webp', wide: true },
          { src: 'images/projects/fittin/idea.webp', mobile: 'images/projects/fittin/idea-mobile.webp', wide: true },
          { src: 'images/projects/fittin/logo.webp', mobile: 'images/projects/fittin/logo-mobile.webp', wide: true },
          { src: 'images/projects/fittin/posters.webp', mobile: 'images/projects/fittin/posters-mobile.webp', wide: true },
          { src: 'images/projects/fittin/q-r.webp' },
          { src: 'images/projects/fittin/strip.webp', mobile: 'images/projects/fittin/strip-mobile.webp', wide: true },
          { src: 'images/projects/fittin/decode.webp' },
          { src: 'images/projects/fittin/id.webp' },
        ],
      },
      {
        slug: 'flysurf',
        seoTitle: 'Логотип и фирменный стиль FLY & SURF — кейс Марины Филиной', // <title> страницы кейса
        index: 'P.04',
        color: 'd',
        title: 'FLY & SURF',
        subtitle: 'Логотип, фирменный стиль, носители, дизайн сцены',
        cardDescription: 'Айдентика для премиального серфинга и водного отдыха без открыточных клише и спортивного минимализма: логотип, стиль, мерч и оформление площадки к открытию.',
        description: 'В премиум-сегменте серфинга и водного отдыха визуал обычно скатывается либо в открыточный туризм, либо в спортивный минимализм. Я пошла третьим путём и собрала айдентику, мерч и оформление площадки к открытию. Премиальность должна читаться сразу: на флаге, футболке, подарочном сертификате.',
        services: ['Логотип', 'Фирменный стиль', 'Носители', 'Дизайн сцены'],
        covers: ['images/projects/flysurf/cover-1.webp', 'images/projects/flysurf/cover-2.webp', 'images/projects/flysurf/cover-3.webp'],
        photos: [
          { src: 'images/projects/flysurf/main.webp', mobile: 'images/projects/flysurf/main-mobile.webp', wide: true },
          { src: 'images/projects/flysurf/ad.webp' },
          { src: 'images/projects/flysurf/ad-real.webp' },
          { src: 'images/projects/flysurf/banner.webp' },
          { src: 'images/projects/flysurf/blue-rash.webp' },
          { src: 'images/projects/flysurf/blue-tshirt.webp' },
          { src: 'images/projects/flysurf/cert.webp' },
          { src: 'images/projects/flysurf/cert-real.webp' },
          { src: 'images/projects/flysurf/dark-rash.webp' },
          { src: 'images/projects/flysurf/evening.webp' },
          { src: 'images/projects/flysurf/flag.webp' },
          { src: 'images/projects/flysurf/flyers.webp', mobile: 'images/projects/flysurf/flyers-mobile.webp', wide: true },
          { src: 'images/projects/flysurf/logo.webp', mobile: 'images/projects/flysurf/logo-mobile.webp', wide: true },
          { src: 'images/projects/flysurf/night.webp' },
          { src: 'images/projects/flysurf/stamp.webp' },
        ],
      },
      {
        slug: 'manipula',
        seoTitle: 'Фирменный стиль сети салонов красоты MANIPULA — кейс Марины Филиной', // <title> страницы кейса
        index: 'P.05',
        color: 'e',
        title: 'Сеть салонов красоты MANIPULA',
        subtitle: 'Логотип, фирменный стиль, носители',
        cardDescription: 'Два салона с разной аудиторией у одного владельца и общий принцип айдентики, на котором сеть может расти дальше.',
        description: 'Один предприниматель, два салона с разной аудиторией и разным позиционированием. Нужно было, чтобы оба узнавались как одна сеть и не спорили друг с другом визуально. Я построила единый принцип, по которому дальше можно открывать третий, пятый, десятый салон без нового брифа дизайнеру.',
        services: ['Логотип', 'Фирменный стиль', 'Носители'],
        covers: ['images/projects/manipula/cover-1.webp', 'images/projects/manipula/cover-2.webp', 'images/projects/manipula/cover-3.webp'],
        photos: [
          { src: 'images/projects/manipula/main.webp', mobile: 'images/projects/manipula/main-mobile.webp', wide: true },
          { src: 'images/projects/manipula/chair.webp', mobile: 'images/projects/manipula/chair-mobile.webp', wide: true },
          { src: 'images/projects/manipula/cilent.webp' },
          { src: 'images/projects/manipula/cup.webp' },
          { src: 'images/projects/manipula/flyer.webp' },
          { src: 'images/projects/manipula/gen-1.webp' },
          { src: 'images/projects/manipula/gen-2.webp' },
          { src: 'images/projects/manipula/gen-3.webp' },
          { src: 'images/projects/manipula/gen-4.webp' },
          { src: 'images/projects/manipula/glasses.webp' },
          { src: 'images/projects/manipula/master.webp' },
          { src: 'images/projects/manipula/phrase1.webp' },
          { src: 'images/projects/manipula/phrase2.webp' },
          { src: 'images/projects/manipula/posters.webp', mobile: 'images/projects/manipula/posters-mobile.webp', wide: true },
          { src: 'images/projects/manipula/profile.webp', mobile: 'images/projects/manipula/profile-mobile.webp', wide: true },
          { src: 'images/projects/manipula/stories.webp', mobile: 'images/projects/manipula/stories-mobile.webp', wide: true },
          { src: 'images/projects/manipula/wallpaper.webp' },
        ],
      },
    ],
  },

  about: {
    eyebrowIndex: '02',
    eyebrowLabel: 'Обо мне',
    title: 'Арт-дирекшн и дизайн в одних руках',
    lead: [
      'Ядро бренда делаю сама: логотип, нейминг, фирменный стиль, голос бренда (Tone of Voice). Подрядчиков на рекламу, SMM, печать и съёмки веду лично. Вместо арт-директора и отдельного дизайнера у вас один человек, который видит стратегию бренда и доводит её до пикселя.',
      'Отдельно беру нетиповые задачи, на которые в брендбуке нет ответа.',
    ],
    photo: { src: 'images/about/marina.webp', alt: 'Марина Филина' },
    profile: {
      name: 'Марина Филина',
      role: 'Арт-директор и графический дизайнер',
      agenciesLabel: 'Работала в агентствах из топ-10 России',
      agencies: [
        { name: 'Red Collar', years: '2023–2024', site: 'redcollar.ru' },
        { name: 'ОЧЕНЬ', years: '2025–2026', site: 'ochen.digital' },
      ],
      agenciesNote: 'Оба агентства в топ-10 рейтингов Tagline, Рейтинга Рунета, Workspace и Ruward. В ваш проект приношу ту же планку, которую там держат штатные арт-директора.',
    },
    stepsTitle: 'Как я работаю',
    steps: [
      {
        action: 'Веду каждого подрядчика лично: подбираю референсы, разбираю макеты, на созвоне показываю руками, как сделать лучше',
        result: 'Работа арт-директора не ложится на вас. К вам приходит готовый результат, который остаётся только согласовать',
      },
      {
        action: 'Перевожу смыслы бренда в визуальную систему и слежу, чтобы каждый новый подрядчик её не размывал',
        result: 'Новому исполнителю хватает брендбука и короткой постановки: текст, формат, где будет размещено. Созвон с объяснениями «на пальцах» не нужен',
      },
      {
        action: 'Пишу техзадания на языке каждого исполнителя: дизайнера, типографии, фотографа, SMM-специалиста, видеографа',
        result: 'Задачу понимают с первого раза. Правок меньше, и вы не платите за переделки',
      },
    ],
  },

  terms: {
    eyebrowIndex: '03',
    eyebrowLabel: 'Формат и стоимость',
    title: 'Три формата работы',
    // разовый проект: логотип и стиль от 80 тыс. (решение заказчика); нейминг и брендбук = 0,75 от рынка:
    // нейминг у агентств от ~100 тыс., мини-брендбук от ~200 тыс. (обзор цен, октябрь 2026)
    offers: [
      {
        label: 'Резерв часов',
        value: '50 000 ₽',
        unit: '20 часов в месяц',
        note: 'Дешевле штатного арт-директора и без обязательств работодателя.',
      },
      {
        label: 'Разовый проект',
        value: 'от 80 000 ₽',
        unit: 'логотип и фирменный стиль',
        note: 'Знак, цвета, шрифты и ключевые носители. Нейминг: от 75 000 ₽. Брендбук: от 150 000 ₽. Tone of Voice, носители и иллюстрации: по задаче.',
      },
      // экспресс: 15 000 ₽ - выше автомата Иронова (12 900 ₽) и около 6 часов по ставке резерва (проверка цен 02.12.2026);
      // объём и срок ждут подтверждения заказчика
      {
        label: 'Экспресс-логотип',
        value: '15 000 ₽',
        unit: 'знак за 3-5 дней',
        note: 'Концепции собираю в нейросетях, геометрию, кириллицу и вектор довожу вручную. Два варианта знака, один круг правок, файлы SVG и PNG. Без стратегии и фирменного стиля.',
      },
    ],
    rows: [
      { label: 'Как устроено', text: 'Часы закрепляются в расписании на неделю вперёд. В эти часы я работаю только над вашим брендом и не беру других клиентов.' },
      { label: 'Что делаю', text: 'Ядро бренда, арт-дирекшн подрядчиков, техзадания для исполнителей, нетиповые задачи за рамками брендбука.' },
      { label: 'Чего не делаю', text: 'Менеджмент: сроки, бюджет и поиск подрядчиков остаются за вами. Я отвечаю за качество визуала и за то, чтобы он работал на цели бренда.' },
      { label: 'Связь', text: 'Созвоны в зарезервированные часы, без чатов 24/7. Работа вне расписания стоит вдвойне, и о ней нужно предупредить за 24 часа.' },
      { label: 'Рекомендации', text: 'Порекомендовали меня, и клиент оплатил заказ: вы получаете 10% от суммы. Самозанятым, ИП и компаниям перевожу деньгами по чеку или счёту, частным лицам засчитываю в оплату моих услуг. Клиенту достаточно назвать ваше имя в первом сообщении.' },
    ],
  },

  contact: {
    eyebrowIndex: '04',
    eyebrowLabel: 'Контакт',
    title: 'Расскажите о своих задачах на бесплатной консультации.',
    caseTitle: 'Нужна такая же система для вашего бренда?',
    subtitle: 'Напишите пару строк о бренде и задаче. Я отвечу и предложу время для бесплатного созвона: разберём, что нужно бренду, и решим, какой формат вам подойдёт.',
    email: 'marine.owl@yandex.ru',
    copyLabel: 'Скопировать',
    copiedLabel: 'Скопировано',
    telegram: { handle: '@rin_akagi', href: 'https://t.me/rin_akagi' },
    phone: '+7 (903) 650-65-99',
    socialsLabel: 'Соцсети',
    socials: [
      { label: 'Instagram', handle: '@marina_withart', href: 'https://www.instagram.com/marina_withart' },
      { label: 'Behance', handle: 'marinafilina', href: 'https://www.behance.net/marinafilina' },
      { label: 'VK', handle: 'kuriocity', href: 'https://vk.ru/kuriocity' },
      { label: 'LinkedIn', handle: 'Марина Филина', href: 'https://www.linkedin.com/in/marina-f-a2561410b/' },
      { label: 'Threads', handle: '@marina_withart', href: 'https://www.threads.com/@marina_withart' },
    ],
  },

  caseLabels: {
    description: 'О проекте',
    contact: 'Связаться',
    next: 'Следующие работы',
  },

  footer: {
    copyright: '© 2026 Марина Филина · WithArt',
    credit: 'Сделал Amir Latipov, @amir_ltpf',
    creditHref: 'https://t.me/amir_ltpf',
  },
};
