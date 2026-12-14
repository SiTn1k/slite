// Єдине джерело правди для сайту. Телефони, бренд, послуги й прапорці правляться тільки тут.

export type CategoryId = 'plumbing' | 'electrical' | 'solar' | 'tiling' | 'drywall' | 'plastering';

export interface Phone {
  name: string;
  /** Показати в тексті, напр. "098 936 61 51" */
  display: string;
  /** Для tel: та sms:, міжнародний формат */
  e164: string;
}

export interface Service {
  id: string;
  category: CategoryId;
  title: string;
  description: string;
  icon: string;
}

export const site = {
  name: 'MAYA',
  instagram: 'https://www.instagram.com/santekhnik_cherkasyy?gwpx=bG52NDlnZ2Y2ZHpn',
  tiktok: 'https://www.tiktok.com/@santekhnik_cherkasyy?_r=1&_t=ZS-9BxPNiRyEMO',
  facebook: 'https://www.facebook.com/share/1EZmMcEYK9/?mibextid=wwXIfr',
  threads: 'https://www.threads.com/@santekhnik_cherkasy?igshid=NTc4MTIwNjQ2YQ==',
  tagline: 'Сантехніка, електрика, плиточні, гіпсокартон і штукатурні роботи',
  area: 'Черкаси та Черкаська область',
  areaShort: 'по місту та області',

  /** Заповніть, коли буде домен, наприклад "https://example.com". Тоді з'являться canonical і og:url. */
  domain: 'https://santehnik-cherkasy.com',

  /** Номер, на якому відкривається чат Viber (може відрізнятися від номерів для дзвінків). */
  viber: '+380970069267',

  /**
   * ID потоку Google Analytics 4. Сайт його нікуди не підключає напряму — це лише
   * довідкове значення для налаштування GA4 Configuration тегу всередині GTM
   * (tagmanager.google.com). Див. README, розділ "Аналітика".
   */
  gaId: 'G-QYHB5MCHD0',

  /** ID контейнера Google Tag Manager. Порожньо = GTM вимкнено. Вантажиться статично в <head>. */
  gtmId: 'GTM-TJWXJKCR',

  /**
   * Google Ads conversion ID. Вантажиться напряму в <head> (не через GTM): контейнер
   * GTM-TJWXJKCR не підтримує supportGtagConfigs, через що нові теги в ньому не
   * прив'язуються до правил спрацювання (мертвий код). Порожньо = вимкнено.
   */
  googleAdsId: 'AW-17611423112',

  /** Google Ads conversion labels (customer 6122434521). Порожньо = конверсія не шлеться. */
  googleAdsLabels: { call: 'UKcLCIyhzbIdEIj7481B', lead: 'x_0qCI-hzbIdEIj7481B' },

  /** Посилання на Telegram-канал. */
  telegramChannel: 'https://t.me/santehnik_cherkasy',

  /** Нік особистого Telegram-акаунта для кнопки написання. */
  telegramContact: 'alex12031986',

  /** Порожньо = форма не надсилається нікуди, лише дзвінок або Viber. Див. README, розділ "Форма". */
  formEndpoint: '',

  flags: {
    // TO CONFIRM WITH OWNER: чи показувати номер Олеся (електрика).
    showOlesPhone: true,
    // TO CONFIRM WITH OWNER: чи підтверджені послуги із сонячних панелей.
    // false = показуємо лише коротку нейтральну картку без переліку послуг.
    solarConfirmed: false,
  },

  phones: {
    andriy: [
      { name: 'Диспетчер', display: '098 936 61 51', e164: '+380989366151' },
      { name: 'Виконавчий директор', display: '093 468 05 02', e164: '+380934680502' },
      { name: 'Головний майстер', display: '093 257 70 05', e164: '+380932577005' },
    ] satisfies Phone[],
    oles: { name: 'Диспетчер', display: '097 006 92 67', e164: '+380970069267' } satisfies Phone,
  },
};

