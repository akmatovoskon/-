/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Scissors, Info, Sparkle, ArrowRight, CheckCircle2, Award } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Service } from '../types';

interface HaircutStyle {
  id: string;
  nameKg: string;
  nameRu: string;
  descKg: string;
  descRu: string;
  image: string;
  fitsKg: string[];
  fitsRu: string[];
  difficultyKg: 'Оңой' | 'Орточо' | 'Татаал';
  difficultyRu: 'Легко' | 'Средне' | 'Сложно';
  productsKg: string[];
  productsRu: string[];
}

interface HaircutStylesProps {
  onSelectService: (service: Service) => void;
  services: Service[];
  onOpenVirtualMirror?: () => void;
}

export default function HaircutStyles({ onSelectService, services, onOpenVirtualMirror }: HaircutStylesProps) {
  const { lang } = useLanguage();
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);

  const stylesList: HaircutStyle[] = [
    {
      id: 'hs-1',
      nameKg: 'Фейд Кыркуусу (Fade)',
      nameRu: 'Стрижка Фейд (Fade)',
      descKg: 'Желкедеги жана капталдардагы чачтардын абдан жукадан өтө кылдаттык менен узарып өтүү динамикасы. Заманбап эркектердин визиттик карточкасы.',
      descRu: 'Идеально выполненный плавный переход от ультракоротких волос на затылке и висках к более длинным на макушке. Визитная карточка современного мужчины.',
      image: '/src/assets/images/fade_haircut_1781113526973.png',
      fitsKg: ['Сүйрү (Oval)', 'Төрт бурчтук (Square)', 'Үч бурчтук (Triangle)'],
      fitsRu: ['Овальное лицо', 'Квадратное лицо', 'Треугольное лицо'],
      difficultyKg: 'Орточо',
      difficultyRu: 'Средне',
      productsKg: ['Чач пудрасы', 'Матовый мом (Clay)'],
      productsRu: ['Стайлинг-пудра', 'Матовая глина']
    },
    {
      id: 'hs-2',
      nameKg: 'Андеркат (Undercut)',
      nameRu: 'Андеркат (Undercut)',
      descKg: 'Чачтын каптал кабаттары менен үстүңкү калын бөлүгүнүн ортосундагы кескин айырмачылык. Контрастты жана кайталангыс мүнөздү жаратат.',
      descRu: 'Выразительный контраст между короткими (или выбритыми) висками и длинными волосами на макушке. Придает образу дерзость и яркую харизму.',
      image: '/src/assets/images/undercut_haircut_1781113546006.png',
      fitsKg: ['Төгөрөк (Round)', 'Сүйрү (Oval)'],
      fitsRu: ['Круглое лицо', 'Овальное лицо'],
      difficultyKg: 'Татаал',
      difficultyRu: 'Сложно',
      productsKg: ['Помада', 'Чач стилдөөчү гели'],
      productsRu: ['Классический помад', 'Текстурирующий гель']
    },
    {
      id: 'hs-3',
      nameKg: 'Кроп (Textured Crop)',
      nameRu: 'Текстурный Кроп (Crop)',
      descKg: 'Чачтын үстүңкү бөлүгүнө өзгөчө текстура берилип, маңдай сызыгы түз жана калың кыркылган спорттук-заманбап үлгү.',
      descRu: 'Короткая стрижка с выраженной текстурой на макушке и ровной горизонтальной челкой. Идеальный спортивно-городской вариант, не требующий долгой укладки.',
      image: '/src/assets/images/crop_haircut_1781113564659.png',
      fitsKg: ['Сүйрү (Oval)', 'Төрт бурчтук (Square)'],
      fitsRu: ['Овальное лицо', 'Квадратное лицо'],
      difficultyKg: 'Оңой',
      difficultyRu: 'Легко',
      productsKg: ['Чач спрейи', 'Текстуралык пудра'],
      productsRu: ['Солевой спрей', 'Текстурирующая пудра']
    },
    {
      id: 'hs-4',
      nameKg: 'Помпадур (Pompadour)',
      nameRu: 'Помпадур (Pompadour)',
      descKg: 'Элвис Пресли доорунан бери модада келе жаткан классика. Чачтын маңдай бөлүгүн жогору көтөрүп, артка карай кылдаттык менен таралат.',
      descRu: 'Классика, пришедшая из эпохи рок-н-ролла. Объемные волосы на макушке высоко поднимаются у лба и зачесываются назад. Подчеркивает статус и вкус.',
      image: '/src/assets/images/pompadour_haircut_1781113584802.png',
      fitsKg: ['Сүйрү (Oval)', 'Төрт бурчтук (Square)'],
      fitsRu: ['Овальное лицо', 'Квадратное лицо'],
      difficultyKg: 'Татаал',
      difficultyRu: 'Сложно',
      productsKg: ['Бриллиантин', 'Күчтүү кармоочу помада'],
      productsRu: ['Бриолин', 'Помада сильной фиксации']
    }
  ];

  // Handler to register booking
  const handleSelectHaircutBooking = () => {
    // We match the "Premium Haircut (Classic)" which represents s-1 or we can find category: 'hair'
    const classicHaircut = services.find(s => s.id === 's-1') || services.find(s => s.category === 'hair');
    if (classicHaircut) {
      onSelectService(classicHaircut);
    }
  };

  const selectedStyle = stylesList.find(s => s.id === selectedStyleId);

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Visual Header */}
      <div className="border-b border-white/5 pb-8 space-y-2 bg-black/10 backdrop-blur-[0.5px]">
        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block flex items-center gap-1.5 font-bold font-sans">
          <Scissors className="w-3.5 h-3.5 text-[#D4AF37]" />
          {lang === 'kg' ? 'ОБРАЗДАР ГАЛЕРЕЯСЫ ЖАНА КАТАЛОГ' : 'ОБРАЗЦЫ СТРИЖЕК И КАТАЛОГ СТИЛЯ'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
          {lang === 'kg' ? 'Чач Кыркуунун' : 'Популярные Мужские'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'Түрлөрү' : 'Виды Стрижек'}</span>
        </h2>
        <p className="text-sm text-white/50 max-w-2xl font-light font-sans">
          {lang === 'kg' 
            ? 'Биздин чеберлердин жогорку профессионалдуулук деңгээлин көрүңүз. Салонубузда жасалган эң премиалдык жана заманбап чач кыркуу моделдеринин каталогун изилдеп, каалаганыңызды тандаңыз.' 
            : 'Ознакомьтесь с премиальными моделями мужских стрижек, выполняемых в нашем салоне. Выберите подходящий дизайн челки, затылка и текстуры и обсудите его с вашим барбером.'}
        </p>
      </div>

      {/* Main Interactive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Grid List or Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {stylesList.map((style) => (
            <div
              key={style.id}
              onClick={() => setSelectedStyleId(style.id)}
              className={`group bg-[#161616]/95 border cursor-pointer transition-all duration-300 relative overflow-hidden backdrop-blur-sm ${
                selectedStyleId === style.id
                  ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-lg shadow-[#D4AF37]/5'
                  : 'border-white/5 hover:border-white/15'
              }`}
            >
              {/* Image Frame */}
              <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#1f1f1f]">
                <img
                  src={style.image}
                  alt={lang === 'kg' ? style.nameKg : style.nameRu}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Visual shadow layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-60"></div>
                
                {/* Active marker indicator */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/10 text-[#D4AF37] px-2.5 py-1 text-[9px] uppercase tracking-widest font-mono font-bold">
                  {lang === 'kg' ? style.difficultyKg : style.difficultyRu}
                </div>
              </div>

              {/* Title Content */}
              <div className="p-5 space-y-2">
                <span className="text-[10px] text-[#D4AF37] tracking-[0.2em] font-bold block uppercase font-mono">
                  ELIT STYLE
                </span>
                <h4 className="text-lg font-serif text-white tracking-tight group-hover:text-[#D4AF37] transition-colors">
                  {lang === 'kg' ? style.nameKg : style.nameRu}
                </h4>
                <p className="text-xs text-white/50 leading-relaxed font-light font-sans line-clamp-2">
                  {lang === 'kg' ? style.descKg : style.descRu}
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-white/40 font-mono">
                    {lang === 'kg' ? 'Кененирээк көрүү →' : 'Смотреть детали →'}
                  </span>
                  
                  {/* Face fits list tags preview */}
                  <span className="text-[9px] bg-white/5 text-white/60 font-mono px-2 py-0.5 border border-white/5">
                    {lang === 'kg' ? style.fitsKg[0] : style.fitsRu[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Detailed review on select / Info side board */}
        <div className="lg:col-span-4 space-y-6">
          {selectedStyle ? (
            <div className="bg-[#161616]/95 border border-[#D4AF37]/35 p-6 sm:p-8 space-y-6 animate-fade-in relative backdrop-blur-sm shadow-xl">
              {/* Highlight Label */}
              <div className="absolute top-4 right-4 bg-[#D4AF37]/10 text-[#D4AF37] px-2.5 py-1 text-[8px] uppercase tracking-widest font-mono rounded border border-[#D4AF37]/20">
                INFO CARD
              </div>

              {/* Main detail illustration */}
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block font-mono">
                  {lang === 'kg' ? 'ТАНДАЛГАН СТИЛДИН ДЕТАЛДАРЫ' : 'ДЕТАЛИ И СТАЙЛИНГ'}
                </span>
                <h3 className="font-serif text-2xl text-white">
                  {lang === 'kg' ? selectedStyle.nameKg : selectedStyle.nameRu}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans font-light">
                  {lang === 'kg' ? selectedStyle.descKg : selectedStyle.descRu}
                </p>
              </div>

              {/* Specification Grid elements */}
              <div className="border-t border-white/5 pt-5 space-y-4 font-sans text-xs">
                {/* Difficulty level */}
                <div className="flex justify-between items-center bg-black/20 p-2.5 border border-white/[0.02]">
                  <span className="text-white/40">{lang === 'kg' ? 'Стилдөө татаалдыгы:' : 'Уровень сложности укладки:'}</span>
                  <span className="text-white font-mono font-bold text-[#D4AF37]">
                    {lang === 'kg' ? selectedStyle.difficultyKg : selectedStyle.difficultyRu}
                  </span>
                </div>

                {/* Appropriate Face shapes */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase text-white/40 block font-semibold">{lang === 'kg' ? 'Бул бет формаларына толугу менен жарашат:' : 'Подходит для формы лица:'}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(lang === 'kg' ? selectedStyle.fitsKg : selectedStyle.fitsRu).map((fShape, idx) => (
                      <span
                        key={idx}
                        className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] px-2.5 py-1 font-mono font-bold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {fShape}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Suggested Products */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase text-white/40 block font-semibold">{lang === 'kg' ? 'Стайлинг үчүн сунушталган каражаттар:' : 'Рекомендуемые уладочные средства:'}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(lang === 'kg' ? selectedStyle.productsKg : selectedStyle.productsRu).map((prod, idx) => (
                      <span
                        key={idx}
                        className="bg-[#1F1F1F] text-white/80 border border-white/10 text-[10px] px-2.5 py-1 font-mono font-bold flex items-center gap-1"
                      >
                        <Sparkle className="w-3 h-3 text-[#D4AF37]" />
                        {prod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Try on virtual mirror button */}
              {onOpenVirtualMirror && (
                <button
                  onClick={onOpenVirtualMirror}
                  className="w-full bg-white/5 hover:bg-white/10 text-[#D4AF37] border border-[#D4AF37]/30 py-3 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-sm font-sans mb-3"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                  {lang === 'kg' ? 'БУЛ КЫРКУУНУ КҮЗГҮДӨ КИЙИП КӨРҮҮ' : 'Примерить в ИИ-Зеркале'}
                </button>
              )}

              {/* Instant preloaded reservation CTA */}
              <button
                onClick={handleSelectHaircutBooking}
                className="w-full bg-[#D4AF37] hover:bg-white text-black py-4 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-md font-sans hover:scale-[1.01]"
              >
                {lang === 'kg' ? 'БУЛ ОБОЗДО КЕЛИП КЫРКТЫРУУ' : 'Записаться на эту стрижку'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="bg-[#161616]/95 border border-white/5 p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[350px] backdrop-blur-sm shadow-lg">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-[#D4AF37]/50 mb-2">
                <Info className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-xl text-white">
                {lang === 'kg' ? 'Чоо-жайын көрүү!' : 'Выберите Стрижку'}
              </h4>
              <p className="text-xs text-white/50 max-w-sm leading-relaxed font-light font-sans">
                {lang === 'kg' 
                  ? 'Сол тараптан каалаган чач кыркуу түрүнүн үстүнөн чыкылдатыңыз. Анын деталдарын, сунушталган багуу каражаттарын жана кайсы бет формаларына туура келээрин ушул жерден толук көрөсүз.' 
                  : 'Нажмите на любую карточку слева, чтобы открыть подробный разбор: уровень сложности укладки, подходящие типы лица и лучшие стайлинговые средства.'}
              </p>
            </div>
          )}

          {/* Aesthetic team standard card */}
          <div className="bg-[#1D1D1D]/90 p-5 border border-white/5 flex items-start gap-4 font-sans backdrop-blur-sm relative z-10 shadow-md">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] shrink-0 mt-1">
              <Award className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                {lang === 'kg' ? 'Өзгөчө Дизайн Жана Кылдаттык' : 'Забота о Вашем Стиле'}
              </h5>
              <p className="text-[11px] text-white/50 leading-relaxed font-light">
                {lang === 'kg' 
                  ? 'Биздин бардык кыркуулар баштын анатомиялык түзүлүшүнө, чачтын багыт өсүүсүнө ылайыкташтырып өзгөчө кылдаттык менен жасалат.' 
                  : 'Каждая стрижка адаптируется мастером под анатомические особенности черепа, направление роста волос и ваш образ жизни.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
