/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Star, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { Stylist, Review } from '../types';
import { useLanguage } from '../LanguageContext';

interface StylistsListProps {
  stylists: Stylist[];
  reviews: Review[];
  onSelectStylist: (stylist: Stylist) => void;
}

export default function StylistsList({ stylists, reviews, onSelectStylist }: StylistsListProps) {
  const { lang, t } = useLanguage();
  const [activeReviewsStylistId, setActiveReviewsStylistId] = useState<string | null>(null);

  const toggleReviews = (stylistId: string) => {
    setActiveReviewsStylistId(activeReviewsStylistId === stylistId ? null : stylistId);
  };

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Header section with Editorial alignment */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8 bg-black/10 backdrop-blur-[0.5px]">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block">
            {t('stylists.title_indicator')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
            {t('stylists.title_part1')} <span className="italic text-[#D4AF37]">{t('stylists.title_part2')}</span>
          </h2>
          <p className="text-sm text-white/50 max-w-md font-light leading-relaxed">
            {t('stylists.subtitle')}
          </p>
        </div>
      </div>

      {/* Grid of Stylists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stylists.map((stylist) => {
          const stylistReviews = reviews.filter((r) => r.stylistId === stylist.id);
          const isReviewsOpen = activeReviewsStylistId === stylist.id;

          return (
            <div
              key={stylist.id}
              id={`stylist-card-${stylist.id}`}
              className="bg-[#161616]/95 border border-white/5 p-6 md:p-8 hover:border-[#D4AF37]/30 transition-all duration-300 flex flex-col justify-between group rounded-none backdrop-blur-sm"
            >
              <div className="space-y-6">
                {/* Header Profile with Placeholder Colored Portrait and text info */}
                <div className="flex items-start gap-4 sm:gap-6">
                  {/* Colored Circle Block acting as a high-fashion thumbnail */}
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center font-serif text-3xl font-extrabold text-white"
                    style={{ backgroundColor: stylist.avatarUrl }}
                  >
                    {stylist.name.charAt(0)}
                  </div>

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold block">
                      {stylist.role}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-white group-hover:text-[#D4AF37] transition-colors truncate">
                      {stylist.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans">
                      {/* Rating widget */}
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                        <span className="text-xs font-mono font-medium text-white">{stylist.rating.toFixed(2)}</span>
                        <span className="text-[10px] text-white/40 font-light">
                          ({stylistReviews.length} {t('stylists.reviews')})
                        </span>
                      </div>

                      <div className="text-xs text-white/40 font-sans">
                        • {t('stylists.experience')}: <span className="text-white font-medium font-mono">{stylist.experienceYears} {t('stylists.years')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Specialties & Traits */}
                <div className="space-y-2 pt-4 border-t border-white/5 font-sans">
                  <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37]/80 font-bold">
                    {t('stylists.specialties')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {stylist.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-xs text-white/80 bg-white/5 px-3 py-1 border border-white/5 font-light"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Accordion / Review slider for this master */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-4 font-sans">
                <button
                  id={`btn-toggle-reviews-${stylist.id}`}
                  onClick={() => toggleReviews(stylist.id)}
                  className="w-full py-2 text-xs text-white/50 hover:text-white flex items-center justify-between gap-2 border border-white/5 bg-[#1F1F1F]/40 px-3 cursor-pointer hover:border-white/10"
                >
                  <span className="flex items-center gap-1.5 font-mono">
                    {t('stylists.reviews_header')} ({stylistReviews.length})
                  </span>
                  {isReviewsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                {isReviewsOpen && (
                  <div className="space-y-3 pt-2 max-h-60 overflow-y-auto pr-1">
                    {stylistReviews.length > 0 ? (
                      stylistReviews.map((review) => (
                        <div key={review.id} className="bg-black/25 p-3.5 border border-white/[0.03] space-y-1.5">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="font-bold text-white/80">{review.clientName}</span>
                            <span className="text-white/45 font-mono">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-white/70 italic font-light font-sans">
                            "{review.text}"
                          </p>
                          {review.serviceName && (
                            <span className="block text-[9px] uppercase tracking-widest text-[#D4AF37]/50 font-mono">
                              {lang === 'kg' ? 'Кызмат:' : 'Услуга:'} {review.serviceName}
                            </span>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-white/45 italic py-2 text-center font-sans">
                        {t('stylists.no_reviews')}
                      </p>
                    )}
                  </div>
                )}

                {/* Main Action Button */}
                <button
                  id={`btn-book-stylist-${stylist.id}`}
                  onClick={() => onSelectStylist(stylist)}
                  className="w-full bg-[#D4AF37] hover:bg-white text-black py-3.5 text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  {t('stylists.select')}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
