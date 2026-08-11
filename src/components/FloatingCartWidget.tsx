import React, { useState } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, ServicePrices } from '../types';

interface FloatingCartWidgetProps {
  cart: CartItem[];
  onOpenCart: () => void;
  servicePrices: ServicePrices;
}

export const FloatingCartWidget: React.FC<FloatingCartWidgetProps> = ({
  cart,
  onOpenCart,
  servicePrices
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Calculate cart total including addons
  const cartTotal = cart.reduce((sum, item) => {
    let itemTotal = item.tree.price * item.quantity;
    if (item.selectedHeight) {
      itemTotal = item.selectedHeight.price * item.quantity;
    }
    if (item.addons) {
      if (item.addons.stand) itemTotal += servicePrices.stand * item.quantity;
      if (item.addons.installation) itemTotal += servicePrices.installation * item.quantity;
      if (item.addons.dismantling) itemTotal += servicePrices.dismantling * item.quantity;
      if (item.addons.flocking) itemTotal += servicePrices.flocking * item.quantity;
      if (item.addons.fireproofing) itemTotal += servicePrices.fireproofing * item.quantity;
      if (item.addons.recycling) itemTotal += servicePrices.recycling * item.quantity;
    }
    return sum + itemTotal;
  }, 0);

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end pointer-events-auto transition-all duration-300">
      
      {/* Tooltip Popup on Hover */}
      <div
        className={`bg-[#08180f]/95 border border-[#c5a059]/60 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] text-xs font-mono text-[#e2d1a6] mb-2 flex items-center gap-2.5 transition-all duration-300 transform origin-bottom-right ${
          isHovered ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-ping flex-shrink-0" />
        <div>
          <div className="font-bold text-[#f7f5f0] flex items-center gap-1.5">
            <span>VIP Корзина</span>
            {cartCount > 0 && <span className="text-[#d4af37]">({cartCount})</span>}
          </div>
          <div className="text-[11px] text-[#c2cbbe]">
            {cartCount > 0 ? `${cartTotal.toLocaleString('ru-RU')} ₽ • Быстрый заказ` : 'Корзина пуста'}
          </div>
        </div>
      </div>

      {/* Floating Fixed Cart Button */}
      <button
        onClick={onOpenCart}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center gap-2.5 px-4 py-3.5 sm:px-5 sm:py-4 rounded-full bg-gradient-to-r from-[#0c2015] via-[#102b1c] to-[#091a10] border-2 border-[#d4af37]/70 text-[#f7e7c4] shadow-[0_12px_35px_rgba(0,0,0,0.85)] hover:border-[#fdf0cd] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden"
        title="Перейти в корзину"
      >
        {/* Shimmer Sweep overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fdf0cd]/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

        {/* Ambient Gold Halo Glow */}
        <div className="absolute -inset-1 bg-[#d4af37]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Icon & Counter Badge */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="relative">
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-[#d4af37] group-hover:text-[#fdf0cd] transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2.5 -right-2.5 min-w-[20px] h-[20px] px-1 rounded-full bg-gradient-to-br from-[#fdf0cd] via-[#d4af37] to-[#8c6d2d] text-[#08140e] text-[11px] font-extrabold flex items-center justify-center shadow-md animate-pulse">
                {cartCount}
              </span>
            )}
          </div>

          {/* Cart Label & Price Tag if Cart is not empty */}
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#e2d1a6] group-hover:text-[#fdf0cd]">
              Корзина
            </span>
            {cartCount > 0 ? (
              <span className="text-xs sm:text-sm font-extrabold font-mono text-[#d4af37] group-hover:text-white">
                {cartTotal.toLocaleString('ru-RU')} ₽
              </span>
            ) : (
              <span className="text-[10px] text-[#a3b1a8]">
                Пусто
              </span>
            )}
          </div>

          <ArrowRight className="w-4 h-4 text-[#c5a059] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all ml-1" />
        </div>
      </button>

    </div>
  );
};
