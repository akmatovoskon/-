/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Scissors, Calendar, Sparkles, MessageSquare, ClipboardList, Languages } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenBooking }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="w-full bg-[#111111]/95 border-b border-white/10 px-6 py-5 flex flex-col md:flex-row justify-between items-center z-20 gap-4 sticky top-0 backdrop-blur-md">
      <div className="flex flex-col items-center md:items-start cursor-pointer" onClick={() => setActiveTab('home')}>
        <span className="text-[9px] tracking-[0.4em] uppercase text-[#D4AF37] font-medium">
          {t('common.brand_class')}
        </span>
        <div className="flex items-center gap-2 mt-1">
          <Scissors className="w-5 h-5 text-[#D4AF37]" id="logo-icon-scissors" />
          <h1 className="text-2xl md:text-3xl font-serif tracking-tighter text-white">
            ELIT <span className="text-[#D4AF37] italic">CHACH TARACH</span>
          </h1>
        </div>
      </div>

      <nav className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6 lg:gap-8 text-xs uppercase tracking-widest font-medium text-white/70">
        <button
          id="nav-home"
          onClick={() => setActiveTab('home')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative ${
            activeTab === 'home' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          {t('navbar.home')}
        </button>
        <button
          id="nav-services"
          onClick={() => setActiveTab('services')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative ${
            activeTab === 'services' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          {t('navbar.services')}
        </button>
        <button
          id="nav-haircut-styles"
          onClick={() => setActiveTab('haircut-styles')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative ${
            activeTab === 'haircut-styles' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          {lang === 'kg' ? 'Чач кыркуу түрлөрү' : 'Виды стрижек'}
        </button>
        <button
          id="nav-virtual-mirror"
          onClick={() => setActiveTab('virtual-mirror')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative flex items-center gap-1.5 ${
            activeTab === 'virtual-mirror' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          {lang === 'kg' ? 'ЖИ Күзгүсү (Try On)' : 'ИИ-Зеркало (Try On)'}
        </button>
        <button
          id="nav-stylists"
          onClick={() => setActiveTab('stylists')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative ${
            activeTab === 'stylists' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          {t('navbar.stylists')}
        </button>
        <button
          id="nav-ai"
          onClick={() => setActiveTab('ai-advisor')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative flex items-center gap-1.5 ${
            activeTab === 'ai-advisor' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
          {t('navbar.ai')}
        </button>
        <button
          id="nav-my-appointments"
          onClick={() => setActiveTab('my-appointments')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative flex items-center gap-1.5 ${
            activeTab === 'my-appointments' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5" />
          {t('navbar.my_appointments')}
        </button>
        <button
          id="nav-reviews"
          onClick={() => setActiveTab('reviews')}
          className={`py-1 hover:text-[#D4AF37] transition-all relative flex items-center gap-1.5 ${
            activeTab === 'reviews' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : ''
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          {t('navbar.reviews')}
        </button>
      </nav>

      {/* Language Switcher and Booking Button */}
      <div className="flex items-center gap-4">
        {/* Sleek aesthetic toggle */}
        <div className="flex items-center gap-1 border border-white/10 p-0.5 bg-black/40 rounded-sm">
          <button
            onClick={() => setLang('kg')}
            className={`px-2 py-1 text-[9px] font-bold transition-all uppercase rounded-xs cursor-pointer ${
              lang === 'kg'
                ? 'bg-[#D4AF37] text-black font-extrabold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            KG
          </button>
          <button
            onClick={() => setLang('ru')}
            className={`px-2 py-1 text-[9px] font-bold transition-all uppercase rounded-xs cursor-pointer ${
              lang === 'ru'
                ? 'bg-[#D4AF37] text-black font-extrabold'
                : 'text-white/40 hover:text-white'
            }`}
          >
            RU
          </button>
        </div>

        <button
          id="nav-action-booking"
          onClick={onOpenBooking}
          className="bg-[#D4AF37] hover:bg-white text-black text-xs font-bold uppercase tracking-widest px-5 py-3.5 transition-colors duration-300 md:block"
        >
          {t('navbar.book_now')}
        </button>
      </div>
    </header>
  );
}

