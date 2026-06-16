/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, User, RefreshCw, Scissors, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export default function ChatBot() {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize and translate welcome bubble when language loads or changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length <= 1) {
        return [
          {
            id: 'welcome',
            sender: 'bot',
            text: t('chat.welcome'),
            timestamp: prev[0]?.timestamp || new Date()
          }
        ];
      }
      return prev;
    });
  }, [lang]);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Keep only last 10 messages for context simplicity
      const recentHistory = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-10)
        .map((m) => ({
          sender: m.sender,
          text: m.text
        }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          history: recentHistory,
          message: text,
          lang: lang // Pass preferred user locale
        })
      });

      if (!response.ok) {
        throw new Error('Тармак катасы кетти.');
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: data.text,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMsg: ChatMessage = {
        id: `b-err-${Date.now()}`,
        sender: 'bot',
        text: t('chat.error_msg'),
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleQuickQuestion = (questionKey: string) => {
    let questionText = '';
    if (questionKey === 'prices') {
      questionText = lang === 'kg' ? 'Кызматтар жана баалар жөнүндө айтып бериңиз' : 'Расскажите об услугах и ценах';
    } else if (questionKey === 'address') {
      questionText = lang === 'kg' ? 'Дарегиңиз жана картаны көрсөтүңүз' : 'Где вы находитесь и как добраться?';
    } else if (questionKey === 'hours') {
      questionText = lang === 'kg' ? 'Иштөө убактыңыз кандай?' : 'Каков ваш график работы?';
    } else if (questionKey === 'stylists') {
      questionText = lang === 'kg' ? 'Мастерлер жана алардын тажрыйбасы' : 'Расскажите о ваших мастерах и их опыте';
    }

    if (questionText) {
      handleSendMessage(questionText);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'bot',
        text: t('chat.welcome_reset'),
        timestamp: new Date()
      }
    ]);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-6 right-6 z-[9999] pointer-events-auto">
        <button
          id="chat-trigger-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#D4AF37] hover:bg-white text-black flex items-center justify-center shadow-2xl transition-all duration-300 border border-black/40 hover:scale-110 active:scale-95 group relative cursor-pointer"
          title={t('chat.title')}
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6 transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[8px] text-white font-extrabold items-center justify-center">
                  AI
                </span>
              </span>
            </>
          )}
        </button>
      </div>

      {/* Embedded Chat Dialog Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat-bot-dialog"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 sm:right-6 w-[360px] sm:w-[400px] h-[550px] bg-[#111111]/95 border border-[#D4AF37]/30 shadow-2xl z-[9998] flex flex-col pointer-events-auto overflow-hidden rounded-none backdrop-blur-md"
          >
            {/* Header section */}
            <div className="bg-[#161616]/95 p-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-serif font-medium text-white tracking-wide flex items-center gap-1.5">
                    {t('chat.title')}
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </h4>
                  <span className="text-[9px] text-white/50 tracking-wider font-light uppercase">{t('chat.subtitle')}</span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={resetChat}
                  className="p-1.5 text-white/40 hover:text-[#D4AF37] transition-colors rounded-none hover:bg-white/5 cursor-pointer"
                  title="Reset Chat"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-white/40 hover:text-white transition-colors rounded-none hover:bg-white/5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat message space */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs scrollbar-thin scrollbar-thumb-white/5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 max-w-[85%] ${
                    msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                  }`}
                >
                  {/* Avatar bubble */}
                  <div
                    className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[10px] ${
                      msg.sender === 'user'
                        ? 'bg-white/10 text-white border border-white/10'
                        : 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20'
                    }`}
                  >
                    {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  </div>

                  {/* Message message */}
                  <div className="space-y-1">
                    <div
                      className={`p-3 whitespace-pre-line leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#D4AF37] text-black font-medium font-sans'
                          : 'bg-[#181818] text-white/90 border border-white/5 font-sans'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-white/30 block px-1 text-right">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 max-w-[85%]">
                  <div className="w-7 h-7 shrink-0 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-[#181818] text-white/50 p-3 italic border border-white/5 flex items-center gap-2 font-sans">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce delay-100"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce delay-200"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce delay-300"></span>
                    </span>
                    <span>{t('chat.preparing')}</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick response suggestions */}
            <div className="px-4 py-2 bg-[#141414] border-t border-white/5">
              <span className="text-[8px] uppercase tracking-widest text-white/30 block mb-1.5">{t('chat.quick_questions')}</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleQuickQuestion('prices')}
                  className="bg-white/5 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] transition-all border border-white/5 hover:border-[#D4AF37]/30 text-[9px] text-white/70 px-2 py-1 flex items-center gap-1 cursor-pointer"
                >
                  <Scissors className="w-2.5 h-2.5" />
                  {t('chat.prices')}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickQuestion('address')}
                  className="bg-white/5 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] transition-all border border-white/5 hover:border-[#D4AF37]/30 text-[9px] text-white/70 px-2 py-1 flex items-center gap-1 cursor-pointer"
                >
                  <MapPin className="w-2.5 h-2.5" />
                  {t('chat.address')}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickQuestion('hours')}
                  className="bg-white/5 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] transition-all border border-white/5 hover:border-[#D4AF37]/30 text-[9px] text-white/70 px-2 py-1 flex items-center gap-1 cursor-pointer"
                >
                  <Clock className="w-2.5 h-2.5 text-amber-500" />
                  {t('chat.hours')}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickQuestion('stylists')}
                  className="bg-white/5 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] transition-all border border-white/5 hover:border-[#D4AF37]/30 text-[9px] text-white/70 px-2 py-1 flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  {t('chat.stylists')}
                </button>
              </div>
            </div>

            {/* Input Form area */}
            <form onSubmit={handleFormSubmit} className="p-3 bg-[#111111] border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('chat.placeholder')}
                className="flex-1 bg-[#161616] border border-white/10 px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]/50 font-sans"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-white text-black p-2.5 transition-all flex items-center justify-center shrink-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                disabled={!inputValue.trim() || isLoading}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
