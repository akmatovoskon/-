/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Shield, Check, ArrowRight } from 'lucide-react';
import { Service, Stylist } from '../types';
import { useLanguage } from '../LanguageContext';

interface AiAdvisorProps {
  services: Service[];
  stylists: Stylist[];
  onApplyRecommendation: (service: Service | null, stylist: Stylist | null) => void;
}

export default function AiAdvisor({ services, stylists, onApplyRecommendation }: AiAdvisorProps) {
  const { lang, t } = useLanguage();
  const [faceShape, setFaceShape] = useState('Төгөрөк/Тегерек (Round)');
  const [hairType, setHairType] = useState('Орточо/Кадимки (Medium)');
  const [stylePreference, setStylePreference] = useState('creative');
  const [beardLove, setBeardLove] = useState(true);
  
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [recServiceId, setRecServiceId] = useState<string | null>(null);
  const [recStylistId, setRecStylistId] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const faceShapes = [
    { 
      value: 'Төгөрөк/Тегерек (Round)', 
      label: lang === 'kg' ? 'Тегерек' : 'Круглое лицо', 
      desc: lang === 'kg' ? 'Туурасы жана узуну дээрлик бирдей' : 'Ширина и длина лица примерно равны' 
    },
    { 
      value: 'Сопак/Сүйрү (Oval)', 
      label: lang === 'kg' ? 'Сүйрү / Сопак' : 'Овальное лицо', 
      desc: lang === 'kg' ? 'Симметриялуу, маңдайы жаагынан кененирээк' : 'Сбалансированные пропорции, лоб чуть шире скул' 
    },
    { 
      value: 'Төрт бурчтук (Square)', 
      label: lang === 'kg' ? 'Төрт бурчтук' : 'Квадратное лицо', 
      desc: lang === 'kg' ? 'Ээги жана маңдайы кескин белгиленген' : 'Выраженная мужская челюсть, угловатые линии' 
    },
    { 
      value: 'Үч бурчтук (Triangle)', 
      label: lang === 'kg' ? 'Үч бурчтук / Жүрөк' : 'Треугольное лицо / Сердце', 
      desc: lang === 'kg' ? 'Маңдайы кенен, ээги ичке' : 'Широкий лоб и сужающийся, заостренный подбородок' 
    },
  ];

  const hairTypes = [
    { 
      value: 'Жумшак/Жука (Soft/Fine)', 
      label: lang === 'kg' ? 'Жумшак' : 'Тонкие / Мягкие', 
      desc: lang === 'kg' ? 'Жылмакай жана жука чачтар' : 'Послушные, но требуют объема при укладке' 
    },
    { 
      value: 'Орточо/Кадимки (Medium)', 
      label: lang === 'kg' ? 'Орточо' : 'Нормальные / Средние', 
      desc: lang === 'kg' ? 'Башкарууга оңой, стандарттуу чач' : 'Оптимальная плотность для любых классических стрижек' 
    },
    { 
      value: 'Абдан Катуу/Калың (Coarse/Thick)', 
      label: lang === 'kg' ? 'Катуу / Калың' : 'Жесткие / Густые', 
      desc: lang === 'kg' ? 'Калың жана тикесинен өскөн чач' : 'Трудно поддаются обычной расческе, идеальны для текстуры' 
    },
  ];

  const stylePreferences = [
    { value: 'classic', label: lang === 'kg' ? 'Классикалык' : 'Классика' },
    { value: 'creative', label: lang === 'kg' ? 'Креативдүү / Fade' : 'Креатив / Фейд' },
    { value: 'sport', label: lang === 'kg' ? 'Спорттук / Кыска' : 'Спортивный стиль' },
    { value: 'long', label: lang === 'kg' ? 'Узун модалуу' : 'Удлиненные стрижки' }
  ];

  const handleAskAI = async () => {
    setLoading(true);
    setAiResponse(null);
    setErrorStatus(null);

    // Dynamic prompt instruction updates depending on lang context
    try {
      const response = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          faceShape,
          hairType,
          stylePreference,
          beardLove,
          language: lang // Pass the active language so the backend answers in Kyrgyz or Russian!
        })
      });

      if (!response.ok) {
        throw new Error('Advisor API request failed');
      }

      const data = await response.json();
      setAiResponse(data.text);
      setRecServiceId(data.recommendedServiceId || 's-1');
      setRecStylistId(data.recommendedStylistId || 'st-1');
    } catch (err: any) {
      console.error(err);
      setErrorStatus(
        lang === 'kg' 
          ? 'Кечиресиз, ЖИ кызматы жеткиликтүү эмес же интернет катасы кетти. Кайра аракет жасаңыз.' 
          : 'К сожалению, сервис ИИ-консультаций временно недоступен. Проверьте соединение и повторите попытку.'
      );
    } finally {
      setLoading(false);
    }
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, idx) => {
      let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formattedLine = formattedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');
      
      if (line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') || line.startsWith('-')) {
        return (
          <p
            key={idx}
            className="text-white/90 text-xs sm:text-sm pl-4 relative my-2 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formattedLine }}
          />
        );
      }
      return (
        <p
          key={idx}
          className="text-white/80 text-xs sm:text-sm leading-relaxed my-2"
          dangerouslySetInnerHTML={{ __html: formattedLine }}
        />
      );
    });
  };

  const matchedService = services.find(s => s.id === recServiceId);
  const matchedStylist = stylists.find(s => s.id === recStylistId);

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Intro visual panel with layout alignment */}
      <div className="border-b border-white/5 pb-8 space-y-2 bg-black/10 backdrop-blur-[0.5px]">
        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block flex items-center gap-1.5 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin-slow" />
          {lang === 'kg' ? 'ЖАСАЛМА ИНТЕЛЛЕКТКЕ НЕГИЗДЕЛГЕН КЕҢЕШЧИ' : 'ИНТЕЛЛЕКТУАЛЬНЫЙ СТИЛЬ-ОБЗОРНИК'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
          {lang === 'kg' ? 'Өз Образыңды' : 'Найдите свой'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'Тап' : 'Идеальный образ'}</span>
        </h2>
        <p className="text-sm text-white/50 max-w-2xl font-light">
          {lang === 'kg' 
            ? 'Бет түзүлүшүңүздү жана чачыңыздын өзгөчөлүгүн белгилеңиз. Биздин акылдуу ЖИ кеңешчи сизге эң ылайыктуу чач үлгүсүн сунуштап, чеберди жана кызматты дароо тандап берет.' 
            : 'Укажите особенности волос и форму лица, чтобы наша нейросеть подобрала идеальную прическу, порекомендовала мастера и составила персональное комбо.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Multi-parameter Selection Panel */}
        <div className="lg:col-span-5 bg-[#161616]/95 border border-white/5 p-6 sm:p-8 space-y-6 backdrop-blur-sm">
          <h3 className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold border-b border-white/5 pb-3">
            {lang === 'kg' ? 'Сиздин өзгөчөлүктөрүңүз:' : 'Характеристики внешности:'}
          </h3>

          {/* 1. Face type selection */}
          <div className="space-y-2 font-sans">
            <span className="block text-xs text-white/60 font-semibold mb-1">
              {lang === 'kg' ? '1. Бет түзүлүшү' : '1. Форма лица'}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {faceShapes.map((shape) => (
                <div
                  key={shape.value}
                  onClick={() => setFaceShape(shape.value)}
                  className={`border p-3 cursor-pointer transition-all flex justify-between items-center ${
                    faceShape === shape.value
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white'
                      : 'border-white/5 bg-black/20 hover:border-white/15 text-white/60'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-bold">{shape.label}</span>
                    <span className="block text-[10px] text-white/40">{shape.desc}</span>
                  </div>
                  {faceShape === shape.value && <Check className="w-4 h-4 text-[#D4AF37]" />}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Hair density selection */}
          <div className="space-y-2 font-sans">
            <span className="block text-xs text-white/60 font-semibold mb-1">
              {lang === 'kg' ? '2. Чачтын өзгөчөлүгү' : '2. Тип и структура волос'}
            </span>
            <div className="grid grid-cols-1 gap-2">
              {hairTypes.map((hair) => (
                <div
                  key={hair.value}
                  onClick={() => setHairType(hair.value)}
                  className={`border p-3 cursor-pointer transition-all flex justify-between items-center ${
                    hairType === hair.value
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white'
                      : 'border-white/5 bg-black/20 hover:border-white/15 text-white/60'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-bold">{hair.label}</span>
                    <span className="block text-[10px] text-white/40">{hair.desc}</span>
                  </div>
                  {hairType === hair.value && <Check className="w-4 h-4 text-[#D4AF37]" />}
                </div>
              ))}
            </div>
          </div>

          {/* 3. Style Preference tab selection */}
          <div className="space-y-2 font-sans">
            <span className="block text-xs text-white/60 font-semibold mb-1">
              {lang === 'kg' ? '3. Каалаган багыттык стилиңиз' : '3. Предпочитаемый стиль'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {stylePreferences.map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => setStylePreference(style.value)}
                  className={`py-2.5 px-3 border text-[11px] tracking-wider uppercase font-bold transition-all cursor-pointer ${
                    stylePreference === style.value
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                      : 'bg-transparent border-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Beard Toggle option button details */}
          <div className="flex items-center justify-between p-3 border border-white/5 bg-black/25 font-sans">
            <div>
              <span className="block text-xs text-white">{lang === 'kg' ? 'Сакал-мурут барбы?' : 'Носите ли вы бороду и усы?'}</span>
              <span className="block text-[9px] text-white/40">{lang === 'kg' ? 'Стилдөө же контур алуу камтылсынбы' : 'Добавить уход за бородой в рекомендации'}</span>
            </div>
            <button
              onClick={() => setBeardLove(!beardLove)}
              className={`w-12 h-6 flex items-center p-0.5 transition-all cursor-pointer ${
                beardLove ? 'bg-[#D4AF37]' : 'bg-white/10'
              }`}
            >
              <div className={`w-5 h-5 bg-black transition-all ${beardLove ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
          </div>

          {/* Ask AI button action */}
          <button
            onClick={handleAskAI}
            disabled={loading}
            className="w-full bg-[#D4AF37] hover:bg-white text-black py-4 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md font-sans"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                {lang === 'kg' ? 'Сизге стиль талданууда...' : 'ИИ анализирует внешность...'}
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {lang === 'kg' ? 'ЖИ КЕҢЕШ АЛУУ' : 'ПОЛУЧИТЬ КЕНЕШ ИИ'}
              </>
            )}
          </button>
        </div>

        {/* Right Column: AI Output block & Recommended Reservation config */}
        <div className="lg:col-span-7 space-y-6">
          {aiResponse ? (
            <div className="bg-[#161616]/95 border border-[#D4AF37]/30 p-6 sm:p-8 space-y-6 animate-fade-in relative backdrop-blur-sm">
              <div className="absolute top-4 right-4 bg-[#D4AF37]/10 text-[#D4AF37] px-2.5 py-1 text-[9px] uppercase tracking-widest font-mono rounded border border-[#D4AF37]/20">
                {lang === 'kg' ? 'ЖИ Жыйынтыгы' : 'РЕШЕНИЕ ИИ'}
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-2xl text-white">
                  {lang === 'kg' ? 'Сунушталган кесиптик кеңеш:' : 'Персональный разбор стиля:'}
                </h4>
                <div className="border-t border-white/5 pt-4 space-y-3 font-sans max-h-96 overflow-y-auto pr-1">
                  {formatText(aiResponse)}
                </div>
              </div>

              {/* Automated Suggestion Ticket Match Panel which connects to booking */}
              {(matchedService || matchedStylist) && (
                <div className="bg-black/30 border border-white/5 p-4 space-y-3 font-sans">
                  <span className="text-[10px] uppercase font-bold text-[#D4AF37] block">
                    {lang === 'kg' ? 'ЖИ Сунуш кылган пакет:' : 'Рекомендуемое нейросетью комбо:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedService && (
                      <div className="p-3 bg-[#1B1B1B] border border-white/[0.03] space-y-1">
                        <span className="text-[8px] text-white/40 block uppercase">{lang === 'kg' ? 'Сунушталган Кызмат' : 'Подобранная услуга'}</span>
                        <strong className="text-white text-xs block truncate">{matchedService.name}</strong>
                        <span className="text-[11px] text-[#D4AF37] font-mono">{matchedService.price} {t('services.currency')}</span>
                      </div>
                    )}
                    {matchedStylist && (
                      <div className="p-3 bg-[#1B1B1B] border border-white/[0.03] space-y-1">
                        <span className="text-[8px] text-white/40 block uppercase">{lang === 'kg' ? 'Сунушталган Чебер' : 'Подходящий мастер'}</span>
                        <strong className="text-white text-xs block truncate">{matchedStylist.name}</strong>
                        <span className="text-[10px] text-white/50 block font-serif">{matchedStylist.role}</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => onApplyRecommendation(matchedService || null, matchedStylist || null)}
                    className="w-full bg-[#D4AF37] hover:bg-white text-black py-3 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                  >
                    {lang === 'kg' ? 'Сунушталган режимде азыр жазылуу' : 'Записаться по рекомендации ИИ'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : errorStatus ? (
            <div className="bg-[#161616]/95 border border-red-500/30 p-6 text-center space-y-3 backdrop-blur-sm font-sans">
              <p className="text-red-400 text-sm font-medium">{errorStatus}</p>
              <button
                onClick={handleAskAI}
                className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold hover:underline cursor-pointer"
              >
                {lang === 'kg' ? 'Кайра аракет жасоо' : 'Попробовать снова'}
              </button>
            </div>
          ) : (
            <div className="bg-[#161616]/95 border border-white/5 p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[400px] backdrop-blur-sm font-sans">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-[#D4AF37]/50 mb-2">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-xl text-white">
                {lang === 'kg' ? 'Жеке кеңеш алууну баштоого даярсызбы?' : 'Готовы подобрать свой стиль?'}
              </h4>
              <p className="text-xs text-white/50 max-w-sm leading-relaxed font-light font-sans">
                {lang === 'kg' 
                  ? 'Сол жактагы формага чачыңыздын, бетиңиздин түрүн жана өзүңүзгө жаккан стиль параметрлерин белгилеп, ЖИ кеңеш алуу баскычын басыңыз.' 
                  : 'Заполните параметры слева, выберите форму лица, текстуру волос, направление стиля и запустите ИИ-генерацию.'}
              </p>
            </div>
          )}

          {/* VIP Guarantee note */}
          <div className="bg-[#1D1D1D]/90 p-5 border border-white/5 flex items-start gap-4 font-sans backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] shrink-0 mt-1">
              <Shield className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                {lang === 'kg' ? 'Жоопкерчиликтүү чеберчилик кепилдиги' : 'Гарантия профессионального соответствия'}
              </h5>
              <p className="text-[11px] text-white/50 leading-relaxed font-light">
                {lang === 'kg' 
                  ? 'ЖИ берген сунуштар жалпы багыт берүү болуп саналат. Барбер креслосуна отурганыңызда, биздин адис кулак-мээ түзүлүшүңүздү жана чач талчаларын изилдеп, сунушту дагы да байытып беришет.' 
                  : 'ИИ-рекомендации служат отличным ориентиром. В кресле барбера наши мастера проведут дополнительный персональный анализ с учетом формы черепа и текстуры прядей.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
