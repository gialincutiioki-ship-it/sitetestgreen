import React, { useState, useEffect } from 'react';
import { PhoneCall } from 'lucide-react';

interface FloatingPhoneWidgetProps {
  onOpenContactHub: () => void;
  primaryPhone: string;
}

export const FloatingPhoneWidget: React.FC<FloatingPhoneWidgetProps> = ({
  onOpenContactHub,
  primaryPhone
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSignaling, setIsSignaling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Appears after 4.2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
      setIsSignaling(true);

      // Signal wave for 1.5s on start
      const stopInitialSignal = setTimeout(() => {
        setIsSignaling(false);
      }, 1500);

      // Repeat signal ripple wave once every 10 seconds
      const interval = setInterval(() => {
        setIsSignaling(true);
        setTimeout(() => {
          setIsSignaling(false);
        }, 1500);
      }, 10000);

      return () => {
        clearTimeout(stopInitialSignal);
        clearInterval(interval);
      };
    }, 4200);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 pointer-events-auto transition-all duration-500">
      
      {/* Inline keyframe for slow gentle rocking/swaying around axis */}
      <style>{`
        @keyframes gentleSway {
          0%, 100% { transform: rotate(-12deg); }
          50% { transform: rotate(12deg); }
        }
        .animate-sway {
          animation: gentleSway 3.5s ease-in-out infinite;
        }
      `}</style>

      {/* Tooltip Popup on Hover */}
      <div
        className={`bg-[#08140e]/95 border border-[#c5a059]/50 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-mono text-[#e2d1a6] flex items-center gap-2 transition-all duration-300 transform origin-bottom-right ${
          isHovered ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
        <div>
          <div className="font-bold text-[#f7f5f0]">Звонок с сайта / Консультация</div>
          <div className="text-[10px] text-[#a3b1a8]">{primaryPhone} • Онлайн</div>
        </div>
      </div>

      {/* Floating Call Button */}
      <button
        onClick={onOpenContactHub}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative p-4 sm:p-4.5 rounded-full bg-gradient-to-br from-[#d4af37] via-[#c5a059] to-[#8c6d2d] text-[#08140e] shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer flex items-center justify-center border-2 border-[#e2d1a6]"
        title="Связаться с нами / Звонок с сайта"
      >
        {/* Signal Aura Ping Wave once every 10s */}
        {isSignaling && (
          <>
            <span className="absolute -inset-2 rounded-full bg-[#c5a059] opacity-70 animate-ping" />
            <span className="absolute -inset-4 rounded-full border-2 border-[#e2d1a6]/80 animate-pulse" />
          </>
        )}

        {/* Center Icon - Rocks slowly around its axis */}
        <div className="relative z-10 flex items-center justify-center animate-sway">
          <PhoneCall className="w-6 h-6 sm:w-7 sm:h-7 text-[#08140e]" />
        </div>

        {/* Online Status Badge */}
        <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#08140e] flex items-center justify-center shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </span>
      </button>

    </div>
  );
};


