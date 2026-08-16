import { ChristmasTree, SpecialProject, ServicePrices } from '../types';

export const DEFAULT_SERVICE_PRICES: ServicePrices = {
  standPrice: 3500,        // Кованая подставка "Хвойный Двор" с водоемом
  garlandPrice: 8900,      // Профессиональная гирлянда Micro-LED (1000 огней)
  designerDecorPrice: 18500, // Авторский декор под ключ от декоратора
  installationPrice: 4500, // Бесшумная установка мастером
  januaryPickupPrice: 3900,// Эко-демонтаж и утилизация в январе
  removalBagPrice: 1200,   // Защитный хлопковый мешок для сбора иголок
  expressDeliveryPrice: 2500, // VIP экспресс-доставка
  mkadDeliveryPricePerKm: 50 // За МКАД (руб/км)
};

export const CHRISTMAS_TREES: ChristmasTree[] = [
  {
    id: 'nordmann-royal',
    name: 'Императорская Датская Пихта Нордмана',
    latinName: 'Abies nordmanniana "Royal Class"',
    origin: 'Дания, Питомник Фюн / Заповедные Леса',
    type: 'nordmann',
    grade: 'Императорский Сорт',
    rating: 4.98,
    fragranceRating: 4,
    needleDurabilityDays: 90,
    description: 'Абсолютный эталон дворянской новогодней роскоши. Шелковистая, глубинно-изумрудная хвоя с мягкими иголками, которые совершенно не колются и практически не осыпаются до 3 месяцев. Идеально пышная ярусная крона.',
    characteristics: [
      'Мягкая гипоаллергенная хвоя',
      'Отборный высший императорский класс',
      'Тонкий свежий бальзамический аромат',
      'Сохраняет безупречный вид до 90 дней'
    ],
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512474932049-78ac69eed38c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1545232979-fbf5920223d5?auto=format&fit=crop&w=1200&q=85'
    ],
    popular: true,
    heightOptions: [
      { heightMeters: 1.75, priceRub: 18900, recommendedRoomHeight: 'от 2.4 м', inStock: true },
      { heightMeters: 2.25, priceRub: 29500, recommendedRoomHeight: 'от 2.8 м', inStock: true },
      { heightMeters: 2.75, priceRub: 44000, recommendedRoomHeight: 'от 3.2 м', inStock: true },
      { heightMeters: 3.50, priceRub: 78000, recommendedRoomHeight: 'от 4.0 м', inStock: true },
      { heightMeters: 4.50, priceRub: 135000, recommendedRoomHeight: 'от 5.0 м (Атриумы)', inStock: true },
      { heightMeters: 6.00, priceRub: 240000, recommendedRoomHeight: 'от 6.5 м (Усадьбы)', inStock: true }
    ]
  },
  {
    id: 'alpine-snowy',
    name: 'Альпийская Заснеженная Пихта «Сказка Морозко»',
    latinName: 'Abies alba "Imperial Snow Platinum"',
    origin: 'Высокогорные питомники Зальцбурга',
    type: 'snow',
    grade: 'Золотая Коллекция',
    rating: 5.0,
    fragranceRating: 5,
    needleDurabilityDays: 85,
    description: 'Эксклюзивная заснеженная пихта с бархатистым покрытием из натурального целлюлозно-кварцевого состава. Воссоздает атмосферу заснеженного сказочного зимнего леса и русского подворья.',
    characteristics: [
      'Естественный экологичный заснеженный напыл',
      'Густые ветви под массивный хрустальный декор',
      'Альпийский морозный хвойный аромат',
      'Не требует частого полива'
    ],
    image: 'https://images.unsplash.com/photo-1512474932049-78ac69eed38c?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1512474932049-78ac69eed38c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=85'
    ],
    popular: true,
    isNew: true,
    heightOptions: [
      { heightMeters: 2.00, priceRub: 36000, recommendedRoomHeight: 'от 2.5 м', inStock: true },
      { heightMeters: 2.50, priceRub: 52000, recommendedRoomHeight: 'от 3.0 м', inStock: true },
      { heightMeters: 3.20, priceRub: 89000, recommendedRoomHeight: 'от 3.8 м', inStock: true },
      { heightMeters: 4.20, priceRub: 158000, recommendedRoomHeight: 'от 4.8 м', inStock: true }
    ]
  },
  {
    id: 'blue-spruce-majestic',
    name: 'Русская Голубая Ель «Серебряный Покров»',
    latinName: 'Picea pungens "Majestic Silver"',
    origin: 'Северные заповедные лесничества',
    type: 'spruce',
    grade: 'Дворянский Выбор',
    rating: 4.92,
    fragranceRating: 5,
    needleDurabilityDays: 60,
    description: 'Величественная ель с невероятным серебристо-голубым оттенком и насыщенным классическим ароматом настоящей русской зимы. Ветви плотные, упругие, идеально держат тяжелые хрустальные и деревянные игрушки.',
    characteristics: [
      'Благородная серебристо-голубая хвоя',
      'Яркий освежающий смолистый эфирный аромат',
      'Безупречная симметрия силуэта',
      'Прочные крепкие ветви под расписные шары'
    ],
    image: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1543258103-a62bdc06ff87?auto=format&fit=crop&w=1200&q=85'
    ],
    heightOptions: [
      { heightMeters: 1.80, priceRub: 22500, recommendedRoomHeight: 'от 2.4 м', inStock: true },
      { heightMeters: 2.30, priceRub: 34000, recommendedRoomHeight: 'от 2.9 м', inStock: true },
      { heightMeters: 2.80, priceRub: 51000, recommendedRoomHeight: 'от 3.3 м', inStock: true },
      { heightMeters: 3.60, priceRub: 92000, recommendedRoomHeight: 'от 4.2 м', inStock: true }
    ]
  },
  {
    id: 'fraser-gold',
    name: 'Пихта Фразера Премиум «Царская Наследие»',
    latinName: 'Abies fraseri "Fraser Gold"',
    origin: 'Европейские питомники высочайшего класса',
    type: 'fraser',
    grade: 'Императорский Сорт',
    rating: 4.96,
    fragranceRating: 5,
    needleDurabilityDays: 75,
    description: 'Праздничный выбор императорских дворов. Обладает чарующими нотками хвои и мандариновой цедры. Ветви слегка приподняты вверх, создавая конусообразный парадный силуэт.',
    characteristics: [
      'Уникальный цитрусово-смолистый аромат',
      'Ветви направлены вверх под углом 45°',
      'Серебристый испод хвои с отблеском',
      'Стойкость хвои до 75 дней'
    ],
    image: 'https://images.unsplash.com/photo-1545232979-fbf5920223d5?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1545232979-fbf5920223d5?auto=format&fit=crop&w=1200&q=85'
    ],
    heightOptions: [
      { heightMeters: 2.10, priceRub: 31000, recommendedRoomHeight: 'от 2.6 м', inStock: true },
      { heightMeters: 2.60, priceRub: 48000, recommendedRoomHeight: 'от 3.1 м', inStock: true },
      { heightMeters: 3.10, priceRub: 72000, recommendedRoomHeight: 'от 3.6 м', inStock: true },
      { heightMeters: 4.00, priceRub: 125000, recommendedRoomHeight: 'от 4.5 м', inStock: true }
    ]
  },
  {
    id: 'potted-living-nordmann',
    name: 'Живая Датская Ель в Дубовой Кадке «Купеческая»',
    latinName: 'Abies nordmanniana "Living Oak Edition"',
    origin: 'Живой корневой ком в грунте с питательным субстратом',
    type: 'potted',
    grade: 'Золотая Коллекция',
    rating: 4.99,
    fragranceRating: 4,
    needleDurabilityDays: 180,
    description: 'Экологичный выбор для ценителей русской природы. Живое дерево с сохранением всей корневой системы в дубовой кадке ручной работы с патинированными обручами. Весной ее можно высадить в загородном парке или усадьбе.',
    characteristics: [
      'Живое дерево с закрытой корневой системой',
      'Дизайнерская кадка из бондарного дуба',
      'Возможность последующей высадки в загородную усадьбу',
      'Не осыпается и радует всю зиму'
    ],
    image: 'https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&w=1200&q=85'
    ],
    popular: true,
    heightOptions: [
      { heightMeters: 1.50, priceRub: 28000, recommendedRoomHeight: 'от 2.1 м', inStock: true },
      { heightMeters: 1.90, priceRub: 42000, recommendedRoomHeight: 'от 2.5 м', inStock: true },
      { heightMeters: 2.40, priceRub: 68000, recommendedRoomHeight: 'от 3.0 м', inStock: true }
    ]
  },
  {
    id: 'grand-alpine-mansion',
    name: 'Гранд-Пихта «Усадебная Двусветная»',
    latinName: 'Abies nordmanniana "Atrium Superba"',
    origin: 'Эксклюзивный дворянский отбор высотой 5–8 метров',
    type: 'nordmann',
    grade: 'Императорский Сорт',
    rating: 5.0,
    fragranceRating: 4,
    needleDurabilityDays: 90,
    description: 'Дерево высшего представительского уровня для двусветных парадных залов, особняков, атриумов и консульств. Поставляется с артельной бригадой мастеров и декораторов.',
    characteristics: [
      'Высота от 5 до 8 метров с плотной равномерной кроной',
      'Монтаж спецбригадой с лазерной центровкой',
      'Включает тяжелое кованое гидро-основание весом 120 кг',
      'Персональное кураторство главного декоратора'
    ],
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=85'
    ],
    isNew: true,
    heightOptions: [
      { heightMeters: 5.00, priceRub: 195000, recommendedRoomHeight: 'от 5.5 м', inStock: true },
      { heightMeters: 6.50, priceRub: 320000, recommendedRoomHeight: 'от 7.0 м', inStock: true },
      { heightMeters: 8.00, priceRub: 490000, recommendedRoomHeight: 'от 8.5 м', inStock: true }
    ]
  }
];