export const categories: Record<CategoryId, { title: string; lead: string; icon: string }> = {
  plumbing: { title: 'Сантехніка', lead: 'Монтаж, заміна та підключення в квартирі й будинку.', icon: 'drop' },
  electrical: { title: 'Електрика', lead: 'Електромонтаж, проводка, щити, розетки й світло.', icon: 'bolt' },
  solar: { title: 'Сонячні панелі', lead: 'Зателефонуйте, щоб обговорити завдання.', icon: 'sun' },
  tiling: { title: 'Плиточні роботи', lead: 'Укладання плитки та керамограніту на стіни й підлогу.', icon: 'tiles' },
  drywall: { title: 'Гіпсокартон', lead: 'Монтаж гіпсокартонних конструкцій: стелі, стіни, ніші.', icon: 'drywall' },
  plastering: { title: 'Штукатурні роботи', lead: 'Машинна, ручна та цементно-піщана штукатурка стін.', icon: 'plaster' },
};

export const services: Service[] = [
  // Сантехніка (з реклами власника)
  { id: 'heater', category: 'plumbing', title: 'Монтаж водонагрівачів', description: 'Встановлення бойлера та водонагрівача будь-якої складності.', icon: 'heater' },
  { id: 'bath', category: 'plumbing', title: 'Унітази, ванни, мийки', description: 'Встановлення унітаза, ванни, раковини й мийки.', icon: 'bath' },
  { id: 'fixtures', category: 'plumbing', title: 'Сантехнічні прилади', description: 'Монтаж і демонтаж.', icon: 'sink' },
  { id: 'meters', category: 'plumbing', title: 'Лічильники води', description: 'Встановлення та заміна водяних лічильників.', icon: 'meter' },
  { id: 'towel', category: 'plumbing', title: 'Сушки для рушників', description: 'Встановлення та заміна.', icon: 'towel' },
  { id: 'machines', category: 'plumbing', title: 'Посудомийні та пральні машини', description: 'Підключення пральної та посудомийної машини.', icon: 'washer' },
  { id: 'radiators', category: 'plumbing', title: 'Радіатори опалення', description: 'Монтаж і заміна радіаторів опалення.', icon: 'radiator' },
  { id: 'pipes', category: 'plumbing', title: 'Труби', description: 'Заміна водопровідних і каналізаційних труб у квартирі та будинку.', icon: 'pipes' },
  { id: 'floor', category: 'plumbing', title: 'Тепла підлога', description: 'Монтаж теплої підлоги.', icon: 'floor' },
  { id: 'mixers', category: 'plumbing', title: 'Змішувачі', description: 'Заміна та ремонт змішувачів на кухні й у ванній.', icon: 'mixer' },

  // Електрика (з реклами власника)
  { id: 'electro', category: 'electrical', title: 'Електромонтажні роботи', description: 'Для квартир і будинків.', icon: 'wiring' },
  { id: 'wiring', category: 'electrical', title: 'Заміна проводки', description: 'Заміна електропроводки.', icon: 'cable' },
  { id: 'panels', category: 'electrical', title: 'Електрощити', description: 'Встановлення та заміна електрощитів.', icon: 'panel' },
  { id: 'fittings', category: 'electrical', title: 'Світильники, розетки, вимикачі', description: 'Встановлення та заміна світильників, розеток і вимикачів.', icon: 'socket' },
  { id: 'repair', category: 'electrical', title: 'Дрібний ремонт електрики', description: 'Ремонт електрики.', icon: 'wrench' },

  // Плиточні роботи (з реклами MAYA)
  { id: 'tile-standard', category: 'tiling', title: 'Укладання плитки', description: 'Стандартний формат 30×60 або 60×60 см — стіни та підлога.', icon: 'tiles' },
  { id: 'tile-large', category: 'tiling', title: 'Великоформатний керамограніт', description: 'Плитка від 60×120 см і більше — складний монтаж.', icon: 'tiles' },
  { id: 'tile-cut', category: 'tiling', title: 'Підрізка (запил) під 45°', description: 'Акуратна підрізка керамічної плитки та керамограніту.', icon: 'tiles' },
  { id: 'tile-grout', category: 'tiling', title: 'Затирання швів', description: 'Цементною або епоксидною фугою.', icon: 'tiles' },
  { id: 'tile-cutout', category: 'tiling', title: 'Вирізання отворів', description: 'Під розетки, труби та інші елементи.', icon: 'tiles' },

  // Гіпсокартон (з реклами MAYA)
  { id: 'drywall-ceiling', category: 'drywall', title: 'Гіпсокартон стельовий', description: 'Монтаж стельових гіпсокартонних конструкцій у 1 шар.', icon: 'drywall' },
  { id: 'drywall-wall', category: 'drywall', title: 'Гіпсокартон стіновий', description: 'Монтаж стінових гіпсокартонних перегородок у 1 шар.', icon: 'drywall' },
  { id: 'drywall-double', category: 'drywall', title: 'Гіпсокартон у 2 шари', description: 'Складні конструкції: ніші, короби, підвісні елементи.', icon: 'drywall' },
  { id: 'drywall-insul', category: 'drywall', title: 'Монтаж утеплювача', description: 'Встановлення утеплювача під гіпсокартон.', icon: 'drywall' },
  { id: 'drywall-putty', category: 'drywall', title: 'Шпаклювання та фарбування', description: 'Шпаклювання, фарбування, монтаж складних елементів.', icon: 'drywall' },

  // Штукатурні роботи (з реклами MAYA)
  { id: 'plaster-machine', category: 'plastering', title: 'Машинна штукатурка', description: 'Гіпсова машинна штукатурка стін.', icon: 'plaster' },
  { id: 'plaster-hand', category: 'plastering', title: 'Ручна штукатурка стін', description: 'Традиційне нанесення штукатурки вручну.', icon: 'plaster' },
  { id: 'plaster-cement', category: 'plastering', title: 'Цементно-піщана штукатурка', description: 'Штукатурка цементно-піщаним розчином.', icon: 'plaster' },
  { id: 'plaster-prime', category: 'plastering', title: 'Ґрунтування стін', description: 'Підготовка поверхні перед штукатуркою.', icon: 'plaster' },
  { id: 'plaster-beacons', category: 'plastering', title: 'Встановлення маяків', description: 'Встановлення маяків для рівної штукатурки.', icon: 'plaster' },
  { id: 'plaster-mesh', category: 'plastering', title: 'Армування сіткою', description: 'Армування поверхні сіткою перед штукатуркою.', icon: 'plaster' },
  { id: 'plaster-corners', category: 'plastering', title: 'Вирівнювання кутів та укосів', description: 'Акуратне вирівнювання кутів та укосів.', icon: 'plaster' },

  // Сонячні панелі: ЦІ ПОСЛУГИ НЕ ПІДТВЕРДЖЕНІ ВЛАСНИКОМ (solarConfirmed=false).
  // TO CONFIRM WITH OWNER: підтвердити або виправити перелік перед вмиканням прапорця.
  { id: 'solar-mount', category: 'solar', title: 'Монтаж сонячних панелей', description: 'Монтаж сонячних панелей.', icon: 'solar' },
  { id: 'solar-grid', category: 'solar', title: 'Підключення до електромережі будинку', description: 'Підключення сонячних систем до електромережі будинку.', icon: 'plug' },
  { id: 'solar-consult', category: 'solar', title: 'Консультація щодо підбору рішення', description: 'Консультація щодо підбору рішення.', icon: 'sun' },
];

