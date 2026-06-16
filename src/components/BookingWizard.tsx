/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Check, User, Phone, ChevronRight, ChevronLeft, Printer, MapPin, Tag, Star } from 'lucide-react';
import { Service, Stylist, Appointment } from '../types';
import { useLanguage } from '../LanguageContext';

interface BookingWizardProps {
  services: Service[];
  stylists: Stylist[];
  preSelectedService: Service | null;
  preSelectedStylist: Stylist | null;
  onBookingSuccess: (appointment: Appointment) => void;
  onClose: () => void;
}

export default function BookingWizard({
  services,
  stylists,
  preSelectedService,
  preSelectedStylist,
  onBookingSuccess,
  onClose
}: BookingWizardProps) {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNote, setClientNote] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [generatedTicket, setGeneratedTicket] = useState<Appointment | null>(null);

  // Set default state based on pre-selection triggers
  useEffect(() => {
    if (preSelectedService) {
      if (!selectedServices.some(s => s.id === preSelectedService.id)) {
        setSelectedServices([preSelectedService]);
      }
      setStep(2); // Jump to stylist selection for speed
    }
    if (preSelectedStylist) {
      setSelectedStylist(preSelectedStylist);
      if (selectedServices.length === 0) {
        setStep(1); // pick service first
      } else {
        setStep(3); // jump to calendar
      }
    }
  }, [preSelectedService, preSelectedStylist]);

  // Generate next 7 days based on language
  const getNextSevenDays = () => {
    const days = [];
    const kgDays = ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'];
    const ruDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    
    const kgMonths = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    const ruMonths = [
      'Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 
      'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'
    ];

    const currentDays = lang === 'kg' ? kgDays : ruDays;
    const currentMonths = lang === 'kg' ? kgMonths : ruMonths;

    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dayName = currentDays[d.getDay()];
      const dateNum = d.getDate();
      const monthName = currentMonths[d.getMonth()];
      const fullIso = d.toISOString().split('T')[0];
      days.push({ dayName, dateNum, monthName, fullIso });
    }
    return days;
  };

  const nextDays = getNextSevenDays();

  // Set default date to today on render
  useEffect(() => {
    if (nextDays.length > 0 && !selectedDate) {
      setSelectedDate(nextDays[0].fullIso);
    }
  }, []);

  const timeSlots = [
    '10:00', '11:00', '12:00', '13:00', '14:00', 
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const handleToggleService = (service: Service) => {
    setSelectedServices(prev =>
      prev.some(s => s.id === service.id)
        ? prev.filter(s => s.id !== service.id)
        : [...prev, service]
    );
  };

  // Promo code execution with dynamic prompts
  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ELIT2024') {
      setAppliedPromo('ELIT2024');
      setDiscountPercent(15);
    } else {
      alert(lang === 'kg' ? 'Промокод туура эмес же эскирген. Сураныч, "ELIT2024" деп жазыңыз (15% арзандатуу).' : 'Неверный промокод. Пожалуйста, введите "ELIT2024" для получения 15% скидки.');
    }
  };

  const subTotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServices.reduce((sum, s) => sum + s.duration, 0);
  const discountAmount = Math.round(subTotal * (discountPercent / 100));
  const finalPrice = Math.max(0, subTotal - discountAmount);

  // Submit appointment record
  const handleCompleteBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      alert(lang === 'kg' ? 'Сураныч, атыңызды жана телефон номуруңузду толтуруңуз!' : 'Пожалуйста, заполните ваше имя и номер телефона!');
      return;
    }

    const activeStylist = selectedStylist || stylists[0];

    const appointment: Appointment = {
      id: `ELIT-${Math.floor(1000 + Math.random() * 9000)}`,
      clientName,
      clientPhone,
      clientNote,
      services: selectedServices,
      stylist: activeStylist,
      date: selectedDate,
      time: selectedTime || '11:00',
      totalPrice: finalPrice,
      totalDuration: totalDuration,
      status: 'pending',
      promoCode: appliedPromo || undefined,
      discountApplied: discountAmount > 0 ? discountAmount : undefined,
      createdAt: new Date().toISOString()
    };

    setGeneratedTicket(appointment);
    onBookingSuccess(appointment);
  };

  const handlePrint = () => {
    window.print();
  };

  // SUCCESS BILLING TICKET BOARD
  if (generatedTicket) {
    return (
      <div className="w-full max-w-2xl mx-auto bg-[#161616]/95 border border-[#D4AF37]/50 p-6 sm:p-10 space-y-8 my-10 animate-fade-in relative backdrop-blur-md">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-[#D4AF37]"></div>

        <div className="text-center space-y-3 font-sans">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
            <Check className="w-8 h-8" />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
            {lang === 'kg' ? 'Жаздыруу Ийгиликтүү Аяктады!' : 'Запись успешно оформлена!'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-serif text-white">
            {lang === 'kg' ? `Урматтуу ${generatedTicket.clientName}, Сизди күтөбүз!` : `Уважаемый ${generatedTicket.clientName}, ждем вас!`}
          </h2>
          <p className="text-xs text-white/50 max-w-md mx-auto">
            {lang === 'kg' 
              ? 'Сиз тандаган убакытта брон ээленди. Салонго келгенде ушул кодду көрсөтүңүз же кыркуу билетин көрсөтүңүз.' 
              : 'Этот билет подтверждает бронирование времени. Покажите код администратору при входе в салон.'}
          </p>
        </div>

        {/* Dynamic Boarding Pass / Ticket styling */}
        <div className="bg-[#1D1D1D]/90 border border-white/5 p-6 space-y-6 relative overflow-hidden font-mono text-xs">
          {/* Side decorative punch circles */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-6 h-6 rounded-full bg-[#111111]"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-6 h-6 rounded-full bg-[#111111]"></div>

          <div className="flex justify-between items-start border-b border-white/5 pb-4 font-sans">
            <div>
              <span className="block text-[8px] uppercase tracking-widest text-[#D4AF37] font-mono">{lang === 'kg' ? 'САЛОН' : 'САЛОН'}</span>
              <span className="text-white font-serif text-sm font-bold">{t('common.brand_name')}</span>
            </div>
            <div className="text-right">
              <span className="block text-[8px] uppercase tracking-widest text-white/40 font-mono">{lang === 'kg' ? 'ЖАЗЫЛУУ КОДУ' : 'КОД ЗАПИСИ'}</span>
              <span className="text-[#D4AF37] font-bold text-base tracking-wider font-mono">{generatedTicket.id}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-b border-white/5 pb-4 font-sans">
            <div>
              <span className="block text-[8px] uppercase text-white/40">{lang === 'kg' ? 'КАРДАР' : 'КЛИЕНТ'}</span>
              <span className="text-white font-medium">{generatedTicket.clientName}</span>
            </div>
            <div>
              <span className="block text-[8px] uppercase text-white/40">{lang === 'kg' ? 'ТЕЛЕФОН' : 'ТЕЛЕФОН'}</span>
              <span className="text-white font-medium">{generatedTicket.clientPhone}</span>
            </div>
            <div>
              <span className="block text-[8px] uppercase text-white/40">{lang === 'kg' ? 'КҮНҮ' : 'ДАТА'}</span>
              <span className="text-white font-medium">{generatedTicket.date}</span>
            </div>
            <div>
              <span className="block text-[8px] uppercase text-white/40">{lang === 'kg' ? 'УБАКТЫСЫ' : 'ВРЕМЯ'}</span>
              <span className="text-white font-medium">{generatedTicket.time}</span>
            </div>
          </div>

          {/* Chosen services list inside ticket */}
          <div className="space-y-1 font-sans">
            <span className="block text-[8px] uppercase text-white/40 mb-1">
              {lang === 'kg' ? `ТАНДАЛГАН КЫЗМАТТАР (${generatedTicket.services.length})` : `ВЫБРАННЫЕ УСЛУГИ (${generatedTicket.services.length})`}
            </span>
            {generatedTicket.services.map((s, idx) => (
              <div key={idx} className="flex justify-between text-white/80">
                <span>- {s.name}</span>
                <span className="font-mono">{s.price} {t('services.currency')}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-4 space-y-1 font-sans">
            <div className="flex justify-between text-white/80">
              <span className="uppercase text-white/30">{lang === 'kg' ? 'ЧЕБЕР:' : 'МАСТЕР:'}</span>
              <span className="text-white font-bold">{generatedTicket.stylist.name} ({generatedTicket.stylist.role})</span>
            </div>
            <div className="flex justify-between text-white/80">
              <span className="uppercase text-white/30">{lang === 'kg' ? 'УБАКЫТЫ:' : 'ВРЕМЯ:'}</span>
              <span>{generatedTicket.totalDuration} {t('hero.minutes')}</span>
            </div>
            {generatedTicket.discountApplied && (
              <div className="flex justify-between text-[#D4AF37]">
                <span className="uppercase">{lang === 'kg' ? `АРЗАНДАТУУ (${generatedTicket.promoCode}):` : `СКИДКА (${generatedTicket.promoCode}):`}</span>
                <span className="font-mono">-{generatedTicket.discountApplied} {t('services.currency')}</span>
              </div>
            )}
            <div className="flex justify-between text-white text-sm font-bold pt-2 border-t border-dashed border-white/10 font-sans">
              <span className="uppercase tracking-widest text-[#D4AF37]">{lang === 'kg' ? 'ЖАЛПЫ БААСЫ:' : 'ИТОГО К ОПЛАТЕ:'}</span>
              <span className="text-[#D4AF37] font-mono">{generatedTicket.totalPrice} {t('services.currency')}</span>
            </div>
          </div>
        </div>

        {/* Address and Interactive Action Elements */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center text-xs text-white/50 pt-4 font-sans">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>{t('hero.address_value')} ({t('hero.hours_value')})</span>
          </div>

          <div className="flex gap-2">
            <button
              id="ticket-print"
              onClick={handlePrint}
              className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 border border-white/10 font-bold transition-all flex items-center gap-1.5 cursor-pointer font-sans"
            >
              {lang === 'kg' ? 'Басып чыгаруу' : 'Печать билета'}
            </button>
            <button
              id="ticket-close"
              onClick={onClose}
              className="bg-[#D4AF37] hover:bg-white text-black px-5 py-2 font-bold transition-all cursor-pointer font-sans"
            >
              {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ACTIVE STEPS NAVIGATOR
  return (
    <div className="w-full max-w-3xl mx-auto bg-[#161616]/95 border border-white/10 p-6 sm:p-8 space-y-6 my-10 relative backdrop-blur-md">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#D4AF37]"></div>

      {/* Header Wizard title */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5 font-sans">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
            {lang === 'kg' ? `КАДАМ КАТАРЫ ${step} / 4` : `ШАГ ИНДИКАТОР ${step} / 4`}
          </span>
          <h2 className="text-xl sm:text-2xl font-serif text-white">
            {step === 1 && t('booking.step1')}
            {step === 2 && t('booking.step2')}
            {step === 3 && t('booking.step3')}
            {step === 4 && t('booking.step4')}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="text-white/40 hover:text-white text-xs border border-white/5 px-3 py-1 bg-black/20 cursor-pointer font-sans"
        >
          {lang === 'kg' ? 'Каршы' : 'Отмена'}
        </button>
      </div>

      {/* Progress horizontal steps indicator bar */}
      <div className="grid grid-cols-4 gap-2 py-1">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-1.5 transition-all ${
              step >= s ? 'bg-[#D4AF37]' : 'bg-white/10'
            }`}
          ></div>
        ))}
      </div>

      {/* STEP 1: CHOOSE SERVICES */}
      {step === 1 && (
        <div className="space-y-6 font-sans">
          <p className="text-xs text-white/60">
            {lang === 'kg' ? 'Жазылуу үчүн бир же бир нече процедураны белгилеңиз:' : 'Для онлайн-записи выберите одну или несколько процедур:'}
          </p>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {services.map((service) => {
              const isSelected = selectedServices.some(s => s.id === service.id);
              return (
                <div
                  key={service.id}
                  id={`wizard-service-${service.id}`}
                  onClick={() => handleToggleService(service)}
                  className={`border p-4 flex justify-between items-center cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                      : 'border-white/5 bg-black/20 hover:border-white/20'
                  }`}
                >
                  <div className="space-y-1 flex-1 pr-4">
                    <h3 className="text-sm font-medium text-white flex items-center gap-2">
                      {service.name}
                      {service.popular && (
                        <span className="text-[8px] bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/25 px-1.5 uppercase font-mono tracking-wider font-bold">VIP</span>
                      )}
                    </h3>
                    <p className="text-xs text-white/50 line-clamp-2">{service.description}</p>
                    <div className="text-[10px] text-white/40 font-mono">
                      {lang === 'kg' ? 'Убактысы:' : 'Длительность:'} {service.duration} {t('hero.minutes')}
                    </div>
                  </div>
                  <div className="text-right shrink-0 space-y-2">
                    <span className="block text-sm font-bold text-[#D4AF37] font-mono">{service.price} {t('services.currency')}</span>
                    <div className={`w-5 h-5 border rounded-full flex items-center justify-center ${
                      isSelected ? 'border-[#D4AF37] bg-[#D4AF37] text-black' : 'border-white/20'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sum total dynamic banner */}
          {selectedServices.length > 0 && (
            <div className="bg-[#1F1F1F] p-4 border border-white/5 flex justify-between items-center text-xs">
              <div>
                <span className="text-white/40 block uppercase text-[10px] font-mono">
                  {lang === 'kg' ? 'Жалпы Тандалды:' : 'Всего выбрано услуг:'}
                </span>
                <span className="text-white font-bold">{selectedServices.length} {lang === 'kg' ? 'кызмат' : 'услуг'}</span>
                <span className="text-white/40 ml-2">({totalDuration} {t('hero.minutes')})</span>
              </div>
              <div className="text-right font-sans">
                <span className="text-[#D4AF37] block text-[10px] uppercase font-bold">{lang === 'kg' ? 'Алдын-ала сумма:' : 'Предварительная стоимость:'}</span>
                <span className="text-lg text-[#D4AF37] font-mono font-bold">{subTotal} {t('services.currency')}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-white/5">
            <button
              id="wizard-step1-next"
              disabled={selectedServices.length === 0}
              onClick={() => setStep(2)}
              className="bg-[#D4AF37] disabled:opacity-40 text-black px-8 py-3.5 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer"
            >
              {lang === 'kg' ? 'Кийинки кадам' : 'Далее'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: CHOOSE BARBER */}
      {step === 2 && (
        <div className="space-y-6 font-sans">
          <p className="text-xs text-white/60">
            {lang === 'kg' ? 'Ар бир мастер премиум деңгээлдеги чебер болуп саналат. Тандап алыңыз:' : 'Выберите вашего индивидуального барбера для обслуживания:'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Free style stylist option (Any available stylist) */}
            <div
              onClick={() => setSelectedStylist(null)}
              className={`border p-5 cursor-pointer transition-all flex items-center gap-4 ${
                selectedStylist === null
                  ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                  : 'border-white/5 bg-black/20 hover:border-white/20'
              }`}
            >
              <div className="w-12 h-12 rounded-full border border-dashed border-white/30 flex items-center justify-center text-[#D4AF37]">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{t('booking.any_stylist')}</h4>
                <p className="text-xs text-white/40">{lang === 'kg' ? 'Убакытты үнөмдөө үчүн' : 'Быстрая запись на удобный сеанс'}</p>
              </div>
            </div>

            {stylists.map((style) => (
              <div
                key={style.id}
                id={`wizard-stylist-${style.id}`}
                onClick={() => setSelectedStylist(style)}
                className={`border p-4 cursor-pointer transition-all flex items-center gap-4 relative ${
                  selectedStylist?.id === style.id
                    ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                    : 'border-white/5 bg-black/20 hover:border-white/20'
                }`}
              >
                <div className="w-12 h-12 flex items-center justify-center text-white font-serif font-black text-xl shrink-0" style={{ backgroundColor: style.avatarUrl }}>
                  {style.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0 pr-4">
                  <span className="block text-[8px] uppercase tracking-wider text-[#D4AF37] font-bold">{style.role}</span>
                  <h4 className="text-xs font-bold text-white truncate">{style.name}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                    <span className="text-[10px] text-white/70 font-mono">{style.rating.toFixed(2)}</span>
                  </div>
                </div>

                {selectedStylist?.id === style.id && (
                  <div className="absolute top-2 right-2 bg-[#D4AF37] text-black w-4 h-4 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Service back-reference panel */}
          <div className="bg-[#1D1D1D] p-3 text-xs text-white/50 flex justify-between items-center font-sans">
            <span>{lang === 'kg' ? `Тандалган кызмат саны:` : `Услуги:`} <strong className="text-white">{selectedServices.length}</strong></span>
            <span>{lang === 'kg' ? `Баасы:` : `Стоимость:`} <strong className="text-[#D4AF37] font-mono">{subTotal} {t('services.currency')}</strong></span>
          </div>

          <div className="flex justify-between pt-4 border-t border-white/5">
            <button
              onClick={() => setStep(1)}
              className="bg-transparent text-white/70 border border-white/10 px-5 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer hover:border-white/30"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('booking.back')}
            </button>
            <button
              id="wizard-step2-next"
              onClick={() => setStep(3)}
              className="bg-[#D4AF37] text-black px-8 py-3.5 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              {lang === 'kg' ? 'Кийинки кадам' : 'Далее'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: DATE & TIME SELECTOR */}
      {step === 3 && (
        <div className="space-y-6 font-sans">
          <div className="space-y-3">
            <p className="text-xs text-white/60">{lang === 'kg' ? 'Суроо-талап келүүчү күндү тандаңыз:' : 'Выберите дату визита:'}</p>
            {/* Horizontal Calendars Day Rail */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {nextDays.map((day) => {
                const isSelected = selectedDate === day.fullIso;
                return (
                  <div
                    key={day.fullIso}
                    id={`day-${day.fullIso}`}
                    onClick={() => setSelectedDate(day.fullIso)}
                    className={`border p-2 text-center cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                        : 'border-white/5 bg-black/20 hover:border-white/10 text-white/60'
                    }`}
                  >
                    <span className="block text-[10px] uppercase font-light">{day.dayName}</span>
                    <span className="block text-lg font-mono font-bold my-1">{day.dateNum}</span>
                    <span className="block text-[8px] truncate text-white/40">{day.monthName.substring(0, 4)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-xs text-white/60">{lang === 'kg' ? 'Саатты белгилеңиз:' : 'Выберите удобное время сеанса:'}</p>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {timeSlots.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <div
                    key={time}
                    id={`time-${time.replace(':', '-')}`}
                    onClick={() => setSelectedTime(time)}
                    className={`border py-2 text-center text-xs font-mono cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-black font-bold font-mono'
                        : 'border-white/5 bg-black/20 hover:border-white/10 text-white/70 font-mono'
                    }`}
                  >
                    {time}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Choice Summary info */}
          <div className="bg-[#1D1D1D] p-3 text-xs text-white/50 space-y-1 font-sans">
            <div className="flex justify-between">
              <span>{lang === 'kg' ? 'Күнү:' : 'Дата:'} <strong className="text-white font-mono">{selectedDate}</strong></span>
              <span>{lang === 'kg' ? 'Тандалган саат:' : 'Выбранное время:'} <strong className="text-white font-mono">{selectedTime || (lang === 'kg' ? 'Белгилене элек' : 'Не выбрано')}</strong></span>
            </div>
            <div className="flex justify-between">
              <span>{lang === 'kg' ? 'Брондолгон чебер:' : 'Выбранный мастер:'} <strong className="text-white">{selectedStylist ? selectedStylist.name : (lang === 'kg' ? 'Каалаган бош чебер' : 'Любой свободный мастер')}</strong></span>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-white/5 font-sans">
            <button
              onClick={() => setStep(2)}
              className="bg-transparent text-white/70 border border-white/10 px-5 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer hover:border-white/30"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('booking.back')}
            </button>
            <button
              id="wizard-step3-next"
              disabled={!selectedTime}
              onClick={() => setStep(4)}
              className="bg-[#D4AF37] disabled:opacity-40 text-black px-8 py-3.5 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer font-sans"
            >
              {lang === 'kg' ? 'Кийинки кадам' : 'Далее'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: CONTACT INFO & CONFIRMATION */}
      {step === 4 && (
        <form onSubmit={handleCompleteBooking} className="space-y-6 font-sans">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-wider text-white/50 block">
                {lang === 'kg' ? 'Сиздин ысымыңыз *' : 'Ваше имя *'}
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  id="client-name"
                  type="text"
                  required
                  placeholder={t('booking.name_placeholder')}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-[#1D1D1D] border border-white/10 text-white py-2.5 pl-10 pr-4 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-wider text-white/50 block">
                {lang === 'kg' ? 'Телефон номуруңуз *' : 'Номер телефона *'}
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  id="client-phone"
                  type="tel"
                  required
                  placeholder={t('booking.phone_placeholder')}
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full bg-[#1D1D1D] border border-white/10 text-white py-2.5 pl-10 pr-4 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-mono"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-wider text-white/50 block">
              {lang === 'kg' ? 'Кошумча каалоо же комментарий (милдеттүү эмес)' : 'Пожелания или комментарии к заказу (необязательно)'}
            </label>
            <textarea
              id="client-note"
              placeholder={t('booking.note_placeholder')}
              rows={2}
              value={clientNote}
              onChange={(e) => setClientNote(e.target.value)}
              className="w-full bg-[#1D1D1D] border border-white/10 text-white p-3 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans"
            />
          </div>

          {/* Interactive Promo-code widget from Editorial structure */}
          <div className="bg-[#1C1C1C] border border-white/5 p-4 space-y-3 font-sans">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37]/90 block flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              {lang === 'kg' ? 'Промокод жазыңыз (15% арзандатуу):' : 'У вас есть промокод? (Скидка 15%):'}
            </span>
            <div className="flex gap-2">
              <input
                id="promo-input"
                type="text"
                placeholder={t('booking.promo_placeholder')}
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="bg-[#121212] border border-white/10 text-white px-3 py-2 text-xs tracking-widest uppercase font-mono w-full focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="button"
                id="btn-apply-promo"
                onClick={handleApplyPromo}
                className="bg-[#D4AF37] text-black px-4 text-xs uppercase font-bold tracking-widest hover:bg-white active:scale-95 transition-all whitespace-nowrap cursor-pointer"
              >
                {t('booking.promo_apply')}
              </button>
            </div>
            {appliedPromo && (
              <p className="text-[#D4AF37] text-[10px] font-bold">
                ✓ {t('booking.promo_success')}
              </p>
            )}
          </div>

          {/* Final Receipt Preview Board */}
          <div className="bg-black/40 border border-white/5 p-4 rounded-sm space-y-2 text-xs font-sans">
            <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold block">
              {lang === 'kg' ? 'Буйрутмаңыздын кыскача баяны:' : 'Детали вашего бронирования:'}
            </span>
            <div className="flex justify-between">
              <span className="text-white/50">{lang === 'kg' ? 'Тандалган чебер:' : 'Мастер:'}</span>
              <span className="text-white">{selectedStylist ? selectedStylist.name : (lang === 'kg' ? 'Каалаган бош чебер' : 'Любой свободный мастер')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">{lang === 'kg' ? 'Күнү жана убактысы:' : 'Дата и Время:'}</span>
              <span className="text-white font-mono">{selectedDate} / {selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">{lang === 'kg' ? 'Баштапкы сумма:' : 'Начальная стоимость:'}</span>
              <span className="text-white font-mono">{subTotal} {t('services.currency')}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#D4AF37]">
                <span>{lang === 'kg' ? `Арзандатуу (${appliedPromo}):` : `Скидка (${appliedPromo}):`}</span>
                <span className="font-mono">-{discountAmount} {t('services.currency')}</span>
              </div>
            )}
            <div className="h-[1px] bg-white/5 my-2"></div>
            <div className="flex justify-between text-base font-bold text-[#D4AF37] font-sans">
              <span>{lang === 'kg' ? 'ЖАЛПЫ БААСЫ:' : 'ИТОГО К ОПЛАТЕ:'}</span>
              <span className="font-mono">{finalPrice} {t('services.currency')}</span>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="bg-transparent text-white/70 border border-white/10 px-5 py-3 text-xs font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer hover:border-white/30 font-sans"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('booking.back')}
            </button>
            <button
              id="wizard-complete-booking"
              type="submit"
              className="bg-[#D4AF37] text-black px-10 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
            >
              {lang === 'kg' ? 'Ырастоо жана жазылуу' : 'Подтвердить запись'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
