import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X, Sparkles } from 'lucide-react';

interface ImageCarouselProps {
  images: string[];
  title?: string;
  badgeText?: string;
  className?: string;
  imageAspectRatio?: string;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  title = 'Фотография',
  badgeText,
  className = '',
  imageAspectRatio = 'h-72 sm:h-80'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const safeImages = images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1543258103-a62bdc06ff87?auto=format&fit=crop&w=1200&q=80'];

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  }, [safeImages.length]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
  }, [safeImages.length]);

  const openFullscreen = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsFullscreen(true);
    // Attempt native browser fullscreen if supported
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          // Native fullscreen permission blocked or restricted in iframe; createPortal overlay will handle full page
        });
      }
    } catch (err) {
      // Ignore fallback
    }
  }, []);

  const closeFullscreen = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsFullscreen(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (err) {
      // Ignore
    }
  }, []);

  // Prevent background scrolling when fullscreen is active & handle keyboard shortcuts
  useEffect(() => {
    if (!isFullscreen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));
      } else if (e.key === 'Escape') {
        closeFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, safeImages.length, closeFullscreen]);

  // Fullscreen Modal Content (Rendered at document.body level via createPortal)
  const fullscreenModal = isFullscreen ? (
    <div
      className="fixed inset-0 z-[99999] bg-black/98 backdrop-blur-3xl flex flex-col justify-between p-4 sm:p-8 text-[#f7f5f0] animate-fade-in select-none w-screen h-screen"
      style={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onClick={closeFullscreen}
    >
      {/* Lightbox Header */}
      <div
        className="flex items-center justify-between z-10 bg-[#08140e]/90 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-[#c5a059]/40 shadow-2xl max-w-7xl mx-auto w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="p-2 rounded-xl bg-[#c5a059]/20 text-[#e2d1a6]">
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#e2d1a6] font-mono leading-tight">
              {title}
            </h3>
            <p className="text-xs text-[#a3b1a8] font-mono">
              Кадр {currentIndex + 1} из {safeImages.length}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={closeFullscreen}
          className="p-2.5 sm:p-3 rounded-xl bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] hover:text-white hover:bg-rose-950/80 transition-all cursor-pointer flex items-center gap-2 text-xs font-mono"
          title="Свернуть (Esc)"
        >
          <Minimize2 className="w-4 h-4" />
          <span className="hidden sm:inline">Выйти из полноэкранного режима</span>
        </button>
      </div>

      {/* Lightbox Center Area */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden max-w-7xl mx-auto w-full px-2"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={safeImages[currentIndex]}
          alt={`${title} - Полноэкранный вид`}
          referrerPolicy="no-referrer"
          className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl border border-[#c5a059]/30 transition-all duration-300"
        />

        {/* Lightbox Previous / Next Navigation Arrows */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-[#08140e]/95 border border-[#c5a059]/60 text-[#e2d1a6] hover:bg-[#132d20] hover:scale-110 active:scale-95 transition-all shadow-2xl cursor-pointer"
              title="Предыдущее фото (Клавиша влево)"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-2xl bg-[#08140e]/95 border border-[#c5a059]/60 text-[#e2d1a6] hover:bg-[#132d20] hover:scale-110 active:scale-95 transition-all shadow-2xl cursor-pointer"
              title="Следующее фото (Клавиша вправо)"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </>
        )}
      </div>

      {/* Lightbox Footer Thumbnails Strip */}
      {safeImages.length > 1 && (
        <div
          className="z-10 bg-[#08140e]/90 backdrop-blur-md p-3.5 rounded-2xl border border-[#c5a059]/40 max-w-4xl mx-auto w-full flex justify-center items-center gap-3 overflow-x-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {safeImages.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`relative flex-shrink-0 w-16 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'border-[#e2d1a6] ring-2 ring-[#c5a059]/80 scale-110'
                  : 'border-[#c5a059]/30 opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={imgUrl}
                alt={`Миниатюра ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  ) : null;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Main Image Container */}
      <div className={`relative ${imageAspectRatio} overflow-hidden rounded-2xl bg-black/60 border border-[#c5a059]/30 group select-none shadow-2xl`}>
        
        {/* Active Image */}
        <img
          src={safeImages[currentIndex]}
          alt={`${title} - Фото ${currentIndex + 1}`}
          referrerPolicy="no-referrer"
          onClick={openFullscreen}
          className="w-full h-full object-cover filter brightness-95 group-hover:brightness-105 transition-all duration-500 cursor-zoom-in"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08140e] via-transparent to-black/40 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center pointer-events-none z-10">
          {badgeText ? (
            <span className="px-3 py-1 rounded-full bg-[#c5a059]/30 backdrop-blur-md border border-[#c5a059]/50 text-[#e2d1a6] text-[11px] font-semibold uppercase tracking-wider">
              {badgeText}
            </span>
          ) : <div />}

          {/* Fullscreen Button */}
          <button
            type="button"
            onClick={openFullscreen}
            className="pointer-events-auto p-2 rounded-xl bg-[#08140e]/80 backdrop-blur-md border border-[#c5a059]/40 text-[#e2d1a6] hover:text-[#f7f5f0] hover:bg-[#132d20] hover:scale-105 transition-all shadow-lg cursor-pointer flex items-center gap-1.5 text-xs font-mono"
            title="Открыть на весь экран"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">На весь экран</span>
          </button>
        </div>

        {/* Previous & Next Navigation Arrows (Main View) */}
        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#08140e]/80 backdrop-blur-md border border-[#c5a059]/40 text-[#e2d1a6] hover:bg-[#132d20] hover:scale-110 active:scale-95 transition-all shadow-xl cursor-pointer opacity-90 group-hover:opacity-100"
              title="Предыдущее фото"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#08140e]/80 backdrop-blur-md border border-[#c5a059]/40 text-[#e2d1a6] hover:bg-[#132d20] hover:scale-110 active:scale-95 transition-all shadow-xl cursor-pointer opacity-90 group-hover:opacity-100"
              title="Следующее фото"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Counter Badge Bottom Left */}
        {safeImages.length > 1 && (
          <div className="absolute bottom-3 left-3 pointer-events-none">
            <span className="bg-[#08140e]/90 backdrop-blur-md px-3 py-1 rounded-lg border border-[#c5a059]/30 text-xs font-mono text-[#e2d1a6] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#c5a059]" />
              {currentIndex + 1} / {safeImages.length}
            </span>
          </div>
        )}
      </div>

      {/* Thumbnails Strip */}
      {safeImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {safeImages.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`relative flex-shrink-0 w-14 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'border-[#e2d1a6] ring-2 ring-[#c5a059]/50 scale-105 opacity-100'
                  : 'border-[#c5a059]/20 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={imgUrl}
                alt={`Миниатюра ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Portal Target */}
      {fullscreenModal && createPortal(fullscreenModal, document.body)}
    </div>
  );
};

