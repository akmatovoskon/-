/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Scissors, Check, ShoppingBag, ListFilter } from 'lucide-react';
import { Service } from '../types';
import { useLanguage } from '../LanguageContext';

interface ServicesListProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

export default function ServicesList({ services, onSelectService }: ServicesListProps) {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hair' | 'beard' | 'combo' | 'spa'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { value: 'all', label: t('services.cat_all') },
    { value: 'hair', label: t('services.cat_hair') },
    { value: 'beard', label: t('services.cat_beard') },
    { value: 'combo', label: t('services.cat_combo') },
    { value: 'spa', label: t('services.cat_spa') },
  ] as const;

  const filteredServices = services.filter((service) => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-7xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Header section with Editorial alignment */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8 bg-black/10 backdrop-blur-[0.5px]">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block">
            {t('services.title_indicator')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
            {lang === 'kg' ? 'Кызматтар жана капчыкка' : 'Наши'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'ылайыктуу баалар' : 'Услуги и цены'}</span>
          </h2>
          <p className="text-sm text-white/50 max-w-md font-light">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Live search input wrapped elegantly */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            id="service-search"
            type="text"
            placeholder={lang === 'kg' ? 'Кызматты издөө...' : 'Поиск услуг...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1D1D1D]/90 border border-white/10 text-white rounded-none py-2.5 pl-10 pr-4 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] transition-all font-sans"
          />
        </div>
      </div>

      {/* Categories Horizontal Rail */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/5 select-none scrollbar-thin">
        <ListFilter className="w-3.5 h-3.5 text-[#D4AF37] mr-1 hidden sm:inline" />
        {categories.map((cat) => (
          <button
            key={cat.value}
            id={`filter-${cat.value}`}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-4 py-2 border text-[11px] uppercase tracking-widest font-bold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === cat.value
                ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                : 'bg-transparent border-white/10 text-white/60 hover:text-white hover:border-white/30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of Services styled as Editorial cards */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-[#161616]/95 border border-white/5 p-6 hover:border-[#D4AF37]/35 transition-all duration-300 flex flex-col justify-between group h-full relative backdrop-blur-sm"
            >
              {service.popular && (
                <span className="absolute top-4 right-4 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/25 text-[9px] uppercase tracking-widest px-2.5 py-1 font-bold font-sans">
                  {lang === 'kg' ? 'Популярдуу' : 'Популярно'}
                </span>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#D4AF37] bg-white/5 py-1 px-2.5 rounded-sm w-fit text-[10px] tracking-widest uppercase font-bold font-mono">
                  <Scissors className="w-3 h-3" />
                  {categories.find((c) => c.value === service.category)?.label}
                </div>

                <div className="pt-2">
                  <h3 className="text-xl font-serif text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                    {service.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-lg font-mono font-medium text-[#D4AF37]">
                      {service.price} {t('services.currency')}
                    </span>
                    <span className="text-xs text-white/40 font-sans">
                      • {service.duration} {t('hero.minutes')}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-light font-sans min-h-[48px]">
                  {service.description}
                </p>

                {/* Benefits Checkbox-list showing VIP nature */}
                <div className="space-y-1.5 pt-2 border-t border-white/5 font-sans">
                  <span className="text-[9px] uppercase tracking-widest text-[#D4AF37]/80 font-bold block">
                    {lang === 'kg' ? 'Кызматтын артыкчылыктары:' : 'Преимущества услуги:'}
                  </span>
                  {service.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-[11px] text-white/60">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span className="truncate">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book now interactive clicker */}
              <div className="mt-8 pt-4 font-sans">
                <button
                  id={`btn-book-${service.id}`}
                  onClick={() => onSelectService(service)}
                  className="w-full bg-[#1F1F1F] group-hover:bg-[#D4AF37] text-white group-hover:text-black py-3 text-xs uppercase tracking-widest font-bold hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer rounded-none border border-white/10 group-hover:border-[#D4AF37]"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {lang === 'kg' ? 'Муну тандап, катталуу' : 'Выбрать и записаться'}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-white/5 bg-[#161616]/90 space-y-4 font-sans">
          <p className="text-lg text-white/50">
            {lang === 'kg' ? 'Сиз сураган издөө параметри боюнча эч кандай кызмат табылган жок.' : 'По вашему запросу услуг не найдено.'}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] hover:underline cursor-pointer"
          >
            {lang === 'kg' ? 'Издөөнү жокко чыгаруу' : 'Сбросить поиск'}
          </button>
        </div>
      )}
    </div>
  );
}
