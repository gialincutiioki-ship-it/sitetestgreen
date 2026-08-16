import React from 'react';
import { ShoppingBag, PhoneCall, Sparkles, KeyRound } from 'lucide-react';
import { BrandCoatOfArms } from './BrandCoatOfArms';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  primaryPhone?: string;
  onOpenContactHub?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenAdmin,
  primaryPhone = '+7 (915) 176-17-16',
  onOpenContactHub,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 text-[#f7f5f0] select-none font-sans filter drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
      
      {/* ==========================================================================
          PARABOLIC BACKDROP & LUXURY GOLDEN CURVED BORDER
          - Elevated button zone: all buttons sit well above the bottom border
          - Graceful parabolic arc across the bottom with glowing gold filament
         ========================================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden h-[78px] sm:h-[86px] md:h-[92px]">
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
              <stop offset="0%" stopColor="#c5a059" stopOpacity="0.5" />
              <stop offset="20%" stopColor="#d4af37" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#fff8e3" stopOpacity="1" />
              <stop offset="80%" stopColor="#d4af37" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#c5a059" stopOpacity="0.5" />
            </linearGradient>

            <linearGradient id="headerEmeraldFill" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#030e07" stopOpacity="0.96" />
              <stop offset="50%" stopColor="#05160c" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#020b05" stopOpacity="0.98" />
            </linearGradient>

            <filter id="parabolaGlow" x="-5%" y="-30%" width="110%" height="160%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Curved Parabolic Background Canvas */}
          <path
            d="M 0,0 L 1000,0 L 1000,98 Q 500,80 0,98 Z"
            fill="url(#headerEmeraldFill)"
          />

          {/* Smooth Golden Parabolic Edge Line */}
          <path
            d="M 0,98 Q 500,80 1000,98"
            fill="none"
            stroke="url(#goldParabolaGrad)"
            strokeWidth="1.8"
            filter="url(#parabolaGlow)"
          />

          {/* Subtle Outer Ambient Glow Line */}
          <path
            d="M 0,98 Q 500,80 1000,98"
            fill="none"
            stroke="#d4af37"
            strokeWidth="0.8"
            strokeOpacity="0.5"
          />
        </svg>
      </div>

      {/* Top Gold Foil Accent Filament */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#fdf0cd] via-[#d4af37] via-[#c5a059] to-transparent relative z-10" />

      {/* Main Content Row - 3-Column Grid for exact mathematical centering of the logo */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-1.5 sm:pt-2 pb-5 sm:pb-6 grid grid-cols-[1fr_auto_1fr] items-center relative z-10">
        
        {/* LEFT NAV & BALANCING LINKS */}
        <nav className="flex items-center justify-start gap-1 sm:gap-2 md:gap-3 text-[12px] lg:text-[13px] font-medium tracking-tight text-[#e2d1a6] -translate-y-1">
          <a href="#catalog" className="hover:text-[#fff8e3] transition-colors py-1 px-2 sm:px-2.5 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1 sm:gap-1.5 text-xs">
            <span className="text-[#d4af37]">❦</span> <span className="hidden xs:inline">Каталог</span>
          </a>
          <a href="#visualizer" className="hover:text-[#fff8e3] transition-colors py-1 px-2 sm:px-2.5 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1 sm:gap-1.5 text-xs">
            <span className="text-[#d4af37]">⚜</span> <span className="hidden sm:inline">Примерка</span>
          </a>
          <a href="#delivery" className="hover:text-[#fff8e3] transition-colors py-1 px-2 sm:px-2.5 rounded-full hover:bg-[#0e2418]/80 border border-transparent hover:border-[#c5a059]/30 flex items-center gap-1 sm:gap-1.5 text-xs">
            <span className="text-[#d4af37]">❦</span> <span className="hidden md:inline">VIP</span> Сервис
          </a>
        </nav>

        {/* EXACT HORIZONTALLY CENTERED HERALDIC LOGO: 'ХВОЙНЫЙ' [ЩИТ] 'ДВОР' */}
        <div className="flex justify-center items-center px-2 -translate-y-1">
          <a 
            href="#" 
            className="group flex flex-col items-center transition-all duration-300 hover:scale-105"
            title="Хвойный Двор — Императорский Салон Елей"
          >
            {/* Top row: Хвойный + Щит + Двор */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3">
              <span className="font-calligraphy text-base sm:text-xl md:text-2xl text-[#fdf0cd] tracking-wide gold-shimmer-text leading-tight filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                Хвойный
              </span>

              {/* Central Heraldic Shield */}
              <div className="relative flex items-center justify-center flex-shrink-0">
                <BrandCoatOfArms size="custom" showTitle={false} className="w-8 h-10 sm:w-9 sm:h-11 md:w-10 md:h-12" />
              </div>

              <span className="font-calligraphy text-base sm:text-xl md:text-2xl text-[#fdf0cd] tracking-wide gold-shimmer-text leading-tight filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                Двор
              </span>
            </div>

            {/* Bottom row: Единая подпись «Императорский Салон Елей» */}
            <div className="text-[7px] sm:text-[8px] md:text-[9px] font-sans font-semibold tracking-[0.22em] uppercase text-[#c5a059] opacity-90 flex items-center gap-1.5 translate-y-[3px]">
              <span className="h-[1px] w-2 sm:w-3 bg-[#c5a059]/40 inline-block" />
              <span>Императорский Салон Елей</span>
              <span className="h-[1px] w-2 sm:w-3 bg-[#c5a059]/40 inline-block" />
            </div>
          </a>
        </div>

        {/* RIGHT ACTION BUTTONS - Elevated safely above the bottom header line */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 -translate-y-1">
          
          {/* Direct Phone Trigger */}
          <button
            onClick={onOpenContactHub}
            className="hidden lg:flex items-center gap-1.5 text-[11px] sm:text-[12px] font-medium text-[#e2d1a6] bg-[#0c1c14] px-3 py-1.5 rounded-full border border-[#c5a059]/30 hover:border-[#fdf0cd] hover:bg-[#132d20] transition-all cursor-pointer shadow-sm"
            title="Связаться с дворецким салона"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="font-sans">{primaryPhone}</span>
          </button>

          {/* Admin Panel Trigger */}
          <button
            onClick={onOpenAdmin}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:bg-[#132d20] hover:border-[#fdf0cd] transition-all cursor-pointer flex items-center gap-1.5 text-[11px] sm:text-[12px] font-medium"
            title="Панель администратора"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="hidden xl:inline font-sans">Админ</span>
          </button>

          {/* STICKY/FIXED HEADER CART BUTTON */}
          <button
            onClick={onOpenCart}
            className="relative px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] hover:brightness-110 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer flex items-center gap-1.5 sm:gap-2 shadow-md luxury-shimmer-effect group font-sans"
            title="Корзина покупок"
          >
            <div className="relative flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#08140e]" />
              <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-wide text-[#08140e]">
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