export const SPECIAL_PROJECTS: SpecialProject[] = [
  {
    id: 'rublevka-estate',
    title: 'Усадьба на Николиной Горе',
    location: 'Рублёво-Успенское шоссе',
    treeName: 'Императорская Датская Пихта 5.5м',
    height: '5.5 метров',
    description: 'Оформление двусветного парадного зала усадьбы с 7-метровыми потолками. Монтаж артельной бригадой за 3 часа. 1500 хрустальных шаров Гусь-Хрустальный и традиционный сбитень с чаепитием.',
    imageUrl: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80',
    year: '2025'
  },
  {
    id: 'city-penthouse',
    title: 'Апартаменты в Башне Федерация',
    location: 'Москва-Сити',
    treeName: 'Заснеженная Сказка Морозко 3.5м',
    height: '3.5 метра',
    description: 'Подъем спецлифтом в ночной интервал. Ель с хлопковым заснежением и коллекцией палехских лаковых шаров ручной работы.',
    imageUrl: 'https://images.unsplash.com/photo-1512474932049-78ac69eed38c?auto=format&fit=crop&w=800&q=80',
    year: '2025'
  },
  {
    id: 'sochi-villa',
    title: 'Резиденция «Красная Поляна»',
    location: 'Сочи, Красная Поляна',
    treeName: 'Пихта Фразера Царское Наследие 4.0м',
    height: '4.0 метра',
    description: 'Доставка вертолетным трансфером в резиденцию в горах. Наполнение гостиной морозным ароматом свежей хвои и пряного коричного чая.',
    imageUrl: 'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?auto=format&fit=crop&w=800&q=80',
    year: '2025'
  }
];