export const whyUs = [
  'Зрозуміле обговорення вартості до початку робіт',
  'Увага до деталей монтажу',
  'Рішення під конкретне завдання',
  'Зручний зв’язок телефоном',
  'Робота у квартирах і будинках',
];

export const steps = [
  { title: 'Зателефонуйте й опишіть завдання', text: 'Розкажіть, що потрібно встановити, замінити чи підключити.' },
  { title: 'Уточніть обсяг і орієнтовну вартість', text: 'Вартість залежить від обсягу, складності робіт і матеріалів.' },
  { title: 'Узгодьте деталі виконання', text: 'Домовтеся про деталі робіт перед початком.' },
];

export const faq = [
  {
    q: 'Як дізнатися вартість робіт?',
    a: 'Вартість залежить від обсягу, складності робіт і матеріалів. Зателефонуйте й опишіть завдання: уточнимо обсяг та назвемо орієнтовну вартість.',
  },
  {
    q: 'Чи працюєте ви в моєму районі?',
    a: 'Ми працюємо в Черкасах та області. Зателефонуйте, щоб підтвердити, чи зможемо виконати роботу за вашою адресою.',
  },
  {
    q: 'Що розповісти, якщо потрібен сантехнік?',
    a: 'Коротко опишіть завдання: що потрібно встановити, замінити чи підключити, і де саме, у квартирі чи будинку.',
  },
  {
    q: 'Які електромонтажні роботи ви виконуєте?',
    a: 'Електромонтажні роботи, заміну проводки, встановлення електрощитів, світильників, розеток і вимикачів, а також дрібний ремонт електрики.',
  },
  {
    q: 'Чи можна обговорити встановлення сонячних панелей?',
    a: 'Так. Зателефонуйте й опишіть завдання, і ми обговоримо, що саме потрібно зробити.',
  },
  {
    q: 'Чи можна викликати сантехніка додому в Черкасах?',
    a: 'Так. Зателефонуйте диспетчеру й опишіть завдання: заміна змішувача, труб, встановлення унітаза чи бойлера. Ми підтвердимо, чи можемо виїхати за вашою адресою.',
  },
  {
    q: 'Чи підключаєте пральні та посудомийні машини?',
    a: 'Так, підключення пральних і посудомийних машин входить до наших послуг. Зателефонуйте й скажіть, де потрібне підключення.',
  },
  {
    q: 'Чи встановлюєте бойлери та водонагрівачі?',
    a: 'Так, виконуємо монтаж водонагрівачів і бойлерів будь-якої складності у квартирах і будинках.',
  },
  {
    q: 'Чи можна замовити заміну проводки та електрощита?',
    a: 'Так. Виконуємо заміну електропроводки, встановлення електрощитів, розеток, вимикачів і світильників у квартирах і будинках Черкас.',
  },
  {
    q: 'Що підготувати перед дзвінком?',
    a: 'Зазвичай достатньо коротко описати завдання та сказати, де потрібна робота, у квартирі чи будинку. Інші деталі уточнимо під час розмови.',
  },
];

