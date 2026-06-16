/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Clock, Scissors, Compass, ExternalLink, Navigation } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface SalonMapProps {
  onBookNow?: () => void;
}

export default function SalonMap({ onBookNow }: SalonMapProps) {
  const { lang, t } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const [mapInitError, setMapInitError] = useState(false);

  // Salon coordinates in Bishkek (Abdrakhmanov St 170)
  const lat = 42.862402;
  const lng = 74.612053;

  // 2GIS Direct URL mapping
  const doubleGisUrl = `https://2gis.kg/bishkek/search/${lat}%2C${lng}`;

  useEffect(() => {
    // Dynamically load Leaflet CDN assets to prevent React 19 package version mismatches
    const linkId = 'leaflet-css-cdn';
    const scriptId = 'leaflet-js-cdn';

    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => setLeafletLoaded(true);
      script.onerror = () => setMapInitError(true);
      document.body.appendChild(script);
    } else {
      if ((window as any).L) {
        setLeafletLoaded(true);
      }
    }
  }, []);

  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current) return;

    const L = (window as any).L;
    if (!L) return;

    // Reset container if already initialized
    const container = mapContainerRef.current;
    (container as any)._leaflet_id = null;
    container.innerHTML = '';

    try {
      // Create Map instance
      const map = L.map(container, {
        center: [lat, lng],
        zoom: 16,
        scrollWheelZoom: false,
        attributionControl: false
      });

      // Luxurious dark tile style from CartoDB Voyager Dark Matter equivalent
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
      }).addTo(map);

      // Customized gold circle marker reflecting the Editorial Aesthetic theme
      const customIcon = L.divIcon({
        className: 'custom-gold-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <span class="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-[#D4AF37] opacity-35"></span>
            <div class="relative rounded-full h-5 w-5 bg-[#D4AF37] border-2 border-[#111111] flex items-center justify-center shadow-lg">
              <div class="w-1.5 h-1.5 rounded-full bg-black"></div>
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

      const labelOpen = lang === 'kg' ? '2ГИС менен ачуу →' : 'Открыть в 2ГИС →';

      // Custom styled tooltip/popup in active language
      marker.bindPopup(`
        <div style="color: #ffffff; background: #161616; padding: 6px; font-family: sans-serif;">
          <h4 style="margin: 0 0 4px 0; font-size: 13px; color: #D4AF37; font-family: Georgia, serif;">ELIT CHACH TARACH</h4>
          <p style="margin: 0; font-size: 10px; color: #bfbfbf;">${lang === 'kg' ? 'Абдрахманов к., 170' : 'ул. Абдрахманова, 170'}</p>
          <a href="${doubleGisUrl}" target="_blank" style="display: inline-block; font-size: 9px; text-transform: uppercase; color: #D4AF37; margin-top: 6px; text-decoration: underline; font-weight: bold;">
            ${labelOpen}
          </a>
        </div>
      `, {
        className: 'dark-popup-wrapper'
      }).openPopup();

      // Custom stylesheet injecting for the map-popups to keep them beautiful
      const popupStyle = document.createElement('style');
      popupStyle.innerHTML = `
        .leaflet-popup-content-wrapper {
          background: #161616 !important;
          border: 1px solid rgba(212, 175, 55, 0.3) !important;
          border-radius: 0px !important;
        }
        .leaflet-popup-tip {
          background: #161616 !important;
          border-left: 1px solid rgba(212, 175, 55, 0.3) !important;
          border-bottom: 1px solid rgba(212, 175, 55, 0.3) !important;
        }
        .leaflet-container a.leaflet-popup-close-button {
          color: rgba(255, 255, 255, 0.5) !important;
        }
      `;
      document.head.appendChild(popupStyle);

    } catch (e) {
      console.error('Error leaflet initialization:', e);
      setMapInitError(true);
    }
  }, [leafletLoaded, lang]);

  return (
    <div className="w-full bg-transparent max-w-7xl mx-auto px-6 sm:px-12 py-12 space-y-8 relative z-10">
      {/* Visual Header with layout alignment */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/5 pb-6 gap-4 bg-black/10 backdrop-blur-[0.5px]">
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block flex items-center gap-2 font-bold font-sans">
            <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
            {lang === 'kg' ? '2ГИС КАРТАСЫ ЖАНА НАВИГАЦИЯ' : 'КАРТА И ЛОКАЦИЯ 2ГИС'}
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif text-white">
            {lang === 'kg' ? 'Бизди' : 'Найдите нас в'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? '2ГИСтен' : '2ГИС'}</span> {lang === 'kg' ? 'Табыңыз' : ''}
          </h3>
        </div>
        <p className="text-xs text-white/50 max-w-md font-light leading-relaxed font-sans">
          {lang === 'kg' 
            ? 'Бишкектин тургундары жана коноктору үчүн эң ыңгайлуу 2ГИС картасын коштук. Так координаттарды жана жетүү маршрутун ушул жерден көрүңүз.' 
            : 'Для всех жителей и гостей нашей столицы мы интегрировали интерактивную карту. Вы можете легко проложить удобный маршрут со смартфона.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans">
        {/* Interactive Map Panel Frame */}
        <div className="lg:col-span-8 h-[450px] bg-[#161616]/95 border border-white/5 relative flex flex-col justify-end backdrop-blur-sm">
          {mapInitError ? (
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center bg-black/40">
              <span className="text-xs text-white/40">
                {lang === 'kg' 
                  ? 'Өкүнүчтүүсү, картаны жүктөөдө убактылуу ката кетти. Бирок 2ГИС шилтемелери толугу менен иштейт.' 
                  : 'Ошибка динамической загрузки карты. Пожалуйста, воспользуйтесь прямой кнопкой открытия.'}
              </span>
            </div>
          ) : !leafletLoaded ? (
            <div className="absolute inset-0 flex items-center justify-center bg-[#161616]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                  {lang === 'kg' ? '2ГИС интеграциясы даярдалууда...' : 'Интеграция 2ГИС подготавливается...'}
                </span>
              </div>
            </div>
          ) : null}

          {/* Real leaflet workspace container */}
          <div ref={mapContainerRef} className="w-full h-full z-0 font-sans" />

          {/* Quick float action controller inside the map */}
          <div className="absolute left-4 bottom-4 z-[999] bg-[#161616] border border-white/10 p-3 flex items-center gap-3 shadow-2xl">
            <span className="text-[10px] uppercase font-bold text-white/40 font-sans">
              {lang === 'kg' ? 'Тез багыттоо:' : 'Маршрут:'}
            </span>
            <a
              href={doubleGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D4AF37] hover:bg-white text-black text-[9px] uppercase tracking-widest font-extrabold px-3 py-1.5 flex items-center gap-1 transition-all"
            >
              2ГИС МАРШРУТТАР
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Informational Cards Column */}
        <div className="lg:col-span-4 bg-[#161616]/95 border border-white/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 backdrop-blur-sm">
          <div className="space-y-4">
            <div className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-2 text-[10px] uppercase tracking-wider font-extrabold flex items-center gap-2 w-fit">
              <Navigation className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
              {lang === 'kg' ? '2ГИС аркылуу жетүү' : 'Навигация 2ГИС'}
            </div>
            
            <h4 className="font-serif text-xl text-white">{lang === 'kg' ? 'Биздин дарек маалыматы' : 'Как нас найти'}</h4>
            <p className="text-xs text-white/60 leading-relaxed font-light font-sans">
              {lang === 'kg' 
                ? 'Биздин премиалдык салон Бишкек шаарынын чок ортосунда — Абдрахманов (мурунку Советский) жана Карасаев (мурунку Дружба) көчөлөрүнүн кесилишинин жанында жайгашкан. Жолдон оңой көрүнөт.' 
                : 'Наш премиальный барбершоп находится прямо по улице Абдрахманова (бывш. Советская) рядом с пересечением с ул. Карасаева. Легко добраться на такси или общественном транспорте.'}
            </p>

            <div className="space-y-3 pt-3 border-t border-white/5 font-sans">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-white/30">{lang === 'kg' ? 'Дарегибиз' : 'Адрес'}</span>
                  <p className="text-xs text-white/80 font-mono font-medium mt-0.5">{t('hero.address_value')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-white/30">{lang === 'kg' ? 'Байланыш телефону' : 'Контакты'}</span>
                  <p className="text-xs text-white/80 font-mono font-medium mt-0.5">+996 (770) 123-456</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#D4AF37]">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-white/30">{lang === 'kg' ? 'Иштөө режими' : 'Часы работы'}</span>
                  <p className="text-xs text-white/80 mt-0.5 font-light">{t('hero.hours_value')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 space-y-3 font-sans">
            <p className="text-[10px] text-white/40 italic leading-snug font-light">
              {lang === 'kg' 
                ? 'Салонубуздун астында коноктор үчүн атайын акысыз жана ыңгайлуу унаа токтотуучу жай (Парковка) каралган.' 
                : 'Для гостей на личном авто перед входом предусмотрена свободная бесплатная парковочная зона.'}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              <a
                href={doubleGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1D1D1D] hover:bg-white/10 text-white py-3 text-xs uppercase tracking-widest font-extrabold transition-all border border-white/10 flex items-center justify-center gap-2"
              >
                {lang === 'kg' ? '2ГИСтен Ачуу' : 'Открыть 2ГИС'}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {onBookNow && (
                <button
                  onClick={onBookNow}
                  className="w-full bg-[#D4AF37] hover:bg-white text-black py-3 text-xs uppercase tracking-widest font-extrabold cursor-pointer transition-all flex items-center justify-center gap-1 font-sans"
                >
                  <Scissors className="w-3.5 h-3.5" />
                  {t('common.book_now')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
