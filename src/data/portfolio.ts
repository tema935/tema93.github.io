export type PhotoCategory =
  | 'Стрит'
  | 'Архитектура'
  | 'Плёнка и минимал'
  | 'Свет и природа';

export interface PhotoItem {
  id: string;
  title: string;
  category: PhotoCategory;
  src: string;
  aspectClass: string;
  year: string;
  dateLabel: string;
  location: string;
  camera: string;
  lens: string;
  settings: string;
  profile: string;
  isLocalUpload?: boolean;
}

export interface GearGroup {
  label: string;
  primary: string;
  details: string;
}

export interface StatRow {
  metric: string;
  previous: string;
  current: string;
  delta: string;
}

export interface FocalLengthStat {
  label: string;
  count: number;
  percent: number;
  note?: string;
}

export const PROFILE = {
  handle: 'tema93',
  name: 'Тёма',
  email: 'stepanov93555@gmail.com',
  unsplashUrl: 'https://unsplash.com/@tema93',
  githubUser: 'tema93',
  tagline: 'Sony A300 · CCD · RawTherapee',
  headline: 'Живой свет, старая оптика и честный цвет',
  lead: 'Сейчас снимаю на 10-мегапиксельную CCD-матрицу Sony A300 со старым стеклом Minolta и проявляю в RawTherapee. В архиве до церкви — период на Sony A58 с мануальными MC Zenitar-M2s и Юпитер-37А.',
  statsUpdatedAt: '23 декабря 2026',
  previousSnapshotAt: '20 декабря 2026',
};

export const HERO_PHOTO = {
  src: 'https://images.unsplash.com/photo-1792828210810-806926b66c09?q=80&w=1464&auto=format&fit=crop',
  alt: 'Контровой свет сквозь зелёную листву с винтажным бликом',
  caption: 'Контровой свет · Октябрь 2026 · Sony A58',
};

/**
 * 18 отобранных кадров из 50 с Unsplash @tema93.
 * Граница камер: первый выложенный кадр с Sony A300 — церковь от 31 октября 2026.
 * Всё более раннее снято на Sony A58 с мануальными MC Zenitar-M2s и Юпитер-37А.
 */
