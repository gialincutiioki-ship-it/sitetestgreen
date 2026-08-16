import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, X, ArrowRight, ShieldCheck, Gift } from 'lucide-react';
import { BrandCoatOfArms } from './BrandCoatOfArms';

interface OpeningRibbonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: () => void;
}

export const OpeningRibbonModal: React.FC<OpeningRibbonModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation
}) => {
  // Countdown to November 1st, 2026
  const [timeLeft, setTimeLeft] = useState({
    days: 76,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const targetDate = new Date('2026-11-01T00:00:00+03:00').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-[#07170e] border-2 border-[#d4af37]/60 rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(212,175,55,0.25)] overflow-hidden z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/50 border border-[#c5a059]/40 text-[#e2d1a6] hover:text-white hover:bg-black/80 hover:border-[#d4af37] transition-all cursor-pointer shadow-lg"
              title="Закрыть и перейти к сайту"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Corner Decorative Golden Accents */}
            <div className="absolute top-2 left-2 text-[#d4af37]/60 text-xs font-serif select-none pointer-events-none">⚜</div>
            <div className="absolute top-2 right-2 text-[#d4af37]/60 text-xs font-serif select-none pointer-events-none">⚜</div>
            <div className="absolute bottom-2 left-2 text-[#d4af37]/60 text-xs font-serif select-none pointer-events-none">⚜</div>
            <div className="absolute bottom-2 right-2 text-[#d4af37]/60 text-xs font-serif select-none pointer-events-none">⚜</div>

            {/* MAIN RED VELVET RIBBON HEADER */}
            <div className="relative pt-5 pb-4 px-4 overflow-hidden bg-gradient-to-b from-[#0a2014] to-[#07170e] text-center border-b border-[#c5a059]/20">
              
              {/* Heraldic Coat of Arms */}
              <div className="flex justify-center mb-1">
                <BrandCoatOfArms size="custom" showTitle={false} className="w-20 h-20 sm:w-24 sm:h-24" />
              </div>

              {/* Grand Red Ribbon Graphic */}
              <div className="relative max-w-lg mx-auto mb-2">
                {/* Red Ribbon Back Tails */}
                <div className="absolute -left-4 top-3 w-8 h-12 bg-gradient-to-r from-[#6b0f1a] to-[#991b1b] transform -rotate-12 rounded-sm shadow-md pointer-events-none" />
                <div className="absolute -right-4 top-3 w-8 h-12 bg-gradient-to-l from-[#6b0f1a] to-[#991b1b] transform rotate-12 rounded-sm shadow-md pointer-events-none" />

                {/* Central Red Ribbon Banner */}
                <div className="relative z-10 py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#991b1b] border-y-2 border-[#fdf0cd] shadow-[0_8px_30px_rgba(220,38,38,0.45),inset_0_2px_4px_rgba(255,255,255,0.4)] luxury-shimmer-effect">
                  
                  {/* Gold Thread Stitching Lines */}
                  <div className="absolute top-1 left-2 right-2 h-[1px] border-t border-dashed border-[#fef08a]/60 pointer-events-none" />
                  <div className="absolute bottom-1 left-2 right-2 h-[1px] border-b border-dashed border-[#fef08a]/60 pointer-events-none" />

                  {/* Ribbon Subtitle Badge */}
                  <div className="flex items-center justify-center gap-1.5 text-[#fef08a] text-[11px] sm:text-xs uppercase tracking-widest font-mono font-bold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#fef08a] animate-pulse" />
                    <span>СЕЗОН 2026 • ИМПЕРАТОРСКАЯ КОЛЛЕКЦИЯ</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#fef08a] animate-pulse" />
                  </div>

                  {/* MAIN GRAND HEADLINE */}
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#ffffff] tracking-wider uppercase font-serif drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                    ОТКРЫТИЕ В НОЯБРЕ
                  </h2>
                </div>
              </div>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-[#e2d1a6] max-w-md mx-auto mt-3 font-serif italic">
                Салон «Хвойный Двор» открывает бронирование живых датских пихт Нордмана высшей селекции
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 space-y-6">
              
              {/* Countdown Grid */}
              <div className="bg-[#0e2719]/90 border border-[#c5a059]/30 rounded-xl p-4 shadow-inner">
                <div className="flex items-center justify-center gap-2 text-xs text-[#c5a059] uppercase tracking-wider font-mono mb-3">
                  <Clock className="w-4 h-4 text-[#d4af37]" />
                  <span>До официального старта поставок осталось:</span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
                  <div className="bg-[#07170e] border border-[#c5a059]/25 rounded-lg py-2 px-1">
                    <div className="text-xl sm:text-3xl font-extrabold text-[#fdf0cd] font-mono">{timeLeft.days}</div>
                    <div className="text-[10px] sm:text-xs text-[#a3b1a8] uppercase">дней</div>
                  </div>
                  <div className="bg-[#07170e] border border-[#c5a059]/25 rounded-lg py-2 px-1">
                    <div className="text-xl sm:text-3xl font-extrabold text-[#fdf0cd] font-mono">{timeLeft.hours}</div>
                    <div className="text-[10px] sm:text-xs text-[#a3b1a8] uppercase">часов</div>
                  </div>
                  <div className="bg-[#07170e] border border-[#c5a059]/25 rounded-lg py-2 px-1">
                    <div className="text-xl sm:text-3xl font-extrabold text-[#fdf0cd] font-mono">{timeLeft.minutes}</div>
                    <div className="text-[10px] sm:text-xs text-[#a3b1a8] uppercase">минут</div>
                  </div>
                  <div className="bg-[#07170e] border border-[#c5a059]/25 rounded-lg py-2 px-1">
                    <div className="text-xl sm:text-3xl font-extrabold text-[#d4af37] font-mono animate-pulse">{timeLeft.seconds}</div>
                    <div className="text-[10px] sm:text-xs text-[#a3b1a8] uppercase">секунд</div>
                  </div>
                </div>
              </div>

              {/* Special Pre-order Privileges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0e2719]/50 border border-[#c5a059]/20">
                  <div className="p-2 rounded-md bg-rose-950/80 border border-rose-500/40 text-rose-300 shrink-0">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#fdf0cd]">Скидка -20% на предзаказ</div>
                    <div className="text-[11px] text-[#a3b1a8] leading-relaxed">Фиксация спеццены и приоритетный выбор дерева в питомнике.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0e2719]/50 border border-[#c5a059]/20">
                  <div className="p-2 rounded-md bg-[#132d20] border border-[#c5a059]/40 text-[#d4af37] shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#fdf0cd]">VIP Доставка & Установка</div>
                    <div className="text-[11px] text-[#a3b1a8] leading-relaxed">Бронирование удобного слота в ноябре/декабре под ключ.</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#fdf0cd] to-[#c5a059] text-[#06140b] font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 shadow-[0_6px_25px_rgba(212,175,55,0.35)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Войти в Салон & Каталог</span>
                  <ArrowRight className="w-4 h-4 text-[#06140b]" />
                </button>

                {onOpenConsultation && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenConsultation();
                    }}
                    className="py-3.5 px-5 rounded-xl bg-[#0f2d1e] border border-[#c5a059]/40 text-[#e2d1a6] hover:bg-[#163a28] hover:border-[#d4af37] hover:text-[#fff] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#c5a059]" />
                    <span>Забронировать пихту</span>
                  </button>
                )}
              </div>

              {/* Footer Note */}
              <div className="text-center text-[11px] text-[#86978c] font-mono">
                ✦ Москва • МО ✦
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
