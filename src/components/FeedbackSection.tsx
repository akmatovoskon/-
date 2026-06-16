/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { MessageSquare, Star, Calendar, Check, Sliders, Award } from 'lucide-react';
import { Review, Stylist } from '../types';
import { useLanguage } from '../LanguageContext';

interface FeedbackSectionProps {
  reviews: Review[];
  stylists: Stylist[];
  onAddNewReview: (stylistId: string, stylistName: string, clientName: string, rating: number, text: string, serviceName: string) => void;
}

export default function FeedbackSection({
  reviews,
  stylists,
  onAddNewReview
}: FeedbackSectionProps) {
  const { lang, t } = useLanguage();
  const [clientName, setClientName] = useState('');
  const [selectedStylistId, setSelectedStylistId] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !reviewText.trim()) {
      alert(lang === 'kg' ? 'Сураныч, атыңызды жана пикирдин текстин толук жазыңыз.' : 'Пожалуйста, заполните имя и текст вашего отзыва.');
      return;
    }

    const stylist = stylists.find(s => s.id === selectedStylistId);
    const stylistName = stylist ? stylist.name : (lang === 'kg' ? 'Каалаган чебер' : 'Любой мастер');
    const serviceName = lang === 'kg' ? 'Премиум кызмат көрсөтүү' : 'Премиальное обслуживание';

    onAddNewReview(
      selectedStylistId || 'st-1',
      stylistName,
      clientName,
      rating,
      reviewText,
      serviceName
    );

    setSuccess(true);
    setClientName('');
    setReviewText('');
    setSelectedStylistId('');
    setRating(5);

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  const filteredReviews = reviews.filter((r) => {
    if (filterRating === 'all') return true;
    return r.rating === filterRating;
  });

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Editorial Alignment Header */}
      <div className="border-b border-white/5 pb-8 space-y-2 bg-black/10 backdrop-blur-[0.5px]">
        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block">
          {lang === 'kg' ? 'Ачык Пикирлер жана Коопсуз Сын-Баа' : 'ОТЗЫВЫ НАШИХ ГОСТЕЙ'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
          {lang === 'kg' ? 'Кардарлардын' : 'Реальные'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'Пикирлери' : 'Отзывы'}</span>
        </h2>
        <p className="text-sm text-white/50 max-w-xl font-light leading-relaxed">
          {lang === 'kg'
            ? 'Биз үчүн ар бир кардардын пикири алтынга тете. Төмөндө биздин коноктор калтырган акыркы ой-пикирлерди окуп, өз бааңызды бере аласыз.'
            : 'Каждый отзыв для нас — ориентир для совершенствования. Мы не редактируем оценки и гордимся высоким рейтингом наших топ-барберов.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in font-sans">
        {/* Left column: Standalone Feedback Submission Form */}
        <div className="lg:col-span-5 bg-[#161616]/95 border border-white/5 p-6 sm:p-8 space-y-6 backdrop-blur-sm">
          <h3 className="text-sm uppercase tracking-widest text-[#D4AF37] font-bold border-b border-white/5 pb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            {lang === 'kg' ? 'Пикир калтыруу' : 'Оставить отзыв'}
          </h3>

          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 text-xs rounded-none flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'kg' 
                  ? 'Рахмат! Сиздин пикириңиз ийгиликтүү кошулду жана тизмектин башына жайгаштырылды.' 
                  : 'Спасибо! Ваш отзыв успешно добавлен и сохранен в нашей общей ленте.'}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 font-sans">
              <label className="text-[10px] uppercase text-white/50 block">{lang === 'kg' ? 'Атыңыз *' : 'Ваше Имя *'}</label>
              <input
                id="reviewer-name"
                type="text"
                required
                placeholder={lang === 'kg' ? 'Сыймык Беков' : 'Например, Дмитрий'}
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 text-white p-2.5 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans"
              />
            </div>

            <div className="space-y-1.5 font-sans">
              <label className="text-[10px] uppercase text-white/50 block">
                {lang === 'kg' ? 'Тейлеген адисти тандаңыз' : 'Кто вас обслуживал?'}
              </label>
              <select
                id="reviewer-stylist-select"
                value={selectedStylistId}
                onChange={(e) => setSelectedStylistId(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 text-white p-2.5 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans text-white/70"
              >
                <option value="">{lang === 'kg' ? '-- Тандаңыз (кошумча) --' : '-- Выберите мастера --'}</option>
                {stylists.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} ({st.role})
                  </option>
                ))}
              </select>
            </div>

            {/* Clickable Star Picker */}
            <div className="space-y-1.5 font-sans">
              <span className="block text-[10px] uppercase text-white/50">{lang === 'kg' ? 'Бааңыз (Жылдыздар)' : 'Ваша оценка'}</span>
              <div className="flex items-center gap-1.5 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-0.5 focus:outline-none focus:scale-110 transition-all cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs text-[#D4AF37] font-bold font-mono ml-2">({rating})</span>
              </div>
            </div>

            <div className="space-y-1.5 font-sans">
              <label className="text-[10px] uppercase text-white/50 block">{lang === 'kg' ? 'Пикириңиздин тексти *' : 'Текст отзыва *'}</label>
              <textarea
                id="reviewer-text"
                required
                placeholder={lang === 'kg' ? 'Чебердин иши абдан жакты, баары жогорку деңгээлде болду...' : 'Опишите ваши впечатления от стрижки, ухода, кофе или атмосферы барбершопа...'}
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full bg-[#121212] border border-white/10 text-white p-3 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-white text-black py-3.5 text-xs uppercase tracking-widest font-extrabold transition-all duration-300 cursor-pointer shadow-md font-sans"
            >
              {lang === 'kg' ? 'Пикирди кошуу' : 'Опубликовать'}
            </button>
          </form>
        </div>

        {/* Right column: Reviews feed with filter tools */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center bg-[#161616]/95 border border-white/5 p-4 backdrop-blur-sm">
            <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider flex items-center gap-1.5 font-sans">
              <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
              {lang === 'kg' ? 'ЧЕЛЕКТӨӨ:' : 'ФИЛЬТР:'}
            </span>
            <div className="flex gap-2">
              {[
                { value: 'all', label: lang === 'kg' ? 'Бардыгы' : 'Все' },
                { value: 5, label: '5 ★' },
                { value: 4, label: '4 ★' },
                { value: 3, label: '3 ★' }
              ].map((fItem) => (
                <button
                  key={fItem.value}
                  onClick={() => setFilterRating(fItem.value as any)}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase transition-all tracking-widest cursor-pointer ${
                    filterRating === fItem.value
                      ? 'bg-[#D4AF37] text-black border border-[#D4AF37]'
                      : 'bg-white/5 text-white/60 border border-white/5 hover:text-white'
                  }`}
                >
                  {fItem.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <div
                  key={review.id}
                  id={`review-${review.id}`}
                  className="bg-[#161616]/95 border border-white/5 p-5 space-y-3 relative hover:border-white/10 transition-all backdrop-blur-sm"
                >
                  <div className="flex justify-between items-start gap-4 font-sans">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#D4AF37] font-bold text-xs uppercase font-serif">
                        {review.clientName.charAt(0)}
                      </div>
                      <div>
                        <strong className="text-white text-sm block font-serif">{review.clientName}</strong>
                        <span className="text-[9px] uppercase tracking-wider text-[#D4AF37]/80 block font-mono">
                          {lang === 'kg' ? 'Чебер:' : 'Мастер:'} {review.stylistName}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono text-white/40 block flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {review.date}
                      </span>
                    </div>
                  </div>

                  {/* Stars indicators */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed font-light italic font-sans pl-1.5 border-l-2 border-[#D4AF37]/45">
                    "{review.text}"
                  </p>

                  {review.serviceName && (
                    <span className="inline-block text-[9px] uppercase tracking-widest text-[#D4AF37]/50 font-mono bg-[#1C1C1C] px-2 py-0.5 border border-white/5">
                      {lang === 'kg' ? 'Кызмат:' : 'Услуга:'} {review.serviceName}
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="py-12 border border-white/5 bg-[#161616]/95 text-center text-xs text-white/40 italic backdrop-blur-sm">
                {lang === 'kg' ? 'Бул категория боюнча азырынча пикир калтырыла элек.' : 'Отзывов с такой оценкой пока нет.'}
              </div>
            )}
          </div>

          {/* Slogan Banner */}
          <div className="bg-[#1D1D1D]/90 p-5 border border-white/5 flex items-center gap-3 backdrop-blur-sm font-sans z-10 relative">
            <Award className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-[10px] uppercase font-bold text-white/70 tracking-widest">
              {lang === 'kg' 
                ? 'БАРДЫК ПИКИРЛЕР 100% ЧЫНЫГЫ КАРДАРЛАР КЕЛГЕНДЕ КАЛТЫРГАН КОРСАТКУЧТОРДОР' 
                : 'ВСЕ ОТЗЫВЫ ОСТАВЛЕНЫ РЕАЛЬНЫМИ КЛИЕНТАМИ ПОСЛЕ СЕАНСА'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
