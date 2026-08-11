import React from 'react';
import { HandcraftedOrnament } from '../types';
import { Sparkles, ShoppingBag } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';

interface HandcraftedOrnamentsSectionProps {
  ornaments: HandcraftedOrnament[];
  onAddToCart: (ornament: HandcraftedOrnament) => void;
}

export const HandcraftedOrnamentsSection: React.FC<HandcraftedOrnamentsSectionProps> = ({
  ornaments,
  onAddToCart
}) => {
  return (
    <section id="ornaments" className="py-20 bg-[#06100b] text-[#f7f5f0] relative overflow-hidden border-t border-[#c5a059]/20">
      {/* Animated 2D Translucent Diagonal Stripes Layer */}
      <div className="bg-diagonal-stripes-animated pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs tracking-wide uppercase mb-4 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Народный Художественный Промысел</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f5f0] mb-4 tracking-tight">
            Украшения Ручной Работы «Хвойный Двор»
          </h2>
          <p className="text-[#c2cbbe] text-base sm:text-lg font-normal leading-relaxed">
            Авторские коллекционные наборы шаров, резных фигур и хрустальных верхушек от мастеров Гусь-Хрустального, Палеха, Вологды и Сергиева Посада.
          </p>
        </div>

        {/* Ornaments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ornaments.map((ornament) => (
            <div
              key={ornament.id}
              className="bg-paper-card rounded-2xl border border-[#c5a059]/30 overflow-hidden shadow-2xl luxury-card-glow flex flex-col group"
            >
              {/* Image Carousel Container */}
              <div className="p-3 bg-black/40">
                <ImageCarousel
                  images={[ornament.image]}
                  title={ornament.name}
                  badgeText={ornament.craftOrigin}
                  imageAspectRatio="h-64"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] text-[#c5a059] font-mono uppercase tracking-wider">
                      Материал: {ornament.material}
                    </span>
                    <span className="text-[10px] font-mono text-[#e2d1a6] bg-[#08140e] px-2 py-0.5 rounded border border-[#c5a059]/30">
                      В наборе: {ornament.piecesCount} шт.
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#f7f5f0] group-hover:text-[#e2d1a6] transition-colors leading-snug">
                    {ornament.name}
                  </h3>
                  <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed mt-2">
                    {ornament.description}
                  </p>
                </div>

                {/* Price & Buy Button */}
                <div className="pt-4 border-t border-[#c5a059]/15 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] text-[#a3b1a8] uppercase tracking-wider flex items-center gap-1.5">
                      <span>Спеццена</span>
                      <span className="bg-rose-950/90 text-rose-300 border border-rose-500/50 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">
                        -20%
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <div className="text-xl font-bold text-[#fdf0cd] font-mono gold-shimmer-text">
                        {Math.round(ornament.priceRub * 0.8).toLocaleString()} <span className="text-xs font-normal text-[#e2d1a6]">₽</span>
                      </div>
                      <div className="red-ribbon-strike text-xs font-mono">
                        {ornament.priceRub.toLocaleString()} ₽
                      </div>
                    </div>
                  </div>

                  {ornament.inStock ? (
                    <button
                      onClick={() => onAddToCart(ornament)}
                      className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-110 hover:scale-105 transition-all shadow-lg flex items-center gap-1.5 cursor-pointer luxury-shimmer-effect"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#08140e]" />
                      <span>В корзину</span>
                    </button>
                  ) : (
                    <span className="text-xs text-rose-400 font-mono bg-rose-950/40 px-3 py-1.5 rounded-lg border border-rose-500/30">
                      Под заказ
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