export const INITIAL_PHOTOS: PhotoItem[] = [
  // Стрит и андеграунд (Sony A300)
  {
    id: 'street-graffiti',
    title: 'Теги на старом окне',
    category: 'Стрит',
    src: 'https://images.unsplash.com/photo-1797253329750-9c1107b57ef7?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'street-display',
    title: 'Табло остановки',
    category: 'Стрит',
    src: 'https://images.unsplash.com/photo-1797253329701-0c150cfe4c77?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'street-antenna',
    title: 'Антенна на крыше',
    category: 'Стрит',
    src: 'https://images.unsplash.com/photo-1797253833422-53b48df01107?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · Ч/Б',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee · B&W',
  },
  {
    id: 'street-stolica',
    title: 'Столица',
    category: 'Стрит',
    src: 'https://images.unsplash.com/photo-1797253329687-09bebcf99776?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'street-winter-road',
    title: 'Зимняя дорога',
    category: 'Стрит',
    src: 'https://images.unsplash.com/photo-1797253731705-6655b1bf3054?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },

  // Архитектура и геометрия
  {
    id: 'arch-church',
    title: 'Церковь',
    category: 'Архитектура',
    src: 'https://images.unsplash.com/photo-1793447815038-ca60828cbc97?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '31 окт 2026',
    location: 'Первый кадр с A300',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Октябрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'arch-tower',
    title: 'Вышка связи',
    category: 'Архитектура',
    src: 'https://images.unsplash.com/photo-1797253329821-6087870857fd?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'arch-chimney',
    title: 'Дым над трубой',
    category: 'Архитектура',
    src: 'https://images.unsplash.com/photo-1797253329837-7fd5d8b66151?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'arch-balcony',
    title: 'Балкон и сосна',
    category: 'Архитектура',
    src: 'https://images.unsplash.com/photo-1756484511887-823730d721f8?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2025',
    dateLabel: '29 авг 2025',
    location: '1 049 просмотров',
    camera: 'Sony A58',
    lens: 'MC Zenitar-M2s / Юпитер-37А',
    settings: 'Август 2025 · Мануал',
    profile: 'RawTherapee',
  },

  // Плёнка и минимал (Sony A300)
  {
    id: 'film-zenit',
    title: 'Zenit-3M',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1795101913918-a784ae625f4a?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '19 ноя 2026',
    location: 'Ч/Б серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee · B&W',
  },
  {
    id: 'film-dials',
    title: 'Диски и механика',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1795101918482-0a1d8be16538?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '19 ноя 2026',
    location: 'Ч/Б серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee · B&W',
  },
  {
    id: 'film-ussr',
    title: 'Made in USSR',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1795101920778-46d5be036d87?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '19 ноя 2026',
    location: 'Ч/Б серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee · B&W',
  },
  {
    id: 'minimal-vertical',
    title: 'Вертикаль',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1794675961250-02721695108d?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 ноя 2026',
    location: '64 скачивания · Топ',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'minimal-mdew-01',
    title: 'Mountain Dew · 01',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1794657182289-212f1ce3c33c?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 ноя 2026',
    location: 'Минимал-серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'minimal-mdew-02',
    title: 'Mountain Dew · 02',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1794657182215-ff3b95a61e9a?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 ноя 2026',
    location: 'Минимал-серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'minimal-mdew-03',
    title: 'Mountain Dew · 03',
    category: 'Плёнка и минимал',
    src: 'https://images.unsplash.com/photo-1794657182267-8d21301dce51?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 ноя 2026',
    location: 'Минимал-серия',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee',
  },

  // Свет и природа
  {
    id: 'light-flare',
    title: 'Контровой свет',
    category: 'Свет и природа',
    src: 'https://images.unsplash.com/photo-1792828210810-806926b66c09?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '24 окт 2026',
    location: '2 199 просмотров',
    camera: 'Sony A58',
    lens: 'MC Zenitar-M2s / Юпитер-37А',
    settings: 'Октябрь 2026 · Мануал',
    profile: 'RawTherapee',
  },
  {
    id: 'nature-snow',
    title: 'Тени на снегу',
    category: 'Свет и природа',
    src: 'https://images.unsplash.com/photo-1797253731644-7835c3c1ea5c?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '14 дек 2026',
    location: '736 просмотров',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'nature-ornament',
    title: 'Красный шар',
    category: 'Свет и природа',
    src: 'https://images.unsplash.com/photo-1797690201850-d186e6041a54?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '19 дек 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Декабрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'nature-river',
    title: 'Осенняя река',
    category: 'Свет и природа',
    src: 'https://images.unsplash.com/photo-1795358193166-769d4d3f4ce8?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2026',
    dateLabel: '22 ноя 2026',
    location: 'Unsplash · @tema93',
    camera: 'Sony A300',
    lens: 'A-mount',
    settings: 'Ноябрь 2026',
    profile: 'RawTherapee',
  },
  {
    id: 'nature-boat',
    title: 'Лодка на воде',
    category: 'Свет и природа',
    src: 'https://images.unsplash.com/photo-1756484722254-e1ee2acac377?q=80&w=1464&auto=format&fit=crop',
    aspectClass: 'aspect-[4/3]',
    year: '2025',
    dateLabel: '29 авг 2025',
    location: '2 315 просмотров · #1',
    camera: 'Sony A58',
    lens: 'MC Zenitar-M2s / Юпитер-37А',
    settings: 'Август 2025 · Мануал',
    profile: 'RawTherapee',
  },
];

export const HERO_METRICS = [
  { value: '18 215', label: 'просмотров за всё время' },
  { value: '8 007', label: 'просмотров за 30 дней' },
  { value: '142', label: 'скачивания за всё время' },
  { value: 'Top 25%', label: 'авторов Unsplash за месяц' },
];

export const GEAR_GROUPS: GearGroup[] = [
  {
    label: 'Камера',
    primary: 'Sony Alpha A300',
    details: 'CCD 10.2 МП · батгрип Photix · 3 оригинальных аккумулятора',
  },
  {
    label: 'Штатный объектив',
    primary: 'Sony DT 18-55mm f/3.5-5.6 SAM I',
    details: 'Повседневная улица, фасады и вечерние прогулки',
  },
  {
    label: 'Телеобъектив',
    primary: 'Minolta AF 100-200mm f/4.5',
    details: 'Сжатие перспективы · металлическая резьбовая бленда · UV-фильтр Konica',
  },
  {
    label: 'Память и сумка',
    primary: 'Delsey ODC21',
    details: 'CF: 8 GB ADATA x133 · 8 GB Kingston · 256 MB x40 (артефакт эпохи)',
  },
  {
    label: 'Проявление (Arch Linux)',
    primary: 'RawTherapee 5.13 + PhotoCraft',
    details: 'Интерполяция Lanczos до дебайеризации · наборы HaldCLUT-FilmN (Color и Black & White)',
  },
  {
    label: 'Прежний комплект (архив)',
    primary: 'Sony A58 · мануальные стёкла',
    details: 'MC Zenitar-M2s и Юпитер-37А — всё на профиле до церкви от 31 октября 2026',
  },
];

export const STATS_COMPARISON: StatRow[] = [
  {
    metric: 'Просмотры за 30 дней',
    previous: '6 935',
    current: '8 007',
    delta: '+1 072',
  },
  {
    metric: 'Скачивания за 30 дней',
    previous: '78',
    current: '94',
    delta: '+16',
  },
  {
    metric: 'Просмотры за всё время',
    previous: '16 581',
    current: '18 215',
    delta: '+1 634',
  },
  {
    metric: 'Скачивания за всё время',
    previous: '125',
    current: '142',
    delta: '+17',
  },
];

export const UNSPLASH_PLATFORMS = {
  viewedOn: ['Unsplash', 'Figma', 'Wix', 'Squarespace', 'Notion'],
  downloadedOn: ['Unsplash', 'CIMD apps', 'Figma', 'Trello', 'Padlet'],
};

export const HIGHLIGHTS = [
  {
    title: 'Рекорд конверсии',
    value: '5.9%',
    detail: 'Кадр #5 от 14 ноября 2026: 1 080 просмотров и 64 скачивания.',
  },
  {
    title: 'Архив на профиле',
    value: '50+ фото',
    detail: 'Постоянно пополняемая подборка без стокового глянца.',
  },
  {
    title: 'Практика цвета',
    value: 'r/EditMyRaw',
    detail: 'Япония, Южная Корея, Тайвань — держит глаз в тонусе между съёмками.',
  },
];

export const FOCAL_TOTAL = 1816;

export const FOCAL_LENGTH_STATS: FocalLengthStat[] = [
  { label: '200 мм', count: 354, percent: 19.5, note: 'Minolta 100–200' },
  { label: '55 мм', count: 299, percent: 16.5, note: 'Длинный конец кита' },
  { label: '100 мм', count: 253, percent: 13.9, note: 'Телевик на широком' },
  { label: '35 мм', count: 213, percent: 11.7 },
  { label: '18 мм', count: 194, percent: 10.7, note: 'Широкий угол' },
  { label: '0 мм', count: 87, percent: 4.8, note: 'Мануальная оптика' },
  { label: '28 мм', count: 83, percent: 4.6 },
  { label: 'Остальные', count: 333, percent: 18.3, note: '20–180 мм и без EXIF' },
];