/** Реальні роботи. Відео: public/work/<file>.mp4 + public/work/posters/<file>.webp; фото: public/work/<file>.jpg. */
export type Work = { file: string; kind: 'video' | 'photo'; stage: 'result' | 'process'; title: string; text: string; duration?: string };

export const works: Work[] = [
  { file: 'v5687', kind: 'video', stage: 'result', title: 'Опалення: колектор і котел', text: 'Розвели опалення від колектора, підключили котел.', duration: '0:23' },
  { file: 'photo-boiler', kind: 'photo', stage: 'result', title: 'Водонагрівач Ariston', text: 'Встановили водонагрівач і підключили воду та електрику.' },
  { file: 'v5691', kind: 'video', stage: 'result', title: 'Підключення бойлера', text: 'Бойлер на стіні, труби підведені та працюють.', duration: '0:09' },
  { file: 'v5693', kind: 'video', stage: 'result', title: 'Заміна стояків і лічильників', text: 'Нові труби в квартирі, встановлені лічильники води.', duration: '0:23' },
  { file: 'v5695', kind: 'video', stage: 'result', title: 'Стояки каналізації та холодної води', text: 'Замінили два стояки, вивели підключення під ванну й унітаз.', duration: '0:18' },
  { file: 'v5688', kind: 'video', stage: 'result', title: 'Розводка води в санвузлі', text: 'Нова розводка води, каналізація підготовлена.', duration: '0:20' },
  { file: 'v5689', kind: 'video', stage: 'result', title: 'Вузол водопідготовки', text: 'Замінили вузол із фільтром і кранами.', duration: '0:28' },
  { file: 'v5692', kind: 'video', stage: 'process', title: 'Демонтаж чавунної каналізації', text: 'Стара чавунна труба розсипається в руках: міняємо на нову.', duration: '0:51' },
  { file: 'v5696', kind: 'video', stage: 'process', title: 'Нова розводка труб', text: 'Труби прокладені, оздоблення стін ще попереду.', duration: '0:18' },
  { file: 'v5698', kind: 'video', stage: 'process', title: 'Приїзд на об’єкт', text: 'Перед монтажем бойлера довелося переробити стару розводку.', duration: '0:19' },
  { file: 'client-01', kind: 'video', stage: 'result', title: 'Заміна стояка та душової лійки', text: 'Сантехнічні роботи у ванній кімнаті.', duration: '2:59' },
  { file: 'client-02', kind: 'video', stage: 'result', title: 'Заміна дверного замка', text: 'Встановили новий дверний замок.', duration: '0:37' },
  { file: 'client-03', kind: 'video', stage: 'result', title: 'Роботи у ванній кімнаті', text: 'Виконання сантехнічних робіт.', duration: '0:51' },
  { file: 'client-04', kind: 'video', stage: 'result', title: 'Роботи на подвір’ї', text: 'Допомога з господарськими роботами на подвір’ї.', duration: '0:24' },
  { file: 'client-05', kind: 'video', stage: 'result', title: 'Діагностика опалювального котла', text: 'Перевірили роботу опалювального котла.', duration: '1:14' },
  { file: 'client-06', kind: 'video', stage: 'result', title: 'Заміна крана', text: 'Замінили кран у ванній кімнаті.', duration: '1:53' },
  { file: 'client-07', kind: 'video', stage: 'process', title: 'Заміна каналізаційної труби у водолікарні', text: 'Заміна каналізаційної труби у приміщенні водолікарні.', duration: '0:46' },
  { file: 'v9137', kind: 'video', stage: 'process', title: 'Відновлення дверної рами', text: 'Відновили пошкоджену дверну раму та лиштву.', duration: '0:47' },
  { file: 'client-08', kind: 'video', stage: 'result', title: 'Заміна каналізаційних труб', text: 'Замінили каналізаційні труби — ще один об’єкт виконано.', duration: '1:45' },
  { file: 'client-09', kind: 'video', stage: 'result', title: 'Заміна шланга душової кабіни', text: 'Замінили гнучкий шланг душової кабіни.', duration: '0:31' },
  { file: 'client-10', kind: 'video', stage: 'process', title: 'Обслуговування газового котла', text: 'Технічне обслуговування газового котла.', duration: '1:27' },
  { file: 'client-11', kind: 'video', stage: 'process', title: 'Діагностика змішувача', text: 'Оглянули змішувач, який потребує ремонту.', duration: '0:49' },
  { file: 'client-12', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:50' },
  { file: 'client-13', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '3:07' },
  { file: 'client-14', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '1:18' },
  { file: 'client-16', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '2:39' },
  { file: 'client-17', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:28' },
  { file: 'client-18', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:58' },
  { file: 'client-19', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:31' },
  { file: 'client-20', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '2:11' },
  { file: 'client-21', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '1:18' },
  { file: 'client-22', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:42' },
  { file: 'client-23', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '1:57' },
  { file: 'client-24', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '1:41' },
  { file: 'client-25', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '0:49' },
  { file: 'client-26', kind: 'video', stage: 'result', title: 'Сантехнічні роботи', text: 'Виконання сантехнічних робіт.', duration: '1:17' },
];

/** Телефони для показу: порядок = порядок кнопок. */
export function visiblePhones(): Phone[] {
  const list: Phone[] = [...site.phones.andriy];
  if (site.flags.showOlesPhone) list.push(site.phones.oles);
  return list;
}
