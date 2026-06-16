/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, MapPin, Clock, Award, Star, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Service } from '../types';
import { useLanguage } from '../LanguageContext';

interface HeroSectionProps {
  popularServices: Service[];
  onBookNow: () => void;
  onExploreAI: () => void;
  onSelectService: (service: Service) => void;
}

export default function HeroSection({
  popularServices,
  onBookNow,
  onExploreAI,
  onSelectService
}: HeroSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 w-full min-h-[calc(100vh-80px)] bg-transparent text-[#E5E5E5] overflow-hidden">
      {/* Left Column: Splash Typography and Main CTA */}
      <section className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 md:py-20 relative border-b lg:border-b-0 lg:border-r border-white/5 bg-black/10 backdrop-blur-[0.5px]">
        <div className="absolute top-10 left-10 text-[140px] md:text-[200px] font-serif font-black leading-none text-white/[0.01] pointer-events-none select-none z-0">
          STIL
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 space-y-6 max-w-xl"
        >
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 px-3 py-1.5 border border-[#D4AF37]/20 text-xs sm:text-[11px] uppercase tracking-widest text-[#D4AF37]">
            <Award className="w-3.5 h-3.5" />
            {t('hero.badge')}
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif font-light leading-[1.1] text-white">
            {t('hero.title_part1')} <br />
            <span className="italic text-[#D4AF37] font-normal">{t('hero.title_and')}</span> {t('hero.title_part2')}
          </h2>

          <p className="text-base sm:text-lg text-white/70 leading-relaxed font-light font-sans">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4">
            <button
              id="hero-booking-cta"
              onClick={onBookNow}
              className="bg-[#D4AF37] text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg shadow-[#D4AF37]/10 active:scale-95 cursor-pointer"
            >
              {t('navbar.book_now')}
            </button>

            <button
              id="hero-ai-cta"
              onClick={onExploreAI}
              className="bg-transparent border border-[#D4AF37] text-[#D4AF37] px-6 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {t('hero.ai_cta')}
            </button>
          </div>

          {/* Satisfied Clients Footer Widget */}
          <div className="flex items-center gap-4 pt-10 border-t border-white/5">
            <div className="flex -space-x-3">
              <div className="w-8 h-8 rounded-full border border-[#111111] bg-amber-700 flex items-center justify-center text-[10px] font-bold text-white">A</div>
              <div className="w-8 h-8 rounded-full border border-[#111111] bg-teal-800 flex items-center justify-center text-[10px] font-bold text-white">Б</div>
              <div className="w-8 h-8 rounded-full border border-[#111111] bg-gray-600 flex items-center justify-center text-[10px] font-bold text-white">У</div>
              <div className="w-8 h-8 rounded-full border border-[#111111] bg-yellow-600 flex items-center justify-center text-[10px] font-bold text-white">M</div>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/50">
              <span className="text-[#D4AF37] font-bold font-mono text-xs">1200+</span> {t('hero.satisfied_clients')}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Right Column: Key Services Preview & Store Location */}
      <section className="lg:col-span-5 bg-[#161616]/85 backdrop-blur-[1px] flex flex-col justify-between py-12 px-6 sm:px-12">
        <div className="space-y-10">
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-8 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#D4AF37]"></span>
              {t('hero.popular_services')}
            </h3>

            <div className="space-y-6">
              {popularServices.filter(s => s.popular).map((service) => (
                <div
                  key={service.id}
                  id={`hero-service-${service.id}`}
                  onClick={() => onSelectService(service)}
                  className="group cursor-pointer border-b border-white/[0.03] pb-4 hover:border-[#D4AF37]/30 transition-all"
                >
                  <div className="flex justify-between items-end mb-1">
                    <h4 className="text-lg font-serif text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                      {service.name}
                    </h4>
                    <span className="text-[#D4AF37] font-mono text-sm font-medium">
                      {service.price} {t('services.currency')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-white/40 font-light truncate max-w-[280px]">
                      {service.description}
                    </p>
                    <span className="text-[10px] text-white/45 bg-white/5 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                      {service.duration} {t('hero.minutes')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Promo code card */}
          <div className="p-6 border border-white/5 bg-[#1D1D1D]/90 relative overflow-hidden group hover:border-[#D4AF37]/30 transition-all">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-[#D4AF37] flex items-center justify-center text-black text-[10px] font-bold font-mono uppercase tracking-tighter rounded-full rotate-12">
              -15%
            </div>
            <p className="text-xs italic text-white/80 mb-3 pr-6">
              {t('hero.promo_text')}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-[8px] uppercase tracking-widest text-white/30">{t('hero.promo_label')}</span>
                <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] font-mono">ELIT2024</span>
              </div>
              <span className="text-[10px] text-white/50 border border-white/10 px-3 py-1 uppercase tracking-widest rounded-sm bg-black/20">
                {t('hero.promo_valid')}
              </span>
            </div>
          </div>
        </div>

        {/* Studio footer details */}
        <div className="grid grid-cols-2 gap-4 pt-10 mt-10 border-t border-white/5">
          <div className="space-y-1">
            <span className="block text-[9px] uppercase tracking-widest text-[#D4AF37]/60 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#D4AF37]" />
              {t('hero.address_label')}
            </span>
            <p className="text-xs leading-relaxed text-white/80 font-light">
              {t('hero.address_value')}
            </p>
          </div>
          <div className="space-y-1">
            <span className="block text-[9px] uppercase tracking-widest text-[#D4AF37]/60 flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#D4AF37]" />
              {t('hero.hours_label')}
            </span>
            <p className="text-xs leading-relaxed text-white/80 font-light">
              {t('hero.hours_value')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

