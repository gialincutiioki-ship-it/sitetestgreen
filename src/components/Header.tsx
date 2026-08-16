import React from 'react';
import { ShoppingBag, PhoneCall, Sparkles, KeyRound } from 'lucide-react';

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
    <header className="sticky top-0 z-50 bg-[#05130a]/95 backdrop-blur-2xl border-b border-[#c5a059]/40 text-[#f7f5f0] shadow-[0_12px_40px_rgba(0,0,0,0.85)] transition-all overflow-hidden relative font-sans">
      
      {/* LUXURY BOTTOM-TO-TOP GOLD GRID MESH PATTERN */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 100%, rgba(212, 175, 55, 0.3) 0%, transparent 75%),
            linear-gradient(to right, rgba(197, 160, 89, 0.18) 1px, transparent 1px),
            linear-gradient(to top, rgba(197, 160, 89, 0.18) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 20px 20px, 20px 20px',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 70%, transparent 100%)'
        }}
      />

      {/* Top Gold Foil Accent Filament Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#fdf0cd] via-[#d4af37] via-[#c5a059] to-transparent relative z-10" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between relative z-10">
        
        {/* LEFT NAV LINKS (Apple Clean Style) */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-[13px] font-medium tracking-tight text-[#e2d1a6]">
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

        {/* CENTERED HERALDIC COAT OF ARMS LOGO WITH CALLIGRAPHY */}
        <div className="flex-1 md:flex-initial flex justify-center items-center py-0.5">
          <a 
            href="#" 
            className="group flex flex-col items-center text-center transition-all duration-500 hover:scale-[1.02]"
            title="Хвойный Двор — Императорский Салон Елей"
          >
            <div className="flex flex-col items-center relative">
              
              {/* Royal Coat of Arms Emblem */}
              <div className="relative flex items-center justify-center">
                <svg className="w-36 h-16 sm:w-48 sm:h-20 text-[#d4af37] gold-sparkle-pulse filter drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)]" viewBox="0 0 240 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="goldLuxuryMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff8e3" />
                      <stop offset="25%" stopColor="#fdf0cd" />
                      <stop offset="50%" stopColor="#e5be65" />
                      <stop offset="75%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#8c6d2d" />
                    </linearGradient>
                    <linearGradient id="shieldEmeraldDark" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#0a2416" />
                      <stop offset="100%" stopColor="#030c07" />
                    </linearGradient>
                  </defs>

                  {/* IMPERIAL CROWN WITH JEWELS */}
                  <g id="crown" fill="url(#goldLuxuryMetallic)">
                    <rect x="118.5" y="1" width="3" height="10" rx="0.5" />
                    <rect x="115" y="4" width="10" height="3" rx="0.5" />
                    <circle cx="120" cy="0.5" r="1.8" fill="#fff8e3" />
                    <path d="M96 22 C101 12 110 9 120 9 C130 9 139 12 144 22 Z" />
                    <path d="M92 23 L148 23 L143 27 L97 27 Z" fill="#8c6d2d" />
                    <path d="M93 23 L99 12 L107 20 L120 7 L133 20 L141 12 L147 23 Z" />
                    <circle cx="99" cy="11" r="1.8" fill="#fff" />
                    <circle cx="120" cy="6" r="2.2" fill="#fff" />
                    <circle cx="141" cy="11" r="1.8" fill="#fff" />
                    <rect x="92" y="24" width="56" height="5" rx="1.5" stroke="#fff8e3" strokeWidth="0.6" />
                  </g>

                  {/* LEFT WINGED HERALDIC GRIFFIN */}
                  <g id="left-griffin" fill="url(#goldLuxuryMetallic)">
                    <path d="M60 30 C53 22 42 24 38 31 C34 28 28 29 25 35 C22 40 26 45 30 47 C24 50 21 57 26 62 C31 67 38 64 42 59 L51 50 C55 45 57 36 60 30 Z" />
                    <path d="M26 33 C18 20 10 22 15 36 C18 42 24 45 28 43 C20 48 16 58 24 64 C28 67 36 65 38 58 Z" />
                    <path d="M48 40 C60 37 69 40 75 43 L77 39 C69 35 59 34 45 35 Z" />
                    <path d="M48 47 C60 46 70 49 77 52 L78 48 C69 45 58 43 45 44 Z" />
                    <path d="M35 52 C27 57 22 66 25 78 C28 87 35 92 44 94 L50 85 C44 83 38 78 35 69 C34 61 38 55 44 53 Z" />
                    <path d="M27 80 C18 84 14 92 18 99 C22 104 31 105 40 101 L37 95 C31 98 25 97 22 93 C21 89 25 85 31 83 Z" />
                    <path d="M23 82 C12 77 7 60 12 50 C15 45 20 45 17 52 C13 59 15 72 25 78 Z" />
                  </g>

                  {/* RIGHT WINGED HERALDIC GRIFFIN (Mirrored) */}
                  <g id="right-griffin" fill="url(#goldLuxuryMetallic)" transform="translate(240, 0) scale(-1, 1)">
                    <path d="M60 30 C53 22 42 24 38 31 C34 28 28 29 25 35 C22 40 26 45 30 47 C24 50 21 57 26 62 C31 67 38 64 42 59 L51 50 C55 45 57 36 60 30 Z" />
                    <path d="M26 33 C18 20 10 22 15 36 C18 42 24 45 28 43 C20 48 16 58 24 64 C28 67 36 65 38 58 Z" />
                    <path d="M48 40 C60 37 69 40 75 43 L77 39 C69 35 59 34 45 35 Z" />
                    <path d="M48 47 C60 46 70 49 77 52 L78 48 C69 45 58 43 45 44 Z" />
                    <path d="M35 52 C27 57 22 66 25 78 C28 87 35 92 44 94 L50 85 C44 83 38 78 35 69 C34 61 38 55 44 53 Z" />
                    <path d="M27 80 C18 84 14 92 18 99 C22 104 31 105 40 101 L37 95 C31 98 25 97 22 93 C21 89 25 85 31 83 Z" />
                    <path d="M23 82 C12 77 7 60 12 50 C15 45 20 45 17 52 C13 59 15 72 25 78 Z" />
                  </g>

                  {/* CENTRAL SHIELD */}
                  <g id="central-shield">
                    <path d="M78 28 L162 28 C162 28 165 74 120 98 C75 74 78 28 78 28 Z" fill="url(#goldLuxuryMetallic)" />
                    <path d="M82 31 L158 31 C158 31 161 71 120 94 C79 71 82 31 82 31 Z" fill="url(#shieldEmeraldDark)" />
                    <path d="M85 34 L155 34 C155 34 158 68 120 90 C82 68 85 34 85 34 Z" fill="none" stroke="url(#goldLuxuryMetallic)" strokeWidth="1.2" />

                    {/* SPRUCE / FIR TREE INSIDE SHIELD */}
                    <g id="spruce-tree" fill="url(#goldLuxuryMetallic)">
                      <path d="M120 38 L129 50 L123 50 L134 62 L126 62 L138 76 L129 76 L140 88 L100 88 L111 76 L102 76 L114 62 L106 62 L117 50 L111 50 Z" />
                      <rect x="117" y="88" width="6" height="5" rx="0.5" />
                    </g>
                    {/* STAR AND SUN ACCENTS */}
                    <path d="M96 44 L98 48 L102 48 L99 51 L100 55 L96 52 L92 55 L93 51 L90 48 L94 48 Z" fill="url(#goldLuxuryMetallic)" />
                    <circle cx="144" cy="48" r="3.5" fill="url(#goldLuxuryMetallic)" />
                  </g>

                  {/* ACANTHUS LEAF SCROLLWORK FLOURISHES AT BASE */}
                  <g id="base-flourishes" fill="url(#goldLuxuryMetallic)">
                    <path d="M40 100 C70 92 170 92 200 100 C212 103 216 113 204 116 C176 122 64 122 36 116 C24 113 28 103 40 100 Z" />
                    <path d="M30 108 C15 110 10 118 22 120 C35 122 50 116 65 112 Z" />
                    <path d="M210 108 C225 110 230 118 218 120 C205 122 190 116 175 112 Z" />
                  </g>
                </svg>
              </div>

              {/* Logo text */}
              <div className="relative z-10 text-center flex flex-col items-center -mt-2">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-[#d4af37] text-xs sm:text-base opacity-80 select-none">❦</span>
                  <h1 className="font-calligraphy text-2xl sm:text-3xl md:text-4xl text-[#fdf0cd] tracking-wide gold-shimmer-text leading-tight filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                    Хвойный Двор
                  </h1>
                  <span className="text-[#d4af37] text-xs sm:text-base opacity-80 select-none">❦</span>
                </div>
                <div className="text-[10px] sm:text-[11px] font-sans font-medium tracking-[0.22em] uppercase text-[#c5a059] flex items-center gap-2 -mt-1 opacity-90">
                  <span className="h-[1px] w-3 bg-[#c5a059]/50 inline-block" />
                  <span>Императорский Салон</span>
                  <span className="h-[1px] w-3 bg-[#c5a059]/50 inline-block" />
                </div>
              </div>

            </div>
          </a>
        </div>

        {/* RIGHT ACTION BUTTONS WITH UNIFIED APPLE-STYLE PILLS */}
        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto md:ml-0">
          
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



