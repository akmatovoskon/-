/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'beard' | 'combo' | 'spa';
  price: number;
  duration: number; // in minutes
  description: string;
  popular: boolean;
  benefits: string[];
}

export interface Stylist {
  id: string;
  name: string;
  role: 'Барбер' | 'Топ Барбер' | 'Бренд Чебер' | 'Арт-Директор';
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  specialties: string[];
  avatarUrl: string; // fallback color block style or avatar
}

export interface Review {
  id: string;
  stylistId: string;
  stylistName: string;
  clientName: string;
  rating: number;
  text: string;
  date: string;
  serviceName: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientNote?: string;
  services: Service[];
  stylist: Stylist;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  totalPrice: number;
  totalDuration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  promoCode?: string;
  discountApplied?: number; // monetary discount
  createdAt: string;
}

// Highly customized seed data localized for Bishkek, Kyrgyzstan
export const POPULAR_SERVICES: Service[] = [
  {
    id: 's-1',
    name: 'Премиум чач кыркуу (Classic)',
    category: 'hair',
    price: 600,
    duration: 45,
    description: 'Жуу жана стилдөө өз ичине камтыйт. Чачыңыздын өзгөчөлүгүнө жараша тандалган заманбап форма.',
    popular: true,
    benefits: ['Башты жууп тазалоо', 'Стилдөөчү каражаттар', 'Кесиптик кеңеш берүү'],
  },
  {
    id: 's-2',
    name: 'Сакал жасалгалоо жана сырдоо',
    category: 'beard',
    price: 400,
    duration: 30,
    description: 'Триммер, устара жана атайын сакал майлары менен формасын идеалдуу абалга келтирүү.',
    popular: true,
    benefits: ['Форма берүү', 'Ысык компресс сүлгү', 'Премиум сакал майын сүйкөө'],
  },
  {
    id: 's-3',
    name: 'Комплекс "ELIT VIP"',
    category: 'combo',
    price: 1300,
    duration: 90,
    description: 'Чач кыркуу + Сакал формасын келтирүү + Бет бакчасы (Black Mask же нымдандыруучу маска).',
    popular: true,
    benefits: ['Чач кыркуу жана стилдөө', 'Ысык устара менен сакал алуу', 'Кара маска (Бет тазалоо)', 'Бет массаж'],
  },
  {
    id: 's-4',
    name: 'Мурут жана сакал контуру',
    category: 'beard',
    price: 300,
    duration: 25,
    description: 'Тез арада сакалыңызга жана мурутуңузга так контур берип, тазалоо.',
    popular: false,
    benefits: ['Так сызыктар', 'Триммер менен тазалоо'],
  },
  {
    id: 's-5',
    name: 'Балдар үчүн чач кыркуу (12 жашка чейин)',
    category: 'hair',
    price: 450,
    duration: 35,
    description: 'Биздин чеберлер балдардын тилин таап, алар каалаган сүйүктүү каармандардын чач үлгүсүн жасап берет.',
    popular: false,
    benefits: ['Балдардын чач креслосу', 'Сыйлык-таттуулар', 'Чыдамдуу мамиле'],
  },
  {
    id: 's-6',
    name: 'Баш жана жаак терисин тазалоо (SPA)',
    category: 'spa',
    price: 500,
    duration: 30,
    description: 'Ысык компресстер, скраб жана атайын пилинг куралдары менен терини дем алдыруу.',
    popular: false,
    benefits: ['Нымдандыруучу сүлгүлөр', 'Беттин пилинги', 'Релакс башы массажы'],
  },
  {
    id: 's-7',
    name: 'Ата-Бала пакети',
    category: 'combo',
    price: 950,
    duration: 75,
    description: 'Атасы менен уулуна бир убакта чач кыркуу. Үй-бүлөлүк салтты колдоо үчүн атайын баа сунушталат.',
    popular: true,
    benefits: ['Жогорку сапаттагы 2 кыркуу', 'Кичинекей белек уулуна', 'Муздак суусундуктар'],
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 'st-1',
    name: 'Алихан Саматов',
    role: 'Арт-Директор',
    rating: 4.98,
    reviewsCount: 312,
    experienceYears: 8,
    specialties: ['Классикалык кыркуулар', 'Оор чач үлгүлөрү', 'Консультация'],
    avatarUrl: '#B8860B', // Dark goldenrod
  },
  {
    id: 'st-2',
    name: 'Данияр Исмаилов',
    role: 'Бренд Чебер',
    rating: 4.91,
    reviewsCount: 224,
    experienceYears: 6,
    specialties: ['Заманбап Fade үлгүлөрү', 'Сакал дизайны', 'Сүрөт контурлары'],
    avatarUrl: '#8B0000', // Dark red
  },
  {
    id: 'st-3',
    name: 'Руслан Бекбоев',
    role: 'Топ Барбер',
    rating: 4.88,
    reviewsCount: 178,
    experienceYears: 5,
    specialties: ['Ысык устара менен сакал алуу', 'Баш массажы', 'SPA кам көрүү'],
    avatarUrl: '#2F4F4F', // Dark slate gray
  },
  {
    id: 'st-4',
    name: 'Белек Тынчтыков',
    role: 'Барбер',
    rating: 4.85,
    reviewsCount: 94,
    experienceYears: 3,
    specialties: ['Балдардын чач кыркуусу', 'Креативдүү чач кыркуу', 'Чач боёо'],
    avatarUrl: '#4B0082', // Indigo
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r-1',
    stylistId: 'st-1',
    stylistName: 'Алихан Саматов',
    clientName: 'Абдулла',
    rating: 5,
    text: 'Бишкектеги эң мыкты барбершоп! Алихан байкенин колу жеңил, чачты абдан кылдаттык менен тууралап кыркты. Көп сунуштарын берди.',
    date: '2026-06-08',
    serviceName: 'Премиум чач кыркуу (Classic)',
  },
  {
    id: 'r-2',
    stylistId: 'st-2',
    stylistName: 'Данияр Исмаилов',
    clientName: 'Бексултан',
    rating: 5,
    text: 'Fade кыркуусу боюнча Даниярга тең келген эч ким жок экен. Сакалымдын формасын да сонун жаап берди. Тазалык жана тейлөө бийик деңгээлде!',
    date: '2026-06-05',
    serviceName: 'Мурут жана сакал контуру',
  },
  {
    id: 'r-3',
    stylistId: 'st-3',
    stylistName: 'Руслан Бекбоев',
    clientName: 'Улан',
    rating: 4,
    text: 'Ысык компресс жана устара менен сакал алуу абдан жакты, уктап кала жаздадым. Русланга чоң рахмат.',
    date: '2026-06-01',
    serviceName: 'Сакал жасалгалоо жана сырдоо',
  }
];
