/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesList from './components/ServicesList';
import StylistsList from './components/StylistsList';
import BookingWizard from './components/BookingWizard';
import AiAdvisor from './components/AiAdvisor';
import MyAppointments from './components/MyAppointments';
import FeedbackSection from './components/FeedbackSection';
import SalonMap from './components/SalonMap';
import HaircutStyles from './components/HaircutStyles';
import VirtualMirror from './components/VirtualMirror';
import ChatBot from './components/ChatBot';
import { useLanguage, getTranslatedService, getTranslatedStylist } from './LanguageContext';

import {
  POPULAR_SERVICES,
  STYLISTS,
  INITIAL_REVIEWS,
  Service,
  Stylist,
  Review,
  Appointment
} from './types';

import { Scissors, MapPin, Phone, Clock, MessageSquare, Sparkles, Instagram, Facebook } from 'lucide-react';

export default function App() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('home');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stylists, setStylists] = useState<Stylist[]>([]);

  // Preloads for booking wizard when requested from other tabs
  const [bookingPreService, setBookingPreService] = useState<Service | null>(null);
  const [bookingPreStylist, setBookingPreStylist] = useState<Stylist | null>(null);

  // Initialize data from LocalStorage or seed data on mount
  useEffect(() => {
    // 1. Appointments
    const savedAppts = localStorage.getItem('elit_appointments');
    if (savedAppts) {
      try {
        setAppointments(JSON.parse(savedAppts));
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Reviews
    const savedReviews = localStorage.getItem('elit_reviews');
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        console.error(e);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('elit_reviews', JSON.stringify(INITIAL_REVIEWS));
    }

    // 3. Stylists
    const savedStylists = localStorage.getItem('elit_stylists');
    if (savedStylists) {
      try {
        setStylists(JSON.parse(savedStylists));
      } catch (e) {
        console.error(e);
      }
    } else {
      setStylists(STYLISTS);
      localStorage.setItem('elit_stylists', JSON.stringify(STYLISTS));
    }
  }, []);

  // Sync state helpers to LocalStorage
  const updateSavedAppointments = (newAppts: Appointment[]) => {
    setAppointments(newAppts);
    localStorage.setItem('elit_appointments', JSON.stringify(newAppts));
  };

  const updateReviewsAndStylists = (updatedReviews: Review[], updatedStylists: Stylist[]) => {
    setReviews(updatedReviews);
    setStylists(updatedStylists);
    localStorage.setItem('elit_reviews', JSON.stringify(updatedReviews));
    localStorage.setItem('elit_stylists', JSON.stringify(updatedStylists));
  };

  // 1. Core booking successes
  const handleBookingSuccess = (appointment: Appointment) => {
    const updated = [appointment, ...appointments];
    updateSavedAppointments(updated);
    
    // Smooth navigation directly to user reservations check-list
    setBookingPreService(null);
    setBookingPreStylist(null);
    setActiveTab('my-appointments');
  };

  // 2. Cancellation
  const handleCancelAppointment = (id: string) => {
    const updated = appointments.map((appt) => {
      if (appt.id === id) {
        return { ...appt, status: 'cancelled' as const };
      }
      return appt;
    });
    updateSavedAppointments(updated);
  };

  // 3. New review submitted (re-calculates dynamic master ratings instantly!)
  const handleAddNewReview = (
    stylistId: string,
    stylistName: string,
    clientName: string,
    rating: number,
    text: string,
    serviceName: string
  ) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      stylistId,
      stylistName,
      clientName,
      rating,
      text,
      date: new Date().toISOString().split('T')[0],
      serviceName
    };

    const updatedReviews = [newReview, ...reviews];

    // Compute updated stylist metrics
    const updatedStylists = stylists.map((stylist) => {
      if (stylist.id === stylistId) {
        const matches = updatedReviews.filter((r) => r.stylistId === stylistId);
        const totalRating = matches.reduce((sum, r) => sum + r.rating, 0);
        const newAverage = parseFloat((totalRating / matches.length).toFixed(2));
        
        return {
          ...stylist,
          rating: newAverage,
          reviewsCount: stylist.reviewsCount + 1
        };
      }
      return stylist;
    });

    updateReviewsAndStylists(updatedReviews, updatedStylists);
  };

  // 4. Booking requests triggered from outside elements
  const triggerBookingWithSelections = (service: Service | null, stylist: Stylist | null) => {
    setBookingPreService(service);
    setBookingPreStylist(stylist);
    setActiveTab('booking-wizard');
  };

  const localizedServices = POPULAR_SERVICES.map(s => getTranslatedService(s, lang));
  const localizedStylists = stylists.map(st => getTranslatedStylist(st, lang));

  return (
    <div className="flex flex-col min-h-screen bg-[#111111] text-[#E5E5E5] font-sans antialiased selection:bg-[#D4AF37] selection:text-black relative">
      {/* Premium Atmospheric Background Image Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/src/assets/images/barbershop_bg_1781112535160.png"
          alt="Luxury Barbershop Interior"
          className="w-full h-full object-cover opacity-[0.08] filter blur-[0.5px] scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/80 via-[#111111] to-[#111111]/90"></div>
      </div>

      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => triggerBookingWithSelections(null, null)}
      />

      {/* Main Container Views Wrapper */}
      <main className="flex-grow z-10 relative">
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <>
            <HeroSection
              popularServices={localizedServices}
              onBookNow={() => triggerBookingWithSelections(null, null)}
              onExploreAI={() => setActiveTab('ai-advisor')}
              onSelectService={(service) => triggerBookingWithSelections(service, null)}
            />
            <SalonMap onBookNow={() => triggerBookingWithSelections(null, null)} />
          </>
        )}

        {/* SERVICES CATALOGUE */}
        {activeTab === 'services' && (
          <ServicesList
            services={localizedServices}
            onSelectService={(service) => triggerBookingWithSelections(service, null)}
          />
        )}

        {/* HAIRCUT STYLES CATALOGUE */}
        {activeTab === 'haircut-styles' && (
          <HaircutStyles
            services={localizedServices}
            onSelectService={(service) => triggerBookingWithSelections(service, null)}
            onOpenVirtualMirror={() => setActiveTab('virtual-mirror')}
          />
        )}

        {/* VIRTUAL AI HAIR TRY-ON MIROR */}
        {activeTab === 'virtual-mirror' && (
          <VirtualMirror
            services={localizedServices}
            onSelectService={(service) => triggerBookingWithSelections(service, null)}
          />
        )}

        {/* STYLISTS DIRECTORY */}
        {activeTab === 'stylists' && (
          <StylistsList
            stylists={localizedStylists}
            reviews={reviews}
            onSelectStylist={(stylist) => triggerBookingWithSelections(null, stylist)}
          />
        )}

        {/* BOOKING ONLINE WIZARD */}
        {activeTab === 'booking-wizard' && (
          <div className="px-4 py-8">
            <BookingWizard
              services={localizedServices}
              stylists={localizedStylists}
              preSelectedService={bookingPreService}
              preSelectedStylist={bookingPreStylist}
              onBookingSuccess={handleBookingSuccess}
              onClose={() => {
                setBookingPreService(null);
                setBookingPreStylist(null);
                setActiveTab('home');
              }}
            />
          </div>
        )}

        {/* DYNAMIC AI STYLE ADVISOR */}
        {activeTab === 'ai-advisor' && (
          <AiAdvisor
            services={localizedServices}
            stylists={localizedStylists}
            onApplyRecommendation={triggerBookingWithSelections}
          />
        )}

        {/* MY APPOINTMENTS */}
        {activeTab === 'my-appointments' && (
          <MyAppointments
            appointments={appointments}
            onCancelAppointment={handleCancelAppointment}
            onSubmitReview={handleAddNewReview}
          />
        )}

        {/* GENERAL FEEDBACK */}
        {activeTab === 'reviews' && (
          <FeedbackSection
            reviews={reviews}
            stylists={localizedStylists}
            onAddNewReview={handleAddNewReview}
          />
        )}
      </main>

      {/* Aesthetic Editorial Footer */}
      <footer className="bg-[#171717] border-t border-white/5 py-12 px-6 sm:px-12 mt-12 z-20 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 Brand Header representation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-[#D4AF37]" id="footer-scissors-icon" />
              <span className="font-serif text-lg font-bold tracking-tight text-white">{t('common.brand_name')}</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-light">
              {lang === 'kg'
                ? 'Бишкек шаарындагы эркектердин премиалдык деңгээлдеги эстетикалык салону. Биз жөн гана чач кыркпастан, сиз каалаган жеке образыңызды жаратабыз.'
                : 'Премиальный эстетический мужской салон в Бишкеке. Мы не просто стрижем волосы, мы создаем ваш уникальный персональный стиль.'}
            </p>
            <span className="text-[9px] tracking-widest text-[#D4AF37] block uppercase font-bold">© {new Date().getFullYear()} {t('common.rights_reserved')}</span>
          </div>

          {/* Col 2 Visual Shortcuts */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-white">
              {lang === 'kg' ? 'Ыкчам Шилтемелер' : 'Быстрые ссылки'}
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs text-white/50">
              <button onClick={() => setActiveTab('home')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">{t('navbar.home')}</button>
              <button onClick={() => setActiveTab('services')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">{t('navbar.services')}</button>
              <button onClick={() => setActiveTab('stylists')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer">{t('navbar.stylists')}</button>
              <button onClick={() => setActiveTab('ai-advisor')} className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                {t('navbar.ai')}
              </button>
            </div>
          </div>

          {/* Col 3 Location Details */}
          <div className="space-y-3 text-xs text-white/50">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-white">
              {lang === 'kg' ? 'Байланыш жана Тел' : 'Контакты и Связь'}
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{t('hero.address_value')} {lang === 'kg' ? '(Карасаев кесилиши)' : '(пересечение Карасаева)'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="font-mono">+996 (770) 123-456</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{t('hero.hours_value')}</span>
              </div>
              <div className="text-[10px] text-white/40 italic leading-snug font-light mt-1 pl-6">
                {t('map.parking_notice')}
              </div>
            </div>
          </div>

          {/* Col 4 Social Medias or Slogans */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-white">
              {lang === 'kg' ? 'Бизди Социалдык Тармактардан Издеңиз' : 'Мы в социальных сетях'}
            </h4>
            <p className="text-xs text-white/40 leading-relaxed font-light">
              {lang === 'kg'
                ? 'Акыркы заманбап стилдерибизди, жуманын сунушталган кыркууларын Инстаграм баракчабыздан көрүңүз.'
                : 'Следите за нашими свежими работами, стилями недели и акциями на официальной странице в Instagram.'}
            </p>
            <div className="flex gap-3 pt-1">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Floating Interactive ChatBot Widget */}
      <ChatBot />
    </div>
  );
}
