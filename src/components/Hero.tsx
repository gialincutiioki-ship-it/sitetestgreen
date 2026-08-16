import React from 'react';
import { Sparkles, ArrowRight, Ruler, Award, Truck, ShieldCheck } from 'lucide-react';
import { RoyalAmbientBackground } from './RoyalAmbientBackground';

interface HeroProps {
  onOpenDesignerConsultation: () => void;
  onOpenOpeningModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDesignerConsultation, onOpenOpeningModal }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-[#05130a] text-[#f7f5f0] overflow-hidden pt-32 sm:pt-40 pb-20 border-b border-[#c5a059]/20">
      {/* Imperial Ambient Background (Golden dust particles & deep emerald glow - No Video) */}
      <RoyalAmbientBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Top Champagne Gold Crest Pill / Opening Announcement */}
        {onOpenOpeningModal ? (
          <button
            onClick={onOpenOpeningModal}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-red-950/70 via-[#7f1d1d]/60 to-red-950/70 border border-red-500/50 hover:border-[#fdf0cd] text-[#fef08a] text-xs font-medium tracking-wide uppercase shadow-2xl backdrop-blur-md luxury-shimmer-effect hover:brightness-125 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#fef08a] animate-pulse" />
            <span>Открытие в Ноябре • Идет предзаказ со скидкой -20% (Таймер)</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#c5a059]/20 via-[#e2d1a6]/15 to-[#c5a059]/20 border border-[#c5a059]/40 text-[#e2d1a6] text-xs font-medium tracking-wide uppercase shadow-2xl backdrop-blur-md luxury-shimmer-effect">
            <Sparkles className="w-4 h-4 text-[#c5a059] animate-pulse" />
            <span>Закрытый Онлайн-Салон Королевских Пихт 2026</span>
          </div>
        )}

        {/* Hero Title with Gold Shimmer */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-[#f7f5f0] tracking-tight leading-[1.08] max-w-5xl mx-auto">
          <span className="gold-shimmer-text">Эксклюзивные Датские Пихты</span> & <span className="bg-gradient-to-r from-[#f7f5f0] via-[#e2d1a6] to-[#c5a059] bg-clip-text text-transparent">VIP-Доставка Дворецким</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-[#c2cbbe] max-w-3xl mx-auto font-normal leading-relaxed">
          Отборные датские пихты класса Imperial Royal, европейские голубые ели и заснеженные альпийские деревья с лазерной примеркой, защитой паркета и монтажом под ключ.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <a
            href="#catalog"
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-base hover:brightness-110 hover:scale-[1.02] transition-all shadow-xl shadow-[#c5a059]/20 flex items-center justify-center gap-2 cursor-pointer luxury-shimmer-effect"
          >
            <span>Выбрать Королевскую Ель</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="#visualizer"
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-[#0d2218]/90 backdrop-blur-md border border-[#c5a059]/40 text-[#e2d1a6] font-semibold text-base hover:bg-[#132d20] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Ruler className="w-5 h-5 text-[#c5a059]" />
            <span>Примерка под Потолок</span>
          </a>

          <button
            onClick={onOpenDesignerConsultation}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl bg-[#132d20]/80 border border-[#c5a059]/30 text-[#f7f5f0] font-medium text-base hover:bg-[#1a3829] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#c5a059]" />
            <span>Вызов Стилиста</span>
          </button>
        </div>

        {/* Feature Badges Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-10 border-t border-[#c5a059]/20 text-xs text-[#c2cbbe]">
          <div className="flex items-center justify-center gap-3 bg-[#0d2218]/70 backdrop-blur-md p-4 rounded-2xl border border-[#c5a059]/20">
            <Award className="w-5 h-5 text-[#c5a059] flex-shrink-0" />
            <div className="text-left">
              <div className="font-semibold text-[#f7f5f0]">100% Класс Excellent</div>
              <div className="text-[11px] text-[#a3b1a8]">Отбор ручной формы в Дании</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 bg-[#0d2218]/70 backdrop-blur-md p-4 rounded-2xl border border-[#c5a059]/20">
            <ShieldCheck className="w-5 h-5 text-[#c5a059] flex-shrink-0" />
            <div className="text-left">
              <div className="font-semibold text-[#f7f5f0]">90 Дней Свежести</div>
              <div className="text-[11px] text-[#a3b1a8]">Гарантия стойкости хвои</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 bg-[#0d2218]/70 backdrop-blur-md p-4 rounded-2xl border border-[#c5a059]/20">
            <Truck className="w-5 h-5 text-[#c5a059] flex-shrink-0" />
            <div className="text-left">
              <div className="font-semibold text-[#f7f5f0]">Дворецкий в Перчатках</div>
              <div className="text-[11px] text-[#a3b1a8]">Защита мрамора и паркета</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
