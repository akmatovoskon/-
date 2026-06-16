/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { ClipboardList, Calendar, Clock, Scissors, CreditCard, Trash2, CheckCircle, Star, UserCheck } from 'lucide-react';
import { Appointment } from '../types';
import { useLanguage } from '../LanguageContext';

interface MyAppointmentsProps {
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  onSubmitReview: (stylistId: string, stylistName: string, clientName: string, rating: number, text: string, serviceName: string) => void;
}

export default function MyAppointments({
  appointments,
  onCancelAppointment,
  onSubmitReview
}: MyAppointmentsProps) {
  const { lang, t } = useLanguage();
  const [reviewFormFor, setReviewFormFor] = useState<string | null>(null); // appointment id
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState('');
  const [successReviewId, setSuccessReviewId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent, appt: Appointment) => {
    e.preventDefault();
    if (!commentText.trim()) {
      alert(lang === 'kg' ? 'Сураныч, пикириңиздин текстин жазыңыз.' : 'Пожалуйста, заполните текст отзыва.');
      return;
    }

    // Call callback to add real-time review to main state
    onSubmitReview(
      appt.stylist.id,
      appt.stylist.name,
      appt.clientName,
      rating,
      commentText,
      appt.services[0]?.name || (lang === 'kg' ? 'Чач тарач кызматы' : 'Услуга барбершопа')
    );

    // Set success state
    setSuccessReviewId(appt.id);
    setCommentText('');
    setRating(5);
    setReviewFormFor(null);

    // clear after some time
    setTimeout(() => {
      setSuccessReviewId(null);
    }, 4000);
  };

  return (
    <div className="w-full bg-transparent text-[#E5E5E5] px-6 sm:px-12 py-12 max-w-4xl mx-auto space-y-10 min-h-screen relative z-10">
      {/* Editorial Title Header */}
      <div className="border-b border-white/5 pb-8 space-y-2 bg-black/10 backdrop-blur-[0.5px]">
        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] block">
          {lang === 'kg' ? 'Таржымалыңыз жана Текшерүү' : 'ЛИЧНЫЙ КАБИНЕТ КЛИЕНТА'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">
          {lang === 'kg' ? 'Менин' : 'Мои'} <span className="italic text-[#D4AF37]">{lang === 'kg' ? 'Жазылууларым' : 'Бронирования'}</span>
        </h2>
        <p className="text-sm text-white/50 max-w-xl font-light leading-relaxed">
          {lang === 'kg' 
            ? 'Бул жерден сиз мурунку жана алдыдагы каттоолоруңуздун статустарын көрө аласыз. Кызмат аяктагандан кийин чебериңизге баа берип, пикир калтырыңыз!' 
            : 'Здесь отображаются ваши активные сеансы и архив визитов. Оставляйте оценки вашему барберу после прохождения процедур для улучшения качества нашего сервиса.'}
        </p>
      </div>

      {appointments.length > 0 ? (
        <div className="space-y-6">
          {appointments.map((appt) => {
            const hasSubmittedReview = successReviewId === appt.id;
            return (
              <div
                key={appt.id}
                id={`appointment-card-${appt.id}`}
                className="bg-[#161616]/95 border border-white/5 p-6 space-y-6 relative hover:border-white/10 transition-all rounded-none backdrop-blur-sm"
              >
                {/* Status Badges */}
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/5 pb-4 font-sans">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-white/40 block">
                      {lang === 'kg' ? 'ЖАЗЫЛУУ ИДЕНТИФИКАТОРУ' : 'КОД ЗАПИСИ (ID)'}
                    </span>
                    <strong className="text-sm font-mono text-[#D4AF37] tracking-wider">{appt.id}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    {appt.status === 'pending' && (
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/25 text-[10px] uppercase font-mono tracking-widest px-3 py-1 font-bold">
                        {lang === 'kg' ? 'Күтүүдө' : 'В ожидании'}
                      </span>
                    )}
                    {appt.status === 'confirmed' && (
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[10px] uppercase font-mono tracking-widest px-3 py-1 font-bold">
                        {lang === 'kg' ? 'Ырасталды' : 'Подтверждено'}
                      </span>
                    )}
                    {appt.status === 'completed' && (
                      <span className="bg-blue-500/10 text-blue-400 border border-blue-500/25 text-[10px] uppercase font-mono tracking-widest px-3 py-1 font-bold">
                        {lang === 'kg' ? 'Аяктады' : 'Выполнено'}
                      </span>
                    )}
                    {appt.status === 'cancelled' && (
                      <span className="bg-red-500/10 text-red-400 border border-red-500/25 text-[10px] uppercase font-mono tracking-widest px-3 py-1 font-bold">
                        {lang === 'kg' ? 'Жокко чыгарылды' : 'Отменено'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Reservation core details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-sans">
                  <div className="space-y-3 sm:col-span-2">
                    <div className="flex items-start gap-2.5">
                      <Scissors className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[9px] uppercase text-white/30 block tracking-wider">
                          {lang === 'kg' ? 'Кызмат көрсөтүүлөр' : 'Выбранные услуги'}
                        </span>
                        <div className="space-y-1 mt-1">
                          {appt.services.map((s, idx) => (
                            <div key={idx} className="text-white font-medium text-sm">
                              {s.name} <span className="text-[#D4AF37] font-mono">({s.price} {t('services.currency')})</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <UserCheck className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" id={`artist-icon-${appt.id}`} />
                      <div>
                        <span className="text-[9px] uppercase text-white/30 block tracking-wider">
                          {lang === 'kg' ? 'Кызмат көрсөтүүчү чебер' : 'Выбранный барбер'}
                        </span>
                        <p className="text-white font-medium text-sm mt-0.5">
                          {appt.stylist.name} <span className="text-xs text-white/50 font-normal">({appt.stylist.role})</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 sm:border-l sm:border-white/5 sm:pl-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-white/40 shrink-0" />
                      <div>
                        <span className="text-[9px] uppercase text-white/40 block">{lang === 'kg' ? 'Датасы' : 'Дата сеанса'}</span>
                        <span className="text-white font-mono font-medium">{appt.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-white/40 shrink-0" />
                      <div>
                        <span className="text-[9px] uppercase text-white/40 block">{lang === 'kg' ? 'Убактысы' : 'Время'}</span>
                        <span className="text-white font-mono font-medium">{appt.time}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <div>
                        <span className="text-[9px] uppercase text-[#D4AF37]/60 block font-bold">
                          {lang === 'kg' ? 'Төлөнүүчү сумма' : 'К оплате'}
                        </span>
                        <span className="text-[#D4AF37] font-mono font-bold text-sm">{appt.totalPrice} {t('services.currency')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {appt.clientNote && (
                  <div className="bg-black/30 p-3 text-xs italic text-white/50 border-l-2 border-[#D4AF37] font-light font-sans">
                    {lang === 'kg' ? 'Кошумча каалоо:' : 'Комментарий к визиту:'} "{appt.clientNote}"
                  </div>
                )}

                {/* Actions Board (Cancel, Review writing) */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5 font-sans">
                  <div className="text-[10px] text-white/30 font-mono">
                    {lang === 'kg' ? 'Түзүлгөн убактысы:' : 'Оформлено:'} {new Date(appt.createdAt).toLocaleString()}
                  </div>

                  <div className="flex gap-2">
                    {/* Write Review for completed/pending appointments */}
                    {appt.status !== 'cancelled' && reviewFormFor !== appt.id && !hasSubmittedReview && (
                      <button
                        onClick={() => setReviewFormFor(appt.id)}
                        className="bg-transparent border border-[#D4AF37] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-black hover:border-transparent px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer transition-all"
                      >
                        {lang === 'kg' ? 'Пикир калтыруу' : 'Оставить отзыв'}
                      </button>
                    )}

                    {/* Cancellation Trigger */}
                    {appt.status === 'pending' && (
                      <button
                        onClick={() => onCancelAppointment(appt.id)}
                        className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1.5 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {lang === 'kg' ? 'Жокко чыгаруу' : 'Отменить брондирование'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Live review write board dropdown */}
                {reviewFormFor === appt.id && (
                  <form onSubmit={(e) => handleSubmit(e, appt)} className="bg-black/40 border border-[#D4AF37]/35 p-4 sm:p-5 space-y-4 animate-fade-in font-sans">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                        {lang === 'kg' ? `Чебер ${appt.stylist.name} үчүн пикириңиз` : `Отзыв о мастере ${appt.stylist.name}`}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setReviewFormFor(null)}
                        className="text-white/40 hover:text-white text-xs font-bold cursor-pointer"
                      >
                        {lang === 'kg' ? 'Жабуу' : 'Закрыть'}
                      </button>
                    </div>

                    {/* Star rating selector */}
                    <div className="space-y-1.5 font-sans">
                      <span className="block text-[10px] uppercase text-white/50">{lang === 'kg' ? 'Баа бериңиз (Жылдыздар)*' : 'Ваша оценка (Звезды)*'}</span>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1 focus:outline-none focus:scale-110 transition-all cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                star <= rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-xs font-mono text-[#D4AF37] font-bold ml-1">{rating}/5</span>
                      </div>
                    </div>

                    {/* Feedback comment input */}
                    <div className="space-y-1.5 font-sans">
                      <label className="text-[10px] uppercase text-white/50 block">{lang === 'kg' ? 'Текстик пикириңиз *' : 'Текст отзыва *'}</label>
                      <textarea
                        required
                        placeholder={lang === 'kg' ? 'Кыркуу сапаты абдан жакты, адис баарын жогорку деңгээлде жасады...' : 'Поделитесь деталями: качество стрижки, аккуратность, вежливость...'}
                        rows={3}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="w-full bg-[#121212] border border-white/10 text-white p-3 text-xs tracking-wider focus:outline-none focus:border-[#D4AF37] font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#D4AF37] hover:bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer font-sans"
                    >
                      {lang === 'kg' ? 'Пикирди жөнөтүү' : 'Отправить отзыв'}
                    </button>
                  </form>
                )}

                {/* Review success notice */}
                {hasSubmittedReview && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-400 text-xs flex items-center gap-2 font-sans-important rounded-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'kg' 
                        ? 'Сиздин пикириңиз ийгиликтүү кошулду! Чебердин орточо рейтинги ушул пикирге ылайык жаңыртылды. Чоң рахмат!' 
                        : 'Ваш отзыв успешно записан и опубликован! Спасибо за ваш вклад в улучшение качества.'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center border border-white/5 bg-[#161616]/95 space-y-4 px-4 backdrop-blur-sm font-sans">
          <ClipboardList className="w-16 h-16 text-white/20 mx-auto" id="no-appointments-icon-clipboard" />
          <h4 className="font-serif text-xl text-white">
            {lang === 'kg' ? 'Азырынча эч кандай жазылуу жок' : 'У вас пока нет оформленных записей'}
          </h4>
          <p className="text-xs text-white/50 max-w-sm mx-auto font-light leading-relaxed font-sans">
            {lang === 'kg' 
              ? 'Сиздин жазылууларыңыздын тизмеси бош. Жаңы стиль түзүү үчүн негизги беттен онлайн жазылууну тандап, кадамдарды аткарыңыз.' 
              : 'Список ваших бронирований пуст. Перейдите к списку услуг или нажмите кнопку «Записаться» в главном меню.'}
          </p>
        </div>
      )}
    </div>
  );
}
