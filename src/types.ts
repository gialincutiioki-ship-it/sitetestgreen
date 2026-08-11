export interface HeightOption {
  heightMeters: number;
  priceRub: number;
  recommendedRoomHeight: string;
  inStock: boolean;
}

export interface ChristmasTree {
  id: string;
  name: string;
  latinName: string;
  origin: string;
  type: 'nordmann' | 'alpine' | 'spruce' | 'fraser' | 'potted' | 'snow' | 'ornament';
  grade: 'Императорский Сорт' | 'Дворянский Выбор' | 'Золотая Коллекция' | 'Ручная Работа';
  rating: number;
  fragranceRating: number; // 1 to 5
  needleDurabilityDays: number;
  description: string;
  characteristics: string[];
  image: string; // Primary image
  images?: string[]; // Gallery images
  popular?: boolean;
  isNew?: boolean;
  heightOptions: HeightOption[];
}

export interface HandcraftedOrnament {
  id: string;
  name: string;
  craftOrigin: string; // e.g., 'Гусь-Хрустальный', 'Палехская миниатюра', 'Вологодское кружево', 'Хохломская роспись'
  priceRub: number;
  description: string;
  image: string;
  inStock: boolean;
  material: string;
  piecesCount: number;
  badge?: string;
}

export interface ServicePrices {
  standPrice: number; // Кованая гидро-подставка "Хвойный Двор"
  garlandPrice: number; // Микро-LED гирлянда "Теплые Звезды"
  designerDecorPrice: number; // Авторский декор и наряжение под ключ
  installationPrice: number; // Бесшумная установка мастера
  januaryPickupPrice: number; // Эко-демонтаж и утилизация в январе
  removalBagPrice: number; // Защитный хлопковый мешок для сбора иголок
  expressDeliveryPrice: number; // VIP Экспресс-доставка к назначено часу
  mkadDeliveryPricePerKm: number; // Доставка за МКАД / область (руб/км)
}

export interface CartAddons {
  forgedStand?: boolean; // Кованая подставка с водоемом
  warmLedLights?: boolean; // Профессиональная гирлянда Micro-LED
  designerDecor?: boolean; // Авторский декор под ключ
  butlerInstallation?: boolean; // Бесшумная установка
  postHolidayPickup?: boolean; // Эко-демонтаж в январе
  removalBag?: boolean; // Защитный мешок "Хвойный Двор"
}

export interface CartItem {
  id: string;
  itemType: 'tree' | 'ornament';
  tree?: ChristmasTree;
  ornament?: HandcraftedOrnament;
  selectedHeightMeters?: number;
  heightPrice?: number;
  unitPrice: number;
  addons: CartAddons;
  quantity: number;
}

export type DeliveryTimeSlot = 
  | 'Утренний слободской (08:00 - 12:00)'
  | 'Дневной купеческий (12:00 - 17:00)'
  | 'Вечерний дворянский (17:00 - 22:00)'
  | 'Бесшумная ночная установка (22:00 - 06:00)';

export type ResidenceType =
  | 'Загородная усадьба / Особняк'
  | 'Пентхаус / Апартаменты'
  | 'Офис / Представительство'
  | 'Ресторан / Клуб';

export interface VIPOrderForm {
  fullName: string;
  phone: string;
  messenger: 'telegram' | 'whatsapp' | 'phone';
  residenceType: ResidenceType;
  city: string;
  address: string;
  ceilingHeightMeters: number;
  deliveryDate: string;
  deliveryTimeSlot: DeliveryTimeSlot;
  needsFloorProtection: boolean;
  wantsChampagneGreeting: boolean; // Традиционный сбитень / самовар или шампанское
  specialInstructions: string;
}

export interface SpecialProject {
  id: string;
  title: string;
  location: string;
  treeName: string;
  height: string;
  description: string;
  imageUrl: string;
  year: string;
}

export interface ContactPhone {
  id: string;
  number: string;
  label: string;
  isPrimary?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  time: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  clientName: string;
  phone?: string;
  lastUpdated: number;
  messages: ChatMessage[];
  unreadForAdmin?: boolean;
}

export interface QuickReply {
  id: string;
  title: string;
  text: string;
}


