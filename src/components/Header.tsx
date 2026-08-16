import React from 'react';
import { ShoppingBag, PhoneCall, Sparkles, KeyRound } from 'lucide-react';
import { BrandCoatOfArms } from './BrandCoatOfArms';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenDesignerConsultation: () => void;
  onOpenAdmin: () => void;
  primaryPhone?: string;
  onOpenContactHub?: () => void;
  onOpenOpeningModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenDesignerConsultation,
  onOpenAdmin,
  primaryPhone = '+7 (915) 176-17-16',
  onOpenContactHub,
  onOpenOpeningModal
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 text-[#f7f5f0] select-none font-sans filter drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
      
      {/* ==========================================================================
          PARABOLIC BACKDROP & LUXURY GOLDEN CURVED BORDER
          - 20% lower on the left & right sides (y=96)
          - Center raised gracefully (y=74)
          - Smooth golden gradient curve border with glow
         ========================================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-[98px] sm:h-[108px] md:h-[114px]">
        {/* SVG Parabolic Fill & Border */}
        <svg 
          className="w-full h-full"
          viewBox="0 0 1000 100" 
          preserveAspectRatio="none"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Parabolic Golden Gradient */}
            <linearGradient id="goldParabolaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c5a059" stopOpacity="0.4" />
              <stop offset="20%" stopColor="#d4af37" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#fff8e3" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#d4af37" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c5a059" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="headerEmeraldFill" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#041209" stopOpacity="0.92" />
              <stop offset="60%" stopColor="#06190e" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#031008" stopOpacity="0.94" />
            </linearGradient>

            <filter id="parabolaGlow" x="-5%" y="-30%" width="110%" height="160%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Curved Parabolic Background Canvas */}
          <path
            d="M 0,0 L 1000,0 L 1000,96 Q 500,74 0,96 Z"
            fill="url(#headerEmeraldFill)"
          />

          {/* Smooth Golden Parabolic Edge Line */}
          <path
            d="M 0,96 Q 500,74 1000,96"
            fill="none"
            stroke="url(#goldParabolaGrad)"
            strokeWidth="1.6"
            filter="url(#parabolaGlow)"
          />

          {/* Subtle Outer Ambient Glow Line */}
          <path
            d="M 0,96 Q 500,74 1000,96"
            fill="none"
            stroke="#d4af37"
            strokeWidth="0.8"
            strokeOpacity="0.5"
          />
        </svg>
      </div>

      {/* Top Gold Foil Accent Filament */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#fdf0cd] via-[#d4af37] via-[#c5a059] to-transparent relative z-10" />

      {/* Main Content Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-5 sm:pb-6 flex items-center justify-between relative z-10">
        
        {/* LEFT NAV LINKS */}
        <nav className="hidden md:flex items-center gap-2.5 lg:gap-3.5 text-[13px] font-medium tracking-tight text-[#e2d1a6] mt-0.5">
          {onOpenOpeningModal && (
            <button
              onClick={onOpenOpeningModal}
              className="py-1 px-3 rounded-full bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 border border-rose-500/50 text-[#fff] text-[12px] font-bold flex items-center gap-1.5 shadow-[0_2px_10px_rgba(225,29,72,0.3)] hover:brightness-110 transition-all cursor-pointer"
              title="Информация об открытии сезона и скидках на предзаказ"
            >
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
              <span>Открытие в ноябре</span>
            </button>
          )}
          <a href="#catalog" className="hover:text-[#fff8e3] transition-colors py-1.5 px-3 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1.5">
            <span className="text-[#d4af37]">❦</span> Каталог Елей
          </a>
          <a href="#visualizer" className="hover:text-[#fff8e3] transition-colors py-1.5 px-3 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1.5">
            <span className="text-[#d4af37]">⚜</span> Примерка
          </a>
          <a href="#delivery" className="hover:text-[#fff8e3] transition-colors py-1.5 px-3 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1.5">
            <span className="text-[#d4af37]">❦</span> VIP Сервис
          </a>
        </nav>

        {/* CENTERED HERALDIC COAT OF ARMS LOGO (Direct Image Emblem with transparent background) */}
        <div className="flex-1 md:flex-initial flex justify-center items-center -mt-0.5">
          <a 
            href="#" 
            className="group flex flex-col items-center text-center transition-all duration-500 hover:scale-[1.02]"
            title="Хвойный Двор — Императорский Салон Елей"
          >
            <div className="flex flex-col items-center relative">
              {/* Royal Coat of Arms Emblem (Clean standalone heraldic illustration without background box) */}
              <div className="relative flex items-center justify-center -mb-2">
                <BrandCoatOfArms size="custom" showTitle={false} className="w-24 h-24 sm:w-28 sm:h-28 -my-2" />
              </div>

              {/* Logo Typography */}
              <div className="relative z-10 text-center flex flex-col items-center">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="text-[#d4af37] text-xs sm:text-sm opacity-80 select-none">❦</span>
                  <h1 className="font-calligraphy text-xl sm:text-2xl md:text-3xl text-[#fdf0cd] tracking-wide gold-shimmer-text leading-tight filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    Хвойный Двор
                  </h1>
                  <span className="text-[#d4af37] text-xs sm:text-sm opacity-80 select-none">❦</span>
                </div>
                <div className="text-[9px] sm:text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-[#c5a059] flex items-center gap-1.5 -mt-0.5 opacity-90">
                  <span className="h-[1px] w-2.5 bg-[#c5a059]/50 inline-block" />
                  <span>Императорский Салон</span>
                  <span className="h-[1px] w-2.5 bg-[#c5a059]/50 inline-block" />
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* RIGHT ACTION BUTTONS */}
        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto md:ml-0 mt-0.5">
          
          {/* Florist Call Button */}
          <button
            onClick={onOpenDesignerConsultation}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0e2418] border border-[#c5a059]/40 text-[#fdf0cd] text-[12px] font-medium hover:border-[#fdf0cd] hover:bg-[#153323] transition-all cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059] animate-pulse" />
            <span className="font-sans">Вызов Флориста</span>
          </button>

          {/* Direct Phone Trigger */}
          <button
            onClick={onOpenContactHub}
            className="hidden lg:flex items-center gap-1.5 text-[12px] font-medium text-[#e2d1a6] bg-[#0c1c14] px-3.5 py-1.5 rounded-full border border-[#c5a059]/30 hover:border-[#fdf0cd] hover:bg-[#132d20] transition-all cursor-pointer shadow-sm"
            title="Связаться с дворецким салона"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="font-sans">{primaryPhone}</span>
          </button>

          {/* Admin Panel Trigger */}
          <button
            onClick={onOpenAdmin}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:bg-[#132d20] hover:border-[#fdf0cd] transition-all cursor-pointer flex items-center gap-1.5 text-[12px] font-medium"
            title="Панель администратора"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="hidden xl:inline font-sans">Админ</span>
          </button>

          {/* STICKY/FIXED HEADER CART BUTTON */}
          <button
            onClick={onOpenCart}
            className="relative px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] hover:brightness-110 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-2 shadow-md luxury-shimmer-effect group font-sans"
            title="Корзина покупок"
          >
            <div className="relative flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-[#08140e]" />
              <span className="text-[12px] font-bold uppercase tracking-wide text-[#08140e]">
                Корзина
              </span>
              {cartCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#08140e] text-[#d4af37] text-[10px] font-extrabold flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </div>
          </button>

        </div>

      </div>
    </header>
  );
};
