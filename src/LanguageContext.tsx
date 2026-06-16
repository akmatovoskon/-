/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'kg' | 'ru';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const dictionary: Record<Language, Record<string, any>> = {
  kg: {
    common: {
      brand_name: 'ELIT CHACH TARACH',
      brand_class: 'Премиум Класс',
      rights_reserved: 'Элит Чач Тарач. Бардык укуктар корголгон.'
    },
    navbar: {
      home: 'Негизги',
      services: 'Кызматтар',
      stylists: 'Чеберлер',
      ai: 'Өз образыңды тап',
      my_appointments: 'Менин жазууларым',
      reviews: 'Пикирлер',
      book_now: 'Азыр жазылуу'
    },
    hero: {
      badge: 'БИШКЕКТИН ЭҢ МЫКТЫ БАРБЕРШОПУ — 2026',
      title_part1: 'Классикалык',
      title_and: 'жана',
      title_part2: 'Заманбап',
      description: 'Биздин тажрыйбалуу чеберлер сиздин жеке образыңызды жана ишенимдүүлүгүңүздү жаратат. Ар бир кардар биз үчүн уникалдуу. Каалаган стилиңизди акылдуу ЖИ жардамчыбыз менен тандап алыңыз.',
      ai_cta: 'ЖИ Кеңешчи',
      satisfied_clients: 'канааттанган кардарлар',
      popular_services: 'Популярдуу кызматтар',
      minutes: 'мүнөт',
      promo_text: '"Биринчи жолу келген коноктор үчүн атайын арзандатуу каралган. Биздин сапатты байкап көрүңүз."',
      promo_label: 'ПРОМОКОД:',
      promo_valid: 'Жазылганда жарактуу',
      address_label: 'Дарек',
      address_value: 'Бишкек шаары, Абдрахманов көчөсү, 170',
      hours_label: 'Иштөө убактысы',
      hours_value: 'Ар күнү жабыксыз 10:00 — 21:00'
    },
    services: {
      title_indicator: 'КЫЗМАТТАР МЕНЕН БААЛАРЫБЫЗ',
      title_part1: 'Топтомдор жана кызматтар',
      subtitle: 'Биздин бардык кызматтар башты жууп-тазалоо жана заманбап премиалдык стилдөөчү каражаттарды колдонуу менен жүргүзүлөт.',
      cat_all: 'Бардыгы',
      cat_hair: 'Чач кыркуу',
      cat_beard: 'Сакал-мурут',
      cat_combo: 'Топтомдор (Combo)',
      cat_spa: 'Багуу (SPA)',
      select: 'Тандоо',
      read_more: 'Толук окуу',
      duration: 'убактысы',
      currency: 'сом'
    },
    stylists: {
      title_indicator: 'БИЗДИН ЖОГОРКУ ДЕҢГЭЭЛДЕГИ КОМАНДА',
      title_part1: 'Сиздин',
      title_part2: 'Чебериңиз',
      subtitle: 'Бишкектин алдыңкы барберлери сизге эң ыңгайлуу убакта премиум тейлөө көрсөтүүгө даяр. Ар бир мастердин рейтинги жана пикирлери чыныгы.',
      experience: 'тажрыйбасы',
      years: 'жыл',
      rating: 'Рейтинг',
      reviews: 'пикир',
      specialties: 'Багыттары жана Өзгөчөлүктөрү:',
      reviews_header: 'Бул чебер жөнүндө кардарлардын ойлору:',
      no_reviews: 'Бул чебер боюнча пикирлер азырынча жок.',
      select: 'Жазылуу'
    },
    booking: {
      title: 'Онлайн жазылуу',
      step1: 'Кызматтарды тандаңыз',
      step2: 'Чеберди тандаңыз',
      step3: 'Күн жана убакыт',
      step4: 'Жеке маалыматтар',
      any_stylist: 'Каалаган бош чебер (Тез жазылуу)',
      back: 'Кайра артка',
      continue: 'Улантуу',
      total_price: 'Жалпы баасы:',
      total_duration: 'Жалпы убактысы:',
      confirm_title: 'Жазылууну ырастоо',
      name_placeholder: 'Сиздин ысымыңыз',
      phone_placeholder: 'Телефон номуруңуз (+996...)',
      note_placeholder: 'Кошумча сунуш же каалооңуз (милдеттүү эмес)',
      promo_placeholder: 'Промокод барбы?',
      promo_apply: 'Колдонуу',
      success_msg: 'Жазылууңуз ийгиликтүү катталды!',
      booking_info: 'Жазылуу маалыматы:',
      services_selected: 'Тандалган кызматтар:',
      stylist_selected: 'Тандалган чебер:',
      date_selected: 'Күнү жана убактысы:',
      confirm_btn: 'Жазылууну тастыктоо',
      invalid_fields: 'Мурунку талааларды туура толтуруңуз',
      phone_err: 'Сураныч, туура телефон номурун жазыңыз.',
      name_err: 'Сураныч, атыңызды жазыңыз.',
      promo_success: 'Промокод колдонулду! 15% арзандатуу берилди.',
      promo_err: 'Промокод туура эмес эмес же эскирген.'
    },
    ai: {
      title_indicator: 'ЖАСАЛМА ИНТЕЛЛЕКТ МЕНЕН СТИЛ ТАНДОО',
      title_part1: 'Жеке',
      title_part2: 'ЖИ Кеңешчи',
      subtitle: 'Биздин заманбап генеративдик ЖИ өзгөчөлүгүбүз сизге чач үлгүсүн, сакалдын формасын жана багуу процедураларын тандап берет.',
      input_placeholder: 'Каалооңузду жазыңыз (мисалы: Классикалык кыркуу, мага кандай стиль жарашат? Чачым узун...)',
      generate_btn: 'Рекомендация алуу',
      analyzing: 'ЖИ кылдат талдап жатат...',
      suggested_services: 'Сунушталган кызматтар:',
      recommended_stylists: 'Өзгөчө сунушталган чеберлер:',
      apply: 'Бул топтомго жазылуу',
      helper_recommendation: 'ЖИ Кеңеши:',
      error: 'Сунуш алууда ката кетти. Сураныч, кайра аракет кылып көрүңүз.'
    },
    appt: {
      title_indicator: 'СИЗДИН ЖАЗЫЛУУЛАРЫҢЫЗ',
      title_part1: 'Менин',
      title_part2: 'Жазууларым',
      subtitle: 'Бул жерден сиз өзүңүздүн жазылууларыңыздын статусун көрүп, аларды башкара аласыз.',
      no_appointments: 'Сизде азырынча активдүү жазылуулар жок.',
      status_label: 'Статусу:',
      date_label: 'Күнү:',
      time_label: 'Убактысы:',
      duration_label: 'Убактысы:',
      price_label: 'Баасы:',
      cancelled: 'Жокко чыгарылды',
      confirmed: 'Ырасталды',
      pending: 'Күтүлүүдө',
      completed: 'Аяктады',
      cancel_btn: 'Жазылууну тизмеден алуу',
      submit_review: 'Мастерге пикир калтыруу',
      leave_feedback: 'Пикир калтыруу'
    },
    reviews: {
      title_indicator: 'КАРДАРЛАРДЫН ПИКИРЛЕРИ ЖАНА СУНУШТАРЫ',
      title_part1: 'Коноктордун',
      title_part2: 'Ойлору',
      subtitle: 'Биз ар бир коногубуздун пикирин баалайбыз жана кызматыбызды күн сайын жогорулатуунун үстүндө иштейбиз.',
      add_review: 'Жаңы пикир кошуу',
      select_stylist: 'Чеберди тандаңыз',
      select_service: 'Кызматты тандаңыз',
      name: 'Сиздин атыңыз',
      text_placeholder: 'Суроо же пикириңизди жазыңыз...',
      submit: 'Пикирди жөнөтүү',
      reviews_title: 'Коноктордун пикирлери',
      success_review: 'Пикириңиз ийгиликтүү кошулду! Рахмат сизге!'
    },
    map: {
      title_indicator: '2ГИС КАРТАСЫ ЖАНА НАВИГАЦИЯ',
      title_part1: 'Бизди',
      title_part2: '2ГИСтен',
      title_part3: 'Табыңыз',
      subtitle: 'Бишкектин жашоочулары жана коноктору үчүн эң ыңгайлуу 2ГИС картасын коштук. Так координаттар жана унаа токтотуу мүмкүнчүлүктөрүн ушул жерден көрүңүз.',
      address_header: 'Дарегибиз',
      phone_header: 'Байланыш телефону',
      hours_header: 'Иштөө режими',
      parking_notice: 'Салонубуздун астында коноктор үчүн атайын ыңгайлуу акысыз унаа токтотуучу жай (Парковка) каралган.',
      open_2gis: '2ГИСтен Ачуу',
      navigate_btn: '2ГИС сунуштаган маршрут',
      book_now: 'Азыр жазылуу',
      description_body: 'Биздин премиалдык салон Бишкек шаарынын чок ортосунда — Абдрахманов (мурунку Советский) жана Карасаев (мурунку Дружба) көчөлөрүнүн кесилишинде жайгашкан. Бул аймакка коомдук транспорт же жеке унаа менен жетүү абдан оңой.',
      how_to_reach: 'Кантип жетсе болот?',
      route_context: 'БАЙЛАНЫШ ЖАНА ОРИЕНТИР'
    },
    chat: {
      welcome: 'Саламатсызбы! Мен "Элит Чач Тарач" салонунун акылдуу ЖИ чат-ботумун. Сизге кызматтарыбыз, бааларыбыз, чеберлердин иштөө убактысы же дарегибиз боюнча кандай жардам бере алам?',
      welcome_reset: 'Мурунку сүйлөшүү тазаланды. Жаңы сурооңуз болсо жаза бериңиз! Сизге кандай жардам сунуштай алам?',
      error_msg: 'Кечиресиз, сурооңузду жиберүүдө ката кетти. Сураныч, бир аздан кийин кайра аракет кылыңыз же биздин байланыш номурубузга чалыңыз.',
      placeholder: 'Жардамчыга суроо бериңиз...',
      preparing: 'Жооп даярдалууда...',
      quick_questions: 'Тез суроолор:',
      prices: 'Баалар',
      address: 'Дарегибиз',
      hours: 'Убакыт',
      stylists: 'Чеберлер',
      title: 'ELIT чат-бот',
      subtitle: 'Акылдуу онлайн жардамчы'
    }
  },
  ru: {
    common: {
      brand_name: 'ELIT CHACH TARACH',
      brand_class: 'Премиум Класс',
      rights_reserved: 'Элит Чач Тарач. Все права защищены.'
    },
    navbar: {
      home: 'Главная',
      services: 'Услуги',
      stylists: 'Мастера',
      ai: 'Подобрать образ',
      my_appointments: 'Мои записи',
      reviews: 'Отзывы',
      book_now: 'Записаться сейчас'
    },
    hero: {
      badge: 'ЛУЧШИЙ БАРБЕРШОП БИШКЕКА — 2026',
      title_part1: 'Классика',
      title_and: 'и',
      title_part2: 'Современность',
      description: 'Наши опытные мастера создадут ваш индивидуальный стиль и подчеркнут уверенность в себе. Каждый клиент для нас уникален. Подберите свой идеальный образ с помощью искусственного интеллекта.',
      ai_cta: 'ИИ Консультант',
      satisfied_clients: 'довольных клиентов',
      popular_services: 'Популярные услуги',
      minutes: 'минут',
      promo_text: '"Для новых гостей действует специальная скидка. Оцените наше качество и премиальный сервис."',
      promo_label: 'ПРОМОКОД:',
      promo_valid: 'Действует при записи',
      address_label: 'Адрес',
      address_value: 'г. Бишкек, ул. Абдрахманова, 170',
      hours_label: 'Время работы',
      hours_value: 'Ежедневно без выходных 10:00 — 21:00'
    },
    services: {
      title_indicator: 'НАШИ УСЛУГИ И ЦЕНЫ',
      title_part1: 'Пакеты и услуги',
      subtitle: 'Все виды услуг выполняются с предварительным мытьем головы и использованием премиальных укладочных средств.',
      cat_all: 'Все услуги',
      cat_hair: 'Стрижка волос',
      cat_beard: 'Борода и усы',
      cat_combo: 'Комбо пакеты',
      cat_spa: 'Уход и SPA',
      select: 'Выбрать',
      read_more: 'Подробнее',
      duration: 'длительность',
      currency: 'сом'
    },
    stylists: {
      title_indicator: 'НАША ВЫСОКОКЛАССНАЯ КОМАНДА',
      title_part1: 'Ваш',
      title_part2: 'Мастер',
      subtitle: 'Лучшие барберы Бишкека готовы предоставить вам премиальный сервис в удобное время. Рейтинг и отзывы каждого мастера основаны на реальных отзывах.',
      experience: 'опыт работы',
      years: 'лет',
      rating: 'Рейтинг',
      reviews: 'отзывов',
      specialties: 'Специализация и Особенности:',
      reviews_header: 'Что клиенты говорят об этом мастере:',
      no_reviews: 'Отзывов об этом мастере пока нет.',
      select: 'Записаться'
    },
    booking: {
      title: 'Онлайн Запись',
      step1: 'Выберите услуги',
      step2: 'Выберите мастера',
      step3: 'Дата и время',
      step4: 'Личные данные',
      any_stylist: 'Любой свободный мастер (Быстрая запись)',
      back: 'Назад',
      continue: 'Продолжить',
      total_price: 'Итоговая стоимость:',
      total_duration: 'Общее время:',
      confirm_title: 'Подтверждение записи',
      name_placeholder: 'Ваше имя',
      phone_placeholder: 'Номер телефона (+996...)',
      note_placeholder: 'Дополнительные пожелания (необязательно)',
      promo_placeholder: 'Есть промокод?',
      promo_apply: 'Применить',
      success_msg: 'Ваша запись успешно создана!',
      booking_info: 'Информация о записи:',
      services_selected: 'Выбранные услуги:',
      stylist_selected: 'Выбранный мастер:',
      date_selected: 'Дата и время приема:',
      confirm_btn: 'Подтвердить запись',
      invalid_fields: 'Пожалуйста, заполните необходимые поля корректно',
      phone_err: 'Пожалуйста, укажите корректный номер телефона.',
      name_err: 'Пожалуйста, укажите ваше имя.',
      promo_success: 'Промокод применен! Предоставлена скидка 15%.',
      promo_err: 'Промокод неверный или срок его действия истек.'
    },
    ai: {
      title_indicator: 'ПОДБОР СТИЛЯ С ИСКУССТВЕННЫМ ИНТЕЛЛЕКТОМ',
      title_part1: 'Персональный',
      title_part2: 'ИИ Консультант',
      subtitle: 'Наш современный генеративный ИИ поможет подобрать идеальную стрижку, форму бороды и процедуры ухода за лицом.',
      input_placeholder: 'Опишите ваши пожелания (например: Мне подойдет классическая стрижка? У меня длинные волосы...)',
      generate_btn: 'Получить рекомендацию',
      analyzing: 'ИИ анализирует ваши предпочтения...',
      suggested_services: 'Рекомендованные услуги:',
      recommended_stylists: 'Рекомендуемые мастера:',
      apply: 'Записаться на этот пакет',
      helper_recommendation: 'ИИ Советник:',
      error: 'Ошибка при получении рекомендации. Пожалуйста, попробуйте еще раз.'
    },
    appt: {
      title_indicator: 'ВАШИ ЗАПИСИ',
      title_part1: 'Мои',
      title_part2: 'Записи',
      subtitle: 'Здесь вы можете отслеживать статус своих записей на прием и управлять ими.',
      no_appointments: 'У вас пока нет активных записей.',
      status_label: 'Статус:',
      date_label: 'Дата:',
      time_label: 'Время:',
      duration_label: 'Длительность:',
      price_label: 'Цена:',
      cancelled: 'Отменено',
      confirmed: 'Подтверждено',
      pending: 'В ожидании',
      completed: 'Завершено',
      cancel_btn: 'Отменить эту запись',
      submit_review: 'Оставить отзыв мастеру',
      leave_feedback: 'Оставить отзыв'
    },
    reviews: {
      title_indicator: 'ОТЗЫВЫ НАШИХ КЛИЕНТОВ',
      title_part1: 'Мнения',
      title_part2: 'Гостей',
      subtitle: 'Мы ценим мнение каждого клиента и ежедневно работаем над повышением качества нашего сервиса.',
      add_review: 'Добавить новый отзыв',
      select_stylist: 'Выберите мастера',
      select_service: 'Выберите услугу',
      name: 'Ваше имя',
      text_placeholder: 'Поделитесь впечатлениями о визите...',
      submit: 'Отправить отзыв',
      reviews_title: 'Отзывы гостей',
      success_review: 'Ваш отзыв успешно опубликован! Благодарим за отзыв!'
    },
    map: {
      title_indicator: '2ГИС КАРТА И НАВИГАЦИЯ',
      title_part1: 'Найдите',
      title_part2: 'нас на',
      title_part3: '2ГИС',
      subtitle: 'Мы добавили самую удобную карту 2ГИС для жителей и гостей Бишкека. Смотрите точные координаты, парковочные места и время движения прямо на карте.',
      address_header: 'Наш адрес',
      phone_header: 'Контактный телефон',
      hours_header: 'Режим работы',
      parking_notice: 'Для всех клиентов перед входом в салон предусмотрена собственная удобная бесплатная парковка.',
      open_2gis: 'Открыть в 2ГИС',
      navigate_btn: 'Маршрут в 2ГИС',
      book_now: 'Записаться сейчас',
      description_body: 'Наш премиальный мужской салон находится в самом сердце Бишкека — на пересечении улиц Абдрахманова (бывшая Советская) и Карасаева (бывшая Дружба). До нас легко добраться на общественном транспорте или личном автомобиле.',
      how_to_reach: 'Как к нам добраться?',
      route_context: 'КОНТАКТЫ И ОРИЕНТИРЫ'
    },
    chat: {
      welcome: 'Здравствуйте! Я интеллектуальный ИИ чат-бот салона "Элит Чач Тарач". Чем могу помочь вам сегодня? Могу рассказать о наших услугах, ценах, мастерах или графике работы!',
      welcome_reset: 'Предыдущий диалог очищен. Жду ваших новых вопросов! Чем могу быть полезен?',
      error_msg: 'Извините, произошла ошибка отправки сообщения. Пожалуйста, повторите попытку позже или позвоните нам.',
      placeholder: 'Задайте свой вопрос...',
      preparing: 'ИИ готовит ответ...',
      quick_questions: 'Частые вопросы:',
      prices: 'Цены',
      address: 'Адрес',
      hours: 'График',
      stylists: 'Мастера',
      title: 'ELIT Чат-бот',
      subtitle: 'Умный онлайн помощник'
    }
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('elit_lang');
    return (saved === 'ru' ? 'ru' : 'kg') as Language;
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('elit_lang', newLang);
  };

  // Helper function to query dot-separated keys, e.g. "navbar.home"
  const t = (keyStr: string, replacements?: Record<string, string | number>): string => {
    const keys = keyStr.split('.');
    let current: any = dictionary[lang];

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        // Fallback to KG if missing or return key name
        let fallback: any = dictionary['kg'];
        for (const fKey of keys) {
          if (fallback && typeof fallback === 'object' && fKey in fallback) {
            fallback = fallback[fKey];
          } else {
            fallback = keyStr;
            break;
          }
        }
        current = fallback;
        break;
      }
    }

    if (typeof current !== 'string') {
      return keyStr;
    }

    let result = current;
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        result = result.replace(`{${k}}`, String(v));
      });
    }

    return result;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

