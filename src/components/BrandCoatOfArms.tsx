import React from 'react';

/* ==========================================================================
   Brand Coat of Arms Component (ХВОЙНЫЙ ДВОР)
   - Pure inline SVG vector illustration matching the exact imperial heraldry
   - 100% self-contained, no external file dependencies (guaranteed to render)
   - Golden royal fir tree, crown, knight helmet, quartered shield with stags, 
     crowned fir, golden bear, and golden ribbon 'ХВОЙНЫЙ ДВОР'.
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
    xs: 'w-12 h-12',
    sm: 'w-16 h-16 sm:w-20 sm:h-20',
    md: 'w-24 h-24 sm:w-28 sm:h-28',
    lg: 'w-36 h-36 sm:w-44 sm:h-44',
    xl: 'w-56 h-56 sm:w-72 sm:h-72',
    custom: ''
  }[size];

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${size !== 'custom' ? sizeClasses : ''} ${className}`}>
      <svg
        viewBox="0 0 1000 1000"
        className="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:scale-105 will-change-transform"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Metallic Gold Gradients */}
          <linearGradient id="goldLightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffde8" />
            <stop offset="25%" stopColor="#fbe5a7" />
            <stop offset="50%" stopColor="#e5bb57" />
            <stop offset="75%" stopColor="#c89836" />
            <stop offset="100%" stopColor="#875e18" />
          </linearGradient>

          <linearGradient id="goldDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fae4a6" />
            <stop offset="50%" stopColor="#c89836" />
            <stop offset="100%" stopColor="#553a0d" />
          </linearGradient>

          {/* Emerald Leaf Foliage Gradients */}
          <linearGradient id="leafEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2e704a" />
            <stop offset="40%" stopColor="#1b4d30" />
            <stop offset="75%" stopColor="#0d311c" />
            <stop offset="100%" stopColor="#05170d" />
          </linearGradient>

          <linearGradient id="ivoryWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f4eee0" />
            <stop offset="100%" stopColor="#d9cfb5" />
          </linearGradient>

          <linearGradient id="knightSteel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3d5849" />
            <stop offset="30%" stopColor="#7a9787" />
            <stop offset="50%" stopColor="#f5faf7" />
            <stop offset="70%" stopColor="#7a9787" />
            <stop offset="100%" stopColor="#1e3427" />
          </linearGradient>

          <radialGradient id="greenJewel" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#5dfb9e" />
            <stop offset="40%" stopColor="#16a34a" />
            <stop offset="80%" stopColor="#064e22" />
            <stop offset="100%" stopColor="#021d0c" />
          </radialGradient>
        </defs>

        <g id="fullCoatOfArms">
          
          {/* 1. BAROQUE ACANTHUS FLOURISHES / MANTLING (Left & Right) */}
          {/* Left Green & Ivory Acanthus Leaves */}
          <path d="M400 350 C310 280 210 290 170 350 C130 410 140 500 220 540 C260 555 300 540 330 515 C300 555 270 595 200 595 C140 595 100 530 110 460 C120 370 190 300 270 280 C320 270 370 285 410 325 Z" 
                fill="url(#leafEmerald)" stroke="#091c10" strokeWidth="3" />
          <path d="M370 370 C300 310 230 330 200 380 C170 430 180 490 230 510 C210 460 220 390 280 370 Z" 
                fill="url(#ivoryWhite)" stroke="#9a8c6c" strokeWidth="2" />
          
          {/* Left Golden Outer Scrolls */}
          <path d="M220 340 C150 360 100 420 110 490 C120 550 170 610 230 610 C280 610 320 580 340 545 C300 570 250 580 210 550 C170 525 150 470 160 420 C170 370 200 350 220 340 Z" 
                fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="3" />

          {/* Right Green & Gold Acanthus Leaves */}
          <path d="M600 350 C690 280 790 290 830 350 C870 410 860 500 780 540 C740 555 700 540 670 515 C700 555 730 595 800 595 C860 595 900 530 890 460 C880 370 810 300 730 280 C680 270 630 285 590 325 Z" 
                fill="url(#leafEmerald)" stroke="#091c10" strokeWidth="3" />
          <path d="M630 370 C700 310 770 330 800 380 C830 430 820 490 770 510 C790 460 780 390 720 370 Z" 
                fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="2" />

          {/* Right Golden Outer Scrolls */}
          <path d="M780 340 C850 360 900 420 890 490 C880 550 830 610 770 610 C720 610 680 580 660 545 C700 570 750 580 790 550 C830 525 850 470 840 420 C830 370 800 350 780 340 Z" 
                fill="url(#goldDarkGrad)" stroke="#4e350b" strokeWidth="3" />

          {/* 2. TOP: IMPERIAL GOLDEN CHRISTMAS TREE WITH PINE CONES */}
          <g id="topGoldenTree">
            {/* Trunk */}
            <path d="M492 270 L508 270 L505 300 L495 300 Z" fill="url(#goldDarkGrad)" stroke="#4e350b" strokeWidth="2" />
            {/* Branches */}
            <path d="M500 40 L450 100 L470 102 L420 150 L448 153 L395 190 L465 190 L440 220 L560 220 L535 190 L605 190 L552 153 L580 150 L530 102 L550 100 Z" 
                  fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Central spine line */}
            <line x1="500" y1="45" x2="500" y2="220" stroke="#4e350b" strokeWidth="2.5" />
            {/* Tier needles texture */}
            <path d="M475 100 Q500 115 525 100 M445 150 Q500 168 555 150 M420 190 Q500 210 580 190" stroke="#4e350b" strokeWidth="2" fill="none" />
            
            {/* Pine Cones */}
            <ellipse cx="435" cy="175" rx="7" ry="12" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(15 435 175)" />
            <ellipse cx="565" cy="175" rx="7" ry="12" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(-15 565 175)" />
            <ellipse cx="465" cy="130" rx="6" ry="10" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(12 465 130)" />
            <ellipse cx="535" cy="130" rx="6" ry="10" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(-12 535 130)" />
            <ellipse cx="480" cy="85" rx="5" ry="8" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(8 480 85)" />
            <ellipse cx="520" cy="85" rx="5" ry="8" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="1.5" transform="rotate(-8 520 85)" />
          </g>

          {/* 3. ROYAL CROWN & KNIGHT'S HELMET */}
          <g id="crownAndHelmet">
            {/* Crown */}
            <path d="M425 235 L430 210 L450 222 L470 198 L500 222 L530 198 L550 222 L570 210 L575 235 Z" 
                  fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="3" />
            {/* Crown Gems */}
            <circle cx="442" cy="226" r="4" fill="#16a34a" stroke="#064e22" strokeWidth="1" />
            <circle cx="470" cy="224" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1" />
            <circle cx="500" cy="223" r="6" fill="url(#greenJewel)" stroke="#064e22" strokeWidth="1.5" />
            <circle cx="530" cy="224" r="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1" />
            <circle cx="558" cy="226" r="4" fill="#16a34a" stroke="#064e22" strokeWidth="1" />

            {/* Helmet Dome */}
            <path d="M425 245 C425 245 440 230 500 230 C560 230 575 245 575 245 C590 280 585 320 568 350 C540 400 460 400 432 350 C415 320 410 280 425 245 Z" 
                  fill="url(#knightSteel)" stroke="#13271a" strokeWidth="3" />

            {/* Helmet Visor Bar */}
            <path d="M442 270 C442 258 558 258 558 270 C558 300 545 320 500 324 C455 320 442 300 442 270 Z" 
                  fill="#0e2316" stroke="url(#goldLightGrad)" strokeWidth="4" />
            
            {/* Visor Vertical Gold Grille Slits */}
            <line x1="458" y1="270" x2="462" y2="310" stroke="url(#goldLightGrad)" strokeWidth="4" strokeLinecap="round" />
            <line x1="475" y1="268" x2="478" y2="316" stroke="url(#goldLightGrad)" strokeWidth="4" strokeLinecap="round" />
            <line x1="500" y1="266" x2="500" y2="320" stroke="url(#goldLightGrad)" strokeWidth="5" strokeLinecap="round" />
            <line x1="525" y1="268" x2="522" y2="316" stroke="url(#goldLightGrad)" strokeWidth="4" strokeLinecap="round" />
            <line x1="542" y1="270" x2="538" y2="310" stroke="url(#goldLightGrad)" strokeWidth="4" strokeLinecap="round" />

            {/* Pearl Gorget & Emerald Medallion */}
            <path d="M450 340 Q500 365 550 340" stroke="#f4eee0" strokeWidth="6" strokeDasharray="1 10" strokeLinecap="round" fill="none" />
            <ellipse cx="500" cy="358" rx="10" ry="14" fill="url(#greenJewel)" stroke="url(#goldLightGrad)" strokeWidth="3" />
          </g>

          {/* 4. MAIN HERALDIC SHIELD */}
          <g id="heraldicShield">
            {/* Outer Golden Border with Pearl Inlay */}
            <path d="M340 385 C375 375 460 370 500 392 C540 370 625 375 660 385 C670 460 675 555 645 635 C610 720 500 770 500 770 C500 770 390 720 355 635 C325 555 330 460 340 385 Z" 
                  fill="#0a100c" stroke="url(#goldLightGrad)" strokeWidth="10" strokeLinejoin="round" />

            {/* Shield Pearl Beaded Inlay */}
            <path d="M352 395 C382 388 460 385 500 402 C540 385 618 388 648 395 C658 460 660 545 632 620 C602 700 500 750 500 750 C500 750 398 700 368 620 C340 545 342 460 352 395 Z" 
                  fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round" opacity="0.8" />

            {/* Quarter 1 & 2 (Top Half: Black) */}
            <path d="M352 395 L500 402 L500 570 L346 570 C344 510 347 450 352 395 Z" fill="#0d140e" />
            <path d="M500 402 L648 395 C653 450 656 510 654 570 L500 570 Z" fill="#0d140e" />

            {/* Quarter 3 (Bottom-Left: Ivory White with Crowned Fir Tree) */}
            <path d="M346 570 L500 570 L500 750 C500 750 398 700 368 620 C356 590 350 578 346 570 Z" fill="url(#ivoryWhite)" />
            {/* Quarter 4 (Bottom-Right: Black with Golden Bear) */}
            <path d="M500 570 L654 570 C650 578 644 590 632 620 C602 700 500 750 500 750 Z" fill="#0d140e" />

            {/* Gold Divider Cross */}
            <line x1="500" y1="392" x2="500" y2="750" stroke="url(#goldLightGrad)" strokeWidth="5" />
            <line x1="346" y1="570" x2="654" y2="570" stroke="url(#goldLightGrad)" strokeWidth="5" />

            {/* Top Center Fir Tree */}
            <g id="shieldTopFir">
              <path d="M500 415 L480 450 L488 452 L472 485 L482 487 L464 525 L536 525 L518 487 L528 485 L512 452 L520 450 Z" 
                    fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="2.5" strokeLinejoin="round" />
              <line x1="500" y1="415" x2="500" y2="540" stroke="#4e350b" strokeWidth="2.5" />
            </g>

            {/* Left White Stag */}
            <g id="shieldLeftStag" transform="translate(370, 425) scale(0.6)">
              <path d="M65 40 C65 20 50 10 40 5 M55 22 C45 20 35 25 30 20 M60 15 C55 5 45 0 35 0" stroke="#f4eee0" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M65 40 C75 42 85 50 85 65 C85 80 75 95 60 95 C45 95 35 85 30 75 C25 60 40 45 60 42 Z" fill="#ffffff" stroke="#111" strokeWidth="1.5" />
              <path d="M65 40 L70 30 C72 25 76 25 80 30 L82 35 L75 45 Z" fill="#ffffff" stroke="#111" strokeWidth="1.5" />
              <path d="M38 85 L35 125 M48 88 L50 125 M70 85 L75 125 M78 85 L85 122" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {/* Right White Stag */}
            <g id="shieldRightStag" transform="translate(630, 425) scale(-0.6, 0.6)">
              <path d="M65 40 C65 20 50 10 40 5 M55 22 C45 20 35 25 30 20 M60 15 C55 5 45 0 35 0" stroke="#f4eee0" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M65 40 C75 42 85 50 85 65 C85 80 75 95 60 95 C45 95 35 85 30 75 C25 60 40 45 60 42 Z" fill="#ffffff" stroke="#111" strokeWidth="1.5" />
              <path d="M65 40 L70 30 C72 25 76 25 80 30 L82 35 L75 45 Z" fill="#ffffff" stroke="#111" strokeWidth="1.5" />
              <path d="M38 85 L35 125 M48 88 L50 125 M70 85 L75 125 M78 85 L85 122" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {/* Quarter 3: Crowned Silver Fir Tree */}
            <g id="shieldBottomFir">
              <path d="M410 590 L414 578 L424 586 L435 574 L446 586 L456 578 L460 590 Z" fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="1.5" />
              <path d="M435 595 L415 628 L423 630 L402 665 L415 667 L390 705 L480 705 L455 667 L468 665 L447 630 L455 628 Z" 
                    fill="#131e17" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M435 600 L435 710 M405 705 L465 705 M410 685 L460 685 M418 655 L452 655 M425 630 L445 630" 
                    stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Quarter 4: Rampant Golden Bear with Pine Sprig */}
            <g id="shieldBottomBear" transform="translate(535, 580) scale(0.75)">
              <path d="M25 50 L10 25 M10 25 L5 15 M10 25 L18 15 M10 25 L3 28 M10 25 L16 32 M10 25 L10 10" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M45 45 C45 35 55 25 65 25 C75 25 80 32 80 40 C85 45 90 55 85 70 C88 80 92 100 85 120 C82 125 70 128 65 120 C60 115 58 100 55 95 C50 105 45 125 35 125 C28 125 30 110 35 95 C30 85 25 70 30 55 C35 48 40 46 45 45 Z" 
                    fill="url(#goldLightGrad)" stroke="#4e350b" strokeWidth="2.5" />
              <circle cx="75" cy="26" r="3.5" fill="#4e350b" />
              <ellipse cx="62" cy="35" rx="4" ry="3.5" fill="#302005" />
              <path d="M68 122 L72 128 M73 121 L77 127 M33 125 L30 131 M37 125 L35 131" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>

          {/* 5. GRAND BOTTOM BANNER / SCROLL: 'ХВОЙНЫЙ ДВОР' */}
          <g id="mottoRibbon">
            {/* Ribbon Folds */}
            <path d="M260 785 L310 750 L310 800 Z" fill="#4e350b" stroke="#302005" strokeWidth="2" />
            <path d="M740 785 L690 750 L690 800 Z" fill="#4e350b" stroke="#302005" strokeWidth="2" />

            {/* Ribbon Fishtail Ends */}
            <path d="M300 795 L225 795 L255 820 L218 845 L310 838 Z" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="2.5" />
            <path d="M700 795 L775 795 L745 820 L782 845 L690 838 Z" fill="url(#goldDarkGrad)" stroke="#302005" strokeWidth="2.5" />

            {/* Ribbon Center Arc */}
            <path d="M285 780 Q500 840 715 780 L725 825 Q500 890 275 825 Z" 
                  fill="url(#goldLightGrad)" stroke="#302005" strokeWidth="3.5" strokeLinejoin="round" />

            {/* Banner Text Arc */}
            <path id="crestBannerCurve" d="M290 828 Q500 878 710 828" fill="none" />
            <text fontFamily="'Playfair Display', 'Cinzel', 'Times New Roman', serif" fontSize="38" fontWeight="900" fill="#122519" letterSpacing="4">
              <textPath href="#crestBannerCurve" startOffset="50%" textAnchor="middle">
                ХВОЙНЫЙ ДВОР
              </textPath>
            </text>
          </g>

        </g>
      </svg>

      {showTitle && (
        <div className="mt-1 text-center">
          <div className="font-serif tracking-widest text-[#fdf0cd] font-bold text-sm sm:text-base uppercase gold-shimmer-text">
            Хвойный Двор
          </div>
          <div className="text-[10px] sm:text-xs text-[#c5a059] tracking-wider uppercase font-medium">
            Императорский Салон
          </div>
        </div>
      )}
    </div>
  );
};
