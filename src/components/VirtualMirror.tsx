/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent, ChangeEvent } from 'react';
import { Sparkles, Scissors, RefreshCw, Upload, ZoomIn, ZoomOut, RotateCw, Trash2, Check, HelpCircle, Eye, ArrowRight, Layers } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { Service } from '../types';

interface VirtualMirrorProps {
  onSelectService: (service: Service) => void;
  services: Service[];
}

interface StylizedWig {
  id: string;
  nameKg: string;
  nameRu: string;
  svgPath: string; // SVG path representation of the hairstyle contour
  viewBox: string;
}

export default function VirtualMirror({ onSelectService, services }: VirtualMirrorProps) {
  const { lang, t } = useLanguage();

  // Mode: 'model' (using the uploaded gentleman) or 'custom' (user uploads their own)
  const [mode, setMode] = useState<'model' | 'custom'>('model');

  // Slider Before/After variables
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [isSliderDragging, setIsSliderDragging] = useState(false);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // Model styles choices
  const [selectedStyleId, setSelectedStyleId] = useState<'fade' | 'crop' | 'pompadour'>('fade');

  // Interactive slider vs side-by-side
  const [viewType, setViewType] = useState<'slider' | 'side-by-side'>('slider');

  // Custom User Image Upload states
  const [customImage, setCustomImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Custom Wig Stencil selection and styling controls
  const [selectedWigId, setSelectedWigId] = useState<string>('wig-fade');
  const [wigX, setWigX] = useState(150);
  const [wigY, setWigY] = useState(100);
  const [wigScale, setWigScale] = useState(1.0);
  const [wigRotation, setWigRotation] = useState(0);
  const wigContainerRef = useRef<HTMLDivElement>(null);

  // Dragging states for custom wig overlay stencil
  const [isWigDragging, setIsWigDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Model image links (referencing our generated consistent character)
  const modelImages = {
    original: '/src/assets/images/gent_original_1781114193291.png',
    fade: '/src/assets/images/gent_fade_1781114214031.png',
    crop: '/src/assets/images/gent_crop_1781114236126.png',
    pompadour: '/src/assets/images/gent_pompadour_1781114259077.png',
  };

  // Luxury blueprint gold styled hair shapes
  const stylizedWigs: StylizedWig[] = [
    {
      id: 'wig-fade',
      nameKg: 'Жогорку Фейд (High Fade Contour)',
      nameRu: 'Моделирование Фейд (Fade Line)',
      viewBox: '0 0 100 100',
      svgPath: 'M 10,40 C 10,25 25,10 50,10 C 75,10 90,25 90,40 C 90,48 83,52 83,57 C 83,62 88,65 88,72 C 88,80 80,85 75,85 C 65,85 62,75 50,75 C 38,75 35,85 25,85 C 20,85 12,80 12,72 C 12,65 17,62 17,57 C 17,52 10,48 10,40 Z M 15,40 C 15,45 20,48 23,53 C 25,56 21,62 21,68 C 21,74 27,78 35,78 C 42,78 45,71 50,71 C 55,71 58,78 65,78 C 73,78 79,74 79,68 C 79,62 75,56 77,53 C 80,48 85,45 85,40 C 85,28 72,16 50,16 C 28,16 15,28 15,40 Z'
    },
    {
      id: 'wig-crop',
      nameKg: 'Текстуралык Кроп (Modern Crop Grid)',
      nameRu: 'Текстурный Кроп (Crop Contour)',
      viewBox: '0 0 100 100',
      svgPath: 'M 15,35 C 18,22 30,12 50,12 C 70,12 82,22 85,35 C 87,42 80,47 80,52 C 80,57 85,62 82,68 C 79,74 70,72 65,74 C 58,76 55,82 50,82 C 45,82 42,76 35,74 C 30,72 21,74 18,68 C 15,62 20,57 20,52 C 20,47 13,42 15,35 Z M 25,35 C 27,41 29,43 32,43 C 35,43 37,39 40,39 C 43,39 45,43 48,43 C 50,43 51,40 53,40 C 55,40 56,43 58,43 C 61,43 63,39 66,39 C 69,39 71,43 74,43 C 77,43 79,41 81,35 C 79,25 69,18 50,18 C 31,18 21,25 25,35 Z'
    },
    {
      id: 'wig-pompadour',
      nameKg: 'Помпадур Классик (Classic Pompadour)',
      nameRu: 'Элегантный Помпадур (Pompadour Line)',
      viewBox: '0 0 100 100',
      svgPath: 'M 12,45 C 12,20 28,5 50,5 C 72,5 88,20 88,45 C 88,52 82,57 82,62 C 82,68 86,72 84,78 C 82,84 74,86 68,86 C 58,86 56,78 50,78 C 44,78 42,86 32,86 C 26,86 18,84 16,78 C 14,72 18,68 18,62 C 18,57 12,52 12,45 Z M 18,45 C 18,50 22,54 24,58 C 26,62 23,67 23,73 C 23,79 28,81 35,81 C 41,81 44,74 50,74 C 56,74 59,81 65,81 C 72,81 77,79 77,73 C 77,67 74,62 76,58 C 78,54 82,50 82,45 C 82,25 70,11 50,11 C 30,11 18,25 18,45 Z M 48,22 C 48,22 42,16 34,22 C 28,26 28,32 30,36 C 32,40 40,40 40,40 M 52,22 C 52,22 58,16 66,22 C 72,26 72,32 70,36 C 68,40 60,40 60,40'
    },
    {
      id: 'wig-beard',
      nameKg: 'Корпоративдик Сакал (Sharp Line Beard)',
      nameRu: 'Архитектура Бороды (Sharp Beard)',
      viewBox: '0 0 100 100',
      svgPath: 'M 20,20 C 15,35 20,65 35,75 C 42,80 45,85 50,85 C 55,85 58,80 65,75 C 80,65 85,35 80,20 C 82,30 78,55 65,65 C 58,70 55,75 50,75 C 45,75 42,70 35,65 C 22,55 18,30 20,20 Z M 32,25 C 32,25 28,45 35,52 C 40,57 43,53 50,53 C 57,53 60,57 65,52 C 72,45 68,25 68,25 C 68,25 64,40 58,42 C 53,44 47,44 42,42 C 36,40 32,25 32,25 Z'
    }
  ];

  // Helper calculation for slider mouse & touch position
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const progress = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(progress);
  };

  const onMouseMove = (e: MouseEvent | AnyMouseEvent) => {
    if (!isSliderDragging) return;
    handleSliderMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent | AnyTouchEvent) => {
    if (!isSliderDragging) return;
    if (e.touches && e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  // Use global listeners for sliding handle interaction to prevent slipping outside container boundaries
  useEffect(() => {
    const handleMouseUp = () => setIsSliderDragging(false);
    
    if (isSliderDragging) {
      window.addEventListener('mousemove', onMouseMove as any);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', onTouchMove as any, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove as any);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', onTouchMove as any);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isSliderDragging]);

  // Image upload handler
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomImage(event.target.result as string);
          // Set clean center coordinates for the overlay widget
          setWigX(120);
          setWigY(110);
          setWigScale(1.0);
          setWigRotation(0);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Dragging controls for custom wig overlay
  const handleWigMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsWigDragging(true);
    setDragStart({
      x: e.clientX - wigX,
      y: e.clientY - wigY
    });
  };

  const handleWigTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      setIsWigDragging(true);
      setDragStart({
        x: e.touches[0].clientX - wigX,
        y: e.touches[0].clientY - wigY
      });
    }
  };

  useEffect(() => {
    const handleGlobalWigMove = (e: MouseEvent) => {
      if (!isWigDragging) return;
      setWigX(e.clientX - dragStart.x);
      setWigY(e.clientY - dragStart.y);
    };

    const handleGlobalWigTouch = (e: TouchEvent) => {
      if (!isWigDragging) return;
      if (e.touches && e.touches[0]) {
        setWigX(e.touches[0].clientX - dragStart.x);
        setWigY(e.touches[0].clientY - dragStart.y);
      }
    };

    const handleGlobalWigEnd = () => {
      setIsWigDragging(false);
    };

    if (isWigDragging) {
      window.addEventListener('mousemove', handleGlobalWigMove);
      window.addEventListener('mouseup', handleGlobalWigEnd);
      window.addEventListener('touchmove', handleGlobalWigTouch, { passive: false });
      window.addEventListener('touchend', handleGlobalWigEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalWigMove);
      window.removeEventListener('mouseup', handleGlobalWigEnd);
      window.removeEventListener('touchmove', handleGlobalWigTouch);
      window.removeEventListener('touchend', handleGlobalWigEnd);
    };
  }, [isWigDragging, dragStart]);

  // Handle direct booking setup depending on selected style
  const handleQuickBook = () => {
    const classicHaircut = services.find(s => s.id === 's-1') || services.find(s => s.category === 'hair');
    if (classicHaircut) {
      onSelectService(classicHaircut);
    }
  };

  const clearCustomImage = () => {
    setCustomImage(null);
  };

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      
      {/* Visual Elegant Editorial Header */}
      <div className="border-b border-white/5 pb-8 space-y-2 bg-black/10 backdrop-blur-[0.5px]">
        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block flex items-center gap-1.5 font-bold font-sans">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          {lang === 'kg' ? 'ОНЛАЙН СТИЛЬ ЖАСОО КҮЗГҮСҮ' : 'ВИРТУАЛЬНОЕ ЗЕРКАЛО И TRY-ON'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
          {lang === 'kg' ? 'Интерактивдүү' : 'Интерактивный'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'Күзгү' : 'Виртуальный Барбер'}</span>
        </h2>
        <p className="text-sm text-white/50 max-w-2xl font-light font-sans">
          {lang === 'kg' 
            ? 'Сүрөттү чейин жана кийин кылып көрүңүз! Биздин модель аркылуу чачтын өзгөрүүсүн сыдырып текшериңиз, же өзүңүздүн сүрөтүңүздү жүктөп, алтын сызыктуу чач үлгүлөрүн тууралап кийип көрүңүз.' 
            : 'Взгляните на разницу До и После! Сравнивайте новые стрижки на нашем манекене с помощью интерактивного слайдера, либо скачайте свое фото для примерки золотых 3D-контуров причесок.'}
        </p>
      </div>

      {/* Mode Switches: Model vs Custom Upload */}
      <div className="flex border-b border-white/10 w-fit pb-1 gap-2 font-sans">
        <button
          onClick={() => setMode('model')}
          className={`px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
            mode === 'model'
              ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]'
              : 'text-white/40 hover:text-white'
          }`}
        >
          {lang === 'kg' ? 'Бишкектик Манекен (Үлгү)' : 'Наш Кыргызский Манекен'}
        </button>
        <button
          onClick={() => setMode('custom')}
          className={`px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer ${
            mode === 'custom'
              ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]'
              : 'text-white/40 hover:text-white'
          }`}
        >
          {lang === 'kg' ? 'Өз Сүрөтүмдү Жүктөө' : 'Примерить на свое фото'}
        </button>
      </div>

      {/* RENDER MODE 1: MODEL TRY-ON WITH SLIDER */}
      {mode === 'model' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Workspace Frame (Slider or Side-by-Side) */}
          <div className="lg:col-span-8 flex flex-col items-center gap-4">
            
            {/* View layout selectors */}
            <div className="flex bg-black/45 p-1 border border-white/10 w-fit gap-2 font-sans self-start">
              <button
                onClick={() => setViewType('slider')}
                className={`px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider cursor-pointer ${
                  viewType === 'slider' ? 'bg-[#D4AF37] text-black font-extrabold' : 'text-white/50 hover:text-white'
                }`}
              >
                {lang === 'kg' ? 'Экранды Бөлүү Күзгүсү' : 'Сплит-Слайдер (Күзгү)'}
              </button>
              <button
                onClick={() => setViewType('side-by-side')}
                className={`px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider cursor-pointer ${
                  viewType === 'side-by-side' ? 'bg-[#D4AF37] text-black font-extrabold' : 'text-white/50 hover:text-white'
                }`}
              >
                {lang === 'kg' ? 'Жанаша Салыштыруу' : 'Бок о Бок (Сравнение)'}
              </button>
            </div>

            {/* SPLIT SLIDER VIEW COMPONENT */}
            {viewType === 'slider' ? (
              <div
                ref={sliderContainerRef}
                className="w-full max-w-[480px] aspect-[9/16] relative select-none overflow-hidden border border-white/10 bg-black/20 shadow-2xl user-select-none touch-none rounded-sm"
                onMouseDown={() => setIsSliderDragging(true)}
                onTouchStart={() => setIsSliderDragging(true)}
              >
                {/* Before text label */}
                <div className="absolute left-4 top-4 z-10 bg-black/75 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-white border border-white/10">
                  {lang === 'kg' ? 'Жасала элек (BEFORE)' : 'ДО СТРИЖКИ'}
                </div>

                {/* After text label */}
                <div className="absolute right-4 top-4 z-10 bg-[#D4AF37]/90 px-2.5 py-1 text-[10px] font-mono text-black uppercase tracking-widest font-extrabold border border-white/20">
                  {lang === 'kg' ? 'Кийин (AFTER)' : 'ПОСЛЕ'}
                </div>

                {/* Back Image (Original, "Before") */}
                <img
                  src={modelImages.original}
                  alt="Original"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pointer-events-none"
                />

                {/* Front Image (Selected Style, clipping matches sliderProgress) */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: `polygon(${sliderPosition}% 0px, 100% 0px, 100% 100%, ${sliderPosition}% 100%)`
                  }}
                >
                  <img
                    src={modelImages[selectedStyleId]}
                    alt={selectedStyleId}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Visual Draggable split handle bar */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#D4AF37] cursor-ew-resize z-20"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Circle button marker with elegant visual representation */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black border-2 border-[#D4AF37] flex items-center justify-center shadow-xl cursor-ew-resize">
                    <div className="flex gap-0.5 text-[#D4AF37]">
                      <span className="text-[10px] font-extrabold">&lt;</span>
                      <span className="text-[10px] font-extrabold">&gt;</span>
                    </div>
                  </div>
                </div>

                {/* Floating style indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/85 border border-white/10 text-xs text-white/90 px-4 py-2 font-serif text-center w-[80%] rounded-xs">
                  {selectedStyleId === 'fade' && (lang === 'kg' ? 'Мурунку чач ➔ Заманбап Fade үлгүсү' : 'Старый стиль ➔ Высокий Фейд (Fade)')}
                  {selectedStyleId === 'crop' && (lang === 'kg' ? 'Мурунку чач ➔ Текстуралык Crop үлгүсү' : 'Старый стиль ➔ Модный Кроп (Crop)')}
                  {selectedStyleId === 'pompadour' && (lang === 'kg' ? 'Мурунку чач ➔ Көлөмдүү Pompadour үлгүсү' : 'Старый стиль ➔ Помпадур Элвис Классик')}
                </div>
              </div>
            ) : (
              /* SIDE BY SIDE VIEWER */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[800px] font-sans">
                {/* Left side before */}
                <div className="space-y-2">
                  <span className="text-[10px] text-white/40 block tracking-widest uppercase font-mono">{lang === 'kg' ? 'КЫРКЫЛГАНГА ЧЕЙИН' : 'ДО СТРИЖКИ'}</span>
                  <div className="aspect-[9/16] relative border border-white/5 bg-black/30">
                    <img src={modelImages.original} alt="Before" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>

                {/* Right side after styled */}
                <div className="space-y-2">
                  <span className="text-[10px] text-[#D4AF37] block tracking-widest uppercase font-mono font-bold">{lang === 'kg' ? 'КЫРКЫЛГАНДАН КИЙИН' : 'МОДЕЛИРОВАНИЕ'}</span>
                  <div className="aspect-[9/16] relative border border-[#D4AF37]/30 bg-black/30">
                    <img src={modelImages[selectedStyleId]} alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-4 right-4 bg-[#D4AF37] text-black text-[10px] font-bold px-3 py-1 font-mono uppercase">
                      {selectedStyleId}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Style Selection Panels and Booking Option */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#161616]/95 border border-white/5 p-6 sm:p-8 space-y-6 backdrop-blur-sm">
              <h3 className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold border-b border-white/5 pb-3">
                {lang === 'kg' ? 'Чач жасалгалоо түрүн тандаңыз:' : 'Выбор прически для визуализации:'}
              </h3>

              <div className="space-y-4">
                {/* Fade trigger */}
                <div
                  onClick={() => setSelectedStyleId('fade')}
                  className={`border p-4 cursor-pointer transition-all flex items-start gap-3 ${
                    selectedStyleId === 'fade'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white'
                      : 'border-white/5 bg-black/20 hover:border-white/15 text-white/60'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border border-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 ${selectedStyleId === 'fade' ? 'bg-[#D4AF37]/20' : ''}`}>
                    {selectedStyleId === 'fade' && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></div>}
                  </div>
                  <div className="font-sans">
                    <strong className="block text-sm font-serif text-white">{lang === 'kg' ? 'Заманбап Фейд (Fade)' : 'Высокий Фейд (Fade)'}</strong>
                    <span className="block text-[11px] text-white/45 mt-1 leading-relaxed">
                      {lang === 'kg' ? 'Желке жана капталдары жукарып, үстүнкү чач менен плавно айкалышат. Абдан суроо-талапка ээ.' : 'Коротко выбритые виски с идеальным аккуратным градиентом к макушке.'}
                    </span>
                  </div>
                </div>

                {/* Crop trigger */}
                <div
                  onClick={() => setSelectedStyleId('crop')}
                  className={`border p-4 cursor-pointer transition-all flex items-start gap-3 ${
                    selectedStyleId === 'crop'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white'
                      : 'border-white/5 bg-black/20 hover:border-white/15 text-white/60'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border border-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 ${selectedStyleId === 'crop' ? 'bg-[#D4AF37]/20' : ''}`}>
                    {selectedStyleId === 'crop' && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></div>}
                  </div>
                  <div className="font-sans">
                    <strong className="block text-sm font-serif text-white">{lang === 'kg' ? 'Текстуралык Кроп (Crop)' : 'Текстурный Кроп (Crop)'}</strong>
                    <span className="block text-[11px] text-white/45 mt-1 leading-relaxed">
                      {lang === 'kg' ? 'Үстү текстуралуу жана калың, маңдайы кыска түз сызык кыркылып, заманбап спорттук мүнөз берет.' : 'Короткая стрижка с горизонтальной прямой челкой и рваной текстурой.'}
                    </span>
                  </div>
                </div>

                {/* Pompadour trigger */}
                <div
                  onClick={() => setSelectedStyleId('pompadour')}
                  className={`border p-4 cursor-pointer transition-all flex items-start gap-3 ${
                    selectedStyleId === 'pompadour'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white'
                      : 'border-white/5 bg-black/20 hover:border-white/15 text-white/60'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border border-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 ${selectedStyleId === 'pompadour' ? 'bg-[#D4AF37]/20' : ''}`}>
                    {selectedStyleId === 'pompadour' && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></div>}
                  </div>
                  <div className="font-sans">
                    <strong className="block text-sm font-serif text-white">{lang === 'kg' ? 'Помпадур Классикалык' : 'Классический Помпадур'}</strong>
                    <span className="block text-[11px] text-white/45 mt-1 leading-relaxed">
                      {lang === 'kg' ? 'Бийик көлөм коюлуп, артка жалтырак укладка менен тарала турган тарыхый классикалык модель.' : 'Премиальный объемный зачес назад в вечно модном ретро-стиле.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleQuickBook}
                className="w-full bg-[#D4AF37] hover:bg-white text-black py-4 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-md font-sans transition-all hover:scale-[1.01]"
              >
                <Scissors className="w-4 h-4" />
                {lang === 'kg' ? 'ОНЛАЙН БРОНДОО САКТОО' : 'Записаться на этот образ'}
              </button>
            </div>

            {/* AI Advisor Context recommendation short panel */}
            <div className="bg-[#1D1D1D]/90 p-5 border border-white/5 space-y-2 font-sans backdrop-blur-sm">
              <span className="text-[9px] uppercase tracking-wider text-[#D4AF37] block font-bold">
                {lang === 'kg' ? 'БАРБЕРДИН КЕҢЕШИ:' : 'СОВЕТ ОПЫТНОГО БАРБЕРА'}
              </span>
              <p className="text-[11px] text-white/50 leading-relaxed font-light">
                {lang === 'kg' 
                  ? 'Өзүңүз байкагандай, биздин каармандын бет түрү тегерек/кыска болгондуктан, Көлөмдүү Помпадур же капталдары бийик кыскартылган Фейд анын жүзүн кыйла симметриялуу жана узунураак көрсөтүп, статус берет.' 
                  : 'Для модели с плотными чертами лица наиболее выигрышно смотрится Фейд или Помпадур: за счет вертикального объема они визуально удлиняют профиль и делают скулы мужественными.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* RENDER MODE 2: CUSTOM IMAGE UPLOAD & GOLD WIREFRAME TRY-ON */}
      {mode === 'custom' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Custom Try-on Workspace */}
          <div className="lg:col-span-8 flex flex-col items-center gap-6">
            
            {customImage ? (
              <div className="space-y-4 w-full flex flex-col items-center">
                {/* Visual Board Work Area */}
                <div
                  ref={wigContainerRef}
                   id="custom-tryon-board"
                  className="w-full max-w-[480px] aspect-[9/16] relative overflow-hidden border border-[#D4AF37]/30 bg-black/45 select-none touch-none shadow-2xl rounded-sm"
                >
                  {/* Watermark Label */}
                  <div className="absolute right-4 top-4 z-10 bg-black/75 border border-white/10 px-2 text-[9px] font-mono uppercase tracking-widest text-white/60">
                    {lang === 'kg' ? 'КУРАМДУУ ЖҮЗ КҮЗГҮ' : '3D STENCIL MIRROR'}
                  </div>

                  {/* Backdrop User Uploaded Photo */}
                  <img
                    src={customImage}
                    alt="Custom Upload"
                    className="w-full h-full object-cover pointer-events-none select-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Absolute Wig Overlay Render */}
                  <div
                    onMouseDown={handleWigMouseDown}
                    onTouchStart={handleWigTouchStart}
                    className="absolute cursor-move select-none touch-none active:scale-105 transition-transform duration-75"
                    style={{
                      left: `${wigX}px`,
                      top: `${wigY}px`,
                      transform: `scale(${wigScale}) rotate(${wigRotation}deg)`,
                      width: '180px',
                      height: '180px',
                      transformOrigin: 'center'
                    }}
                  >
                    {/* SVG styling representation */}
                    <svg
                      viewBox={stylizedWigs.find(w => w.id === selectedWigId)?.viewBox || '0 0 100 100'}
                      className="w-full h-full text-[#D4AF37] drop-shadow-[0_0_15px_rgba(212,175,55,0.7)]"
                    >
                      <path
                        d={stylizedWigs.find(w => w.id === selectedWigId)?.svgPath}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    {/* Draggable highlight dot marker */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#D4AF37] border-2 border-black animate-ping"></div>
                  </div>

                  {/* Helper visual note */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md p-2 border border-white/10 text-[10px] text-center text-white/70">
                    {lang === 'kg' 
                      ? 'Алтын чач контурун кармап, башыңызга тууралаңыз. Оң тараптагы баскычтар менен чоңойтуп-кичирейтиңиз.' 
                      : 'Зажмите пальцем/курсором золотые волосы и переместите на голову. Масштабируйте кнопками справа.'}
                  </div>
                </div>

                {/* Stencil Transformation Fine-tuning Controls */}
                <div className="bg-[#121212] border border-white/10 p-4 w-full max-w-[480px] grid grid-cols-5 gap-2 items-center font-sans">
                  {/* Zoom out */}
                  <button
                    onClick={() => setWigScale(s => Math.max(0.5, s - 0.05))}
                    className="bg-white/5 hover:bg-white/10 text-white p-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer font-bold text-[9px]"
                  >
                    <ZoomOut className="w-4 h-4 text-[#D4AF37]" />
                    {lang === 'kg' ? 'КИЧИРЕЙТҮҮ' : 'МЕНЬШЕ'}
                  </button>

                  {/* Zoom in */}
                  <button
                    onClick={() => setWigScale(s => Math.min(2.0, s + 0.05))}
                    className="bg-white/5 hover:bg-white/10 text-white p-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer font-bold text-[9px]"
                  >
                    <ZoomIn className="w-4 h-4 text-[#D4AF37]" />
                    {lang === 'kg' ? 'ЧОҢОЙТУУ' : 'БОЛЬШЕ'}
                  </button>

                  {/* Rotate right */}
                  <button
                    onClick={() => setWigRotation(r => r + 5)}
                    className="bg-white/5 hover:bg-white/10 text-white p-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer font-bold text-[9px]"
                  >
                    <RotateCw className="w-4 h-4 text-[#D4AF37]" />
                    {lang === 'kg' ? 'БУРУУ' : 'ПОВОРОТ'}
                  </button>

                  {/* Centering reset */}
                  <button
                    onClick={() => {
                      setWigX(120);
                      setWigY(110);
                      setWigScale(1.0);
                      setWigRotation(0);
                    }}
                    className="bg-white/5 hover:bg-white/10 text-white p-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer font-bold text-[9px]"
                  >
                    <RefreshCw className="w-4 h-4 text-[#D4AF37]" />
                    {lang === 'kg' ? 'БАШТАН' : 'СБРОС'}
                  </button>

                  {/* Clear image */}
                  <button
                    onClick={clearCustomImage}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2.5 flex flex-col items-center justify-center gap-1 cursor-pointer font-bold text-[9px]"
                  >
                    <Trash2 className="w-4 h-4" />
                    {lang === 'kg' ? 'ӨЧҮРҮҮ' : 'УДАЛИТЬ'}
                  </button>
                </div>
              </div>
            ) : (
              /* Custom Photo Upload Entry Box */
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full max-w-[480px] aspect-[4/3] border-2 border-dashed border-white/20 hover:border-[#D4AF37] bg-[#161616]/95 hover:bg-black/40 transition-all cursor-pointer p-8 flex flex-col items-center justify-center text-center gap-4 rounded-sm"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-[#D4AF37] border border-white/10 shadow-lg">
                  <Upload className="w-7 h-7" />
                </div>
                <div className="space-y-1 font-sans">
                  <p className="text-sm font-semibold text-white">
                    {lang === 'kg' ? 'СҮРӨТҮҢҮЗДҮ ШУЛ ЖЕРГЕ ЖҮКТӨҢҮЗ' : 'НАЖМИТЕ ДЛЯ ЗАГРУЗКИ ФОТО'}
                  </p>
                  <p className="text-xs text-white/40 max-w-sm">
                    {lang === 'kg' 
                      ? 'Камераңыз менен жүзүңүздү түз түшүрүп жүктөп алыңыз. Биздин курал ага чач контурун дал келтирет.' 
                      : 'Загрузите качественное селфи анфас, чтобы примерить золотые чертежи мужских укладок.'}
                  </p>
                </div>
                
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}
          </div>

          {/* Custom Try-on Right Side Selector panels */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#161616]/95 border border-white/5 p-6 sm:p-8 space-y-6 backdrop-blur-sm">
              <h3 className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold border-b border-white/5 pb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#D4AF37]" />
                {lang === 'kg' ? 'КОНТУРДУ ТАНДОО:' : 'ВЫБОР КОНТУРА:'}
              </h3>

              <div className="grid grid-cols-1 gap-2">
                {stylizedWigs.map((wig) => {
                  const isSelected = selectedWigId === wig.id;
                  return (
                    <div
                      key={wig.id}
                      onClick={() => setSelectedWigId(wig.id)}
                      className={`border p-3 cursor-pointer transition-all flex justify-between items-center ${
                        isSelected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/5 text-white font-bold'
                          : 'border-white/5 bg-black/20 hover:border-white/15 text-white/50'
                      }`}
                    >
                      <span className="text-xs font-sans">
                        {lang === 'kg' ? wig.nameKg : wig.nameRu}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-[#D4AF37]" />}
                    </div>
                  );
                })}
              </div>

              {/* Instructions banner */}
              <div className="border border-white/5 p-4 bg-black/30 font-sans space-y-2">
                <span className="text-[10px] uppercase font-bold text-white/70 block flex items-center gap-1.5 leading-none">
                  <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {lang === 'kg' ? 'КАНТИП ИШТЕЙТ?' : 'КАК ЭТО РАБОТАЕТ?'}
                </span>
                <ol className="text-[10px] text-white/50 space-y-1.5 list-decimal pl-3.5 leading-relaxed font-light">
                  <li>{lang === 'kg' ? 'Алдыңкы бетти гана карап түшкөн так сүрөттү жүктөңүз.' : 'Загрузите портретное фото в хорошем освещении.'}</li>
                  <li>{lang === 'kg' ? 'Бул тизмектен өзүңүзгө жаккан кыркуу контурун чыкылдатыңыз.' : 'Выберите желаемый контур волос из списка выше.'}</li>
                  <li>{lang === 'kg' ? 'Экрандагы алтын чач каптамасын сүйрөп, башыңыздагы чач ордуна кетириңиз.' : 'Перетащите контур на голову и выровняйте его.'}</li>
                  <li>{lang === 'kg' ? 'Масштабдоо баскычтары менен чачыңыздын өлчөмүнө тууралаңыз.' : 'Используйте кнопки масштабирования для точной посадки.'}</li>
                </ol>
              </div>

              {/* Instant Book CTA */}
              <button
                onClick={handleQuickBook}
                className="w-full bg-[#D4AF37] hover:bg-white text-black py-3.5 text-xs uppercase tracking-widest font-extrabold flex items-center justify-center gap-1.5 cursor-pointer font-sans transition-all"
              >
                {lang === 'kg' ? 'БАРБЕРГЕ СҮРӨТКӨ КАТТАЛЫП ЖАЗЫЛУУ' : 'Записаться с этим чертежом'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer warning/assurance bar */}
      <div className="bg-[#1D1D1D]/90 p-5 border border-white/5 flex items-start gap-4 font-sans backdrop-blur-sm shadow-md">
        <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
          <Eye className="w-4 h-4 text-[#D4AF37]" />
        </div>
        <div className="space-y-1">
          <h5 className="text-xs font-bold text-white uppercase tracking-wider">
            {lang === 'kg' ? 'ТАРМАКТЫК КООПСУЗДУК КЕПИЛДИГИ' : 'ПОЛНАЯ КОНФИДЕНЦИАЛЬНОСТЬ'}
          </h5>
          <p className="text-[11px] text-white/50 leading-relaxed font-light">
            {lang === 'kg' 
              ? 'Эскертүү: Сиз жүктөгөн сүрөттөр эч качан серверилге сакталбайт же башкалар тарабынан көрүнбөйт. Бардык иштетүүлөр сиздин браузериңиздин ичинде гана реалдуу убакытта коопсуз аткарылат.' 
              : 'Фотографии обрабатываются в реальном времени исключительно внутри вашего браузера. Мы гарантируем полную анонимность: ваши снимки не сохраняются на сервере и не видны сотрудникам.'}
          </p>
        </div>
      </div>
    </div>
  );
}

// Minimal types matching so TS compilation passes cleanly
type AnyMouseEvent = MouseEvent & { clientX: number };
type AnyTouchEvent = TouchEvent & { touches: { clientX: number }[] };
