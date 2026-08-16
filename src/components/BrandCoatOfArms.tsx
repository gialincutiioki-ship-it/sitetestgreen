import React from 'react';

/* ==========================================================================
   Brand Coat of Arms Component (ХВОЙНЫЙ ДВОР)
   - Isolated Central Heraldic Shield (Только центральный щит)
   - Top half: Two white stags & central golden fir tree
   - Bottom-left: Crowned engraved fir tree on ivory
   - Bottom-right: Rampant golden bear with pine sprig
   - Gold border with studded pearls & dividers
   ========================================================================== */

interface BrandCoatOfArmsProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  showTitle?: boolean;
}

export const BrandCoatOfArms: React.FC<BrandCoatOfArmsProps> = ({
  className = '',
  size = 'md',
  showTitle = false,
}) => {
  const sizeClasses = {
    xs: 'w-10 h-10',
    sm: 'w-14 h-14 sm:w-16 sm:h-16',
    md: 'w-20 h-20 sm:w-24 sm:h-24',
    lg: 'w-28 h-28 sm:w-32 sm:h-32',
    xl: 'w-44 h-44 sm:w-52 sm:h-52',
    custom: ''
  }[size];

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${size !== 'custom' ? sizeClasses : ''} ${className}`}>
      <svg
        viewBox="0 0 500 640"
        className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:scale-105 will-change-transform"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Metallic Gold Gradients */}
          <linearGradient id="crestGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffde8" />
            <stop offset="25%" stopColor="#f7e4a1" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="75%" stopColor="#aa8222" />
            <stop offset="100%" stopColor="#694e10" />
          </linearGradient>

          <linearGradient id="crestGoldDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fae4a6" />
            <stop offset="50%" stopColor="#c89836" />
            <stop offset="100%" stopColor="#553a0d" />
          </linearGradient>

          <linearGradient id="crestGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#25593c" />
            <stop offset="50%" stopColor="#143b24" />
            <stop offset="100%" stopColor="#0a2215" />
          </linearGradient>

          <linearGradient id="quarterIvory" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f5f5f5" />
            <stop offset="100%" stopColor="#dfdfdf" />
          </linearGradient>

          <linearGradient id="quarterBlack" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1c1c1c" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </linearGradient>

          <filter id="crestShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.75" />
          </filter>

          <filter id="centerTreeGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="#000000" floodOpacity="0.9" />
          </filter>

          {/* Clip path for Classic Rounded Heraldic Shield */}
          <clipPath id="classicShieldClip">
            <path d="M 60 160 L 440 160 C 440 160 440 370 440 390 C 440 520 330 580 250 610 C 170 580 60 520 60 390 C 60 370 60 160 60 160 Z" />
          </clipPath>
        </defs>

        {/* =========================================================
            1. TOP CREST & IMPERIAL CROWN (Навершие: Ель + Корона)
            ========================================================= */}
        <g id="topCrest" filter="url(#crestShadow)">
          {/* Top Heraldic Fir (Навершие Ель) */}
          <g id="crestTree" transform="translate(250, 65)">
            {/* Dark green fir tree tiers */}
            <path
              d="M 0 -45 L -26 -10 L -14 -8 L -36 28 L -20 30 L -46 68 L 46 68 L 20 30 L 36 28 L 14 -8 L 26 -10 Z"
              fill="url(#crestGreen)"
              stroke="url(#crestGoldGrad)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Trunk */}
            <rect x="-6" y="68" width="12" height="14" fill="#3d2812" stroke="url(#crestGoldGrad)" strokeWidth="2" />
            {/* Gold highlights on branches */}
            <path d="M 0 -40 L 0 65 M -20 62 L 20 62 M -16 26 L 16 26 M -10 -9 L 10 -9" stroke="url(#crestGoldGrad)" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Imperial Golden Crown / Helmet (Корона) */}
          <g id="imperialCrown" transform="translate(250, 142)">
            {/* Crown Base Band */}
            <rect x="-56" y="-6" width="112" height="20" rx="4" fill="url(#crestGoldGrad)" stroke="#52390a" strokeWidth="2" />
            
            {/* Jewels in Crown Band */}
            <circle cx="-38" cy="4" r="3.5" fill="#991b1b" stroke="#fff" strokeWidth="1" />
            <circle cx="-19" cy="4" r="3.5" fill="#047857" stroke="#fff" strokeWidth="1" />
            <circle cx="0" cy="4" r="4.5" fill="#1d4ed8" stroke="#fff" strokeWidth="1.2" />
            <circle cx="19" cy="4" r="3.5" fill="#047857" stroke="#fff" strokeWidth="1" />
            <circle cx="38" cy="4" r="3.5" fill="#991b1b" stroke="#fff" strokeWidth="1" />

            {/* Crown Peaks with Orbs */}
            <path
              d="M -56 -6 L -48 -28 L -30 -14 L 0 -36 L 30 -14 L 48 -28 L 56 -6 Z"
              fill="url(#crestGoldGrad)"
              stroke="#52390a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Pearls on crown peaks */}
            <circle cx="-48" cy="-30" r="4" fill="#fffde8" stroke="#aa8222" strokeWidth="1.5" />
            <circle cx="0" cy="-39" r="5.5" fill="#fffde8" stroke="#aa8222" strokeWidth="2" />
            <circle cx="48" cy="-30" r="4" fill="#fffde8" stroke="#aa8222" strokeWidth="1.5" />
            
            {/* Central Cross on crown */}
            <path d="M 0 -49 L 0 -39 M -4 -44 L 4 -44" stroke="url(#crestGoldGrad)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </g>

        {/* =========================================================
            2. MAIN HERALDIC SHIELD (Классический Щит)
            ========================================================= */}
        <g id="mainShieldGroup" filter="url(#crestShadow)">
          {/* Shield Base Fill */}
          <path 
            d="M 60 160 L 440 160 C 440 160 440 370 440 390 C 440 520 330 580 250 610 C 170 580 60 520 60 390 C 60 370 60 160 60 160 Z" 
            fill="#111111" 
          />

          {/* QUARTERS INSIDE SHIELD (Clipped to shield shape) */}
          <g clipPath="url(#classicShieldClip)">
            {/* Quarter 1: Top-Left (Black - 🦌 Noble Stag) */}
            <rect x="60" y="160" width="190" height="190" fill="url(#quarterBlack)" />
            <g id="q1Stag" transform="translate(145, 235)">
              {/* Antlers */}
              <path d="M -5 -25 C -15 -42 -35 -48 -45 -55 M -22 -40 C -32 -38 -40 -30 -44 -34 M -12 -46 C -20 -55 -32 -58 -40 -58" stroke="#f4eedb" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M 5 -25 C 15 -42 35 -48 45 -55 M 22 -40 C 32 -38 40 -30 44 -34 M 12 -46 C 20 -55 32 -58 40 -58" stroke="#f4eedb" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* Head & Ears */}
              <path d="M -16 -20 L -30 -28 L -20 -15 L -10 10 L 0 16 L 10 10 L 20 -15 L 30 -28 L 16 -20 Z" fill="#ffffff" stroke="#222" strokeWidth="1.5" />
              {/* Muzzle */}
              <ellipse cx="0" cy="8" rx="8" ry="6" fill="#fdf0cd" />
              <circle cx="-6" cy="-4" r="2" fill="#111" />
              <circle cx="6" cy="-4" r="2" fill="#111" />
              <ellipse cx="0" cy="11" rx="3.5" ry="2" fill="#222" />
              {/* Neck & Chest */}
              <path d="M -12 14 L -24 45 L 24 45 L 12 14 Z" fill="#ffffff" stroke="#222" strokeWidth="1.5" />
            </g>

            {/* Quarter 2: Top-Right (Black - 🦌 Noble Stag) */}
            <rect x="250" y="160" width="190" height="190" fill="url(#quarterBlack)" />
            <g id="q2Stag" transform="translate(355, 235)">
              {/* Antlers */}
              <path d="M -5 -25 C -15 -42 -35 -48 -45 -55 M -22 -40 C -32 -38 -40 -30 -44 -34 M -12 -46 C -20 -55 -32 -58 -40 -58" stroke="#f4eedb" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M 5 -25 C 15 -42 35 -48 45 -55 M 22 -40 C 32 -38 40 -30 44 -34 M 12 -46 C 20 -55 32 -58 40 -58" stroke="#f4eedb" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* Head & Ears */}
              <path d="M -16 -20 L -30 -28 L -20 -15 L -10 10 L 0 16 L 10 10 L 20 -15 L 30 -28 L 16 -20 Z" fill="#ffffff" stroke="#222" strokeWidth="1.5" />
              {/* Muzzle */}
              <ellipse cx="0" cy="8" rx="8" ry="6" fill="#fdf0cd" />
              <circle cx="-6" cy="-4" r="2" fill="#111" />
              <circle cx="6" cy="-4" r="2" fill="#111" />
              <ellipse cx="0" cy="11" rx="3.5" ry="2" fill="#222" />
              {/* Neck & Chest */}
              <path d="M -12 14 L -24 45 L 24 45 L 12 14 Z" fill="#ffffff" stroke="#222" strokeWidth="1.5" />
            </g>

            {/* Quarter 3: Bottom-Left (White/Ivory - 🌲 Green Spruce) */}
            <rect x="60" y="350" width="190" height="260" fill="url(#quarterIvory)" />
            <g id="q3Spruce" transform="translate(150, 465)">
              <path
                d="M 0 -60 L -25 -25 L -14 -22 L -35 15 L -20 18 L -45 55 L 45 55 L 20 18 L 35 15 L 14 -22 L 25 -25 Z"
                fill="url(#crestGreen)"
                stroke="#091b10"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <rect x="-6" y="55" width="12" height="15" fill="#3d2812" />
              {/* Spruce texture lines */}
              <path d="M 0 -50 L 0 52 M -28 50 L 28 50 M -20 15 L 20 15 M -12 -20 L 12 -20" stroke="#fdf0cd" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
            </g>

            {/* Quarter 4: Bottom-Right (Black - 🐻 Rampant Golden Bear) */}
            <rect x="250" y="350" width="190" height="260" fill="url(#quarterBlack)" />
            <g id="q4Bear" transform="translate(350, 465)">
              {/* Golden Bear Silhouette */}
              <path
                d="M -15 -45 C -5 -55 20 -55 30 -42 C 38 -32 35 -15 28 0 C 35 15 42 35 32 60 C 26 66 12 66 5 56 C 0 50 -2 35 -8 28 C -14 38 -20 60 -30 60 C -38 60 -36 45 -30 30 C -36 18 -42 0 -36 -15 C -30 -22 -22 -26 -15 -45 Z"
                fill="url(#crestGoldGrad)"
                stroke="#52390a"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Ears & Face detail */}
              <circle cx="25" cy="-44" r="4.5" fill="#52390a" />
              <circle cx="-12" cy="-44" r="4.5" fill="#52390a" />
              <ellipse cx="14" cy="-30" rx="4.5" ry="4" fill="#2d1e05" />
              <ellipse cx="6" cy="-22" rx="4" ry="3" fill="#2d1e05" />
              {/* Claws */}
              <path d="M 18 58 L 22 66 M 26 57 L 30 65 M -28 58 L -32 66 M -22 57 L -26 65" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* GOLDEN CROSS DIVIDERS (4-Quarter Separator) */}
          <g id="shieldDividers">
            {/* Vertical Gold Divider */}
            <line x1="250" y1="160" x2="250" y2="605" stroke="url(#crestGoldGrad)" strokeWidth="10" />
            <line x1="250" y1="160" x2="250" y2="605" stroke="#52390a" strokeWidth="1.5" />

            {/* Horizontal Gold Divider */}
            <line x1="60" y1="350" x2="440" y2="350" stroke="url(#crestGoldGrad)" strokeWidth="10" />
            <line x1="60" y1="350" x2="440" y2="350" stroke="#52390a" strokeWidth="1.5" />
          </g>

          {/* MAIN OUTER GOLDEN SHIELD BORDER */}
          <path 
            d="M 60 160 L 440 160 C 440 160 440 370 440 390 C 440 520 330 580 250 610 C 170 580 60 520 60 390 C 60 370 60 160 60 160 Z" 
            fill="none" 
            stroke="url(#crestGoldGrad)" 
            strokeWidth="16" 
            strokeLinejoin="round" 
          />

          {/* Inner Inset Dark Golden Stroke */}
          <path 
            d="M 68 168 L 432 168 C 432 168 432 370 432 390 C 432 514 326 572 250 600 C 174 572 68 514 68 390 C 68 370 68 168 68 168 Z" 
            fill="none" 
            stroke="#52390a" 
            strokeWidth="2.5" 
          />

          {/* =========================================================
              3. PROMINENT CENTRAL GOLDEN FIR TREE (Центральная ель 🎄)
              ========================================================= */}
          <g id="centralGoldenSpruce" filter="url(#centerTreeGlow)" transform="translate(250, 350)">
            {/* Center Halo Disc */}
            <circle cx="0" cy="0" r="54" fill="#08180e" stroke="url(#crestGoldGrad)" strokeWidth="5" />
            
            {/* Golden Fir Tree */}
            <path
              d="M 0 -42 L -24 -12 L -14 -10 L -32 20 L -18 22 L -40 50 L 40 50 L 18 22 L 32 20 L 14 -10 L 24 -12 Z"
              fill="url(#crestGoldGrad)"
              stroke="#52390a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Trunk */}
            <rect x="-5" y="50" width="10" height="12" fill="#52390a" />
            
            {/* Internal Tree Tier Ridges & Star */}
            <path d="M 0 -38 L 0 48 M -22 46 Q 0 54 22 46 M -16 18 Q 0 25 16 18 M -10 -9 Q 0 -4 10 -9" stroke="#fffde8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            
            {/* Crown Star / Gem atop center tree */}
            <polygon points="0,-48 3,-43 9,-43 4,-39 6,-33 0,-37 -6,-33 -4,-39 -9,-43 -3,-43" fill="#ffffff" stroke="#aa8222" strokeWidth="1" />
          </g>
        </g>
      </svg>

      {showTitle && (
        <div className="mt-2 text-center">
          <div className="font-serif tracking-widest text-[#fdf0cd] font-bold text-xs sm:text-sm uppercase gold-shimmer-text">
            Хвойный Двор
          </div>
        </div>
      )}
    </div>
  );
};