/**
 * Helper to dynamically translate items (Services / Stylists)
 */
export function getTranslatedService(service: any, lang: Language) {
  if (lang === 'kg') return service;
  
  // Custom translation helper for service data objects
  const translations: Record<string, { name: string; description: string; benefits: string[] }> = {
    's-1': {
      name: 'Премиум стрижка (Classic)',
      description: 'Включает мытье головы и укладку. Современная форма стрижки, подобранная под индивидуальные особенности.',
      benefits: ['Мытье головы и уход', 'Укладочные средства', 'Профессиональная консультация']
    },
    's-2': {
      name: 'Моделирование бороды и окрашивание',
      description: 'Придание идеальной формы бороде с триммером, бритвой и специальными премиальными маслами.',
      benefits: ['Придание формы', 'Горячий компресс', 'Нанесение премиум масла']
    },
    's-3': {
      name: 'Комплекс "ELIT VIP"',
      description: 'Стрижка + Моделирование бороды + Уход за лицом (очищающая Black Mask или тканевая маска).',
      benefits: ['Стрижка и стильная укладка', 'Моделирование бороды бритвой', 'Черная макси (очищение пор)', 'Массаж лица']
    },
    's-4': {
      name: 'Контур бороды и усов',
      description: 'Быстрое восстановление четких линий вашей бороды и усов.',
      benefits: ['Четкие контурные линии', 'Коррекция триммером']
    },
    's-5': {
      name: 'Детская стрижка (до 12 лет)',
      description: 'Наши барберы легко найдут контакт с ребенком и воплотят любую желаемую им стрижку.',
      benefits: ['Детское кресло-машинка', 'Сладкое поощрение', 'Бережное отношение']
    },
    's-6': {
      name: 'Очищение и SPA уход для лица',
      description: 'Горячие компрессы, бережный скраб и пилинг для сияющей и здоровой кожи лица.',
      benefits: ['Увлажняющие полотенца', 'Бережный пилинг лица', 'Relax массаж головы']
    },
    's-7': {
      name: 'Пакет "Отец + Сын"',
      description: 'Одновременная стрижка отца и сына. Специальная приятная семейная цена.',
      benefits: ['Две стрижки высшего качества', 'Небольшой подарок сыну', 'Освежающие напитки']
    }
  };

  const tr = translations[service.id];
  if (!tr) return service;

  return {
    ...service,
    name: tr.name,
    description: tr.description,
    benefits: tr.benefits
  };
}

export function getTranslatedStylist(stylist: any, lang: Language) {
  if (lang === 'kg') return stylist;

  const roles: Record<string, string> = {
    'Арт-Директор': 'Арт-Директор',
    'Бренд Чебер': 'Бренд-Мастер',
    'Топ Барбер': 'Топ Барбер',
    'Барбер': 'Барбер'
  };

  const specialties: Record<string, string[]> = {
    'st-1': ['Классические стрижки', 'Сложные текстуры', 'Консультации стилей'],
    'st-2': ['Современные Fade-стрижки', 'Оформление бороды', 'Фигурный выстриг'],
    'st-3': ['Бритье опасной бритвой', 'Массаж головы', 'Премиум SPA-уход'],
    'st-4': ['Детские стрижки', 'Креативное окрашивание', 'Трендовые стрижки']
  };

  return {
    ...stylist,
    role: roles[stylist.role] || stylist.role,
    specialties: specialties[stylist.id] || stylist.specialties
  };
}
