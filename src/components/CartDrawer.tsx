import React, { useState } from 'react';
import { CartItem, ServicePrices } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Sparkles } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  servicePrices: ServicePrices;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  servicePrices
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  // Calculate cart total
  const calculateItemPrice = (item: CartItem) => {
    let price = item.heightPrice;
    if (item.addons.forgedStand) price += servicePrices.standPrice;
    if (item.addons.warmLedLights) price += servicePrices.garlandPrice;
    if (item.addons.designerDecor) price += servicePrices.designerDecorPrice;
    if (item.addons.butlerInstallation) price += servicePrices.installationPrice;
    if (item.addons.postHolidayPickup) price += servicePrices.januaryPickupPrice;
    if (item.addons.removalBag) price += servicePrices.removalBagPrice;
    return price * item.quantity;
  };

  const rawSubtotal = cart.reduce((acc, item) => acc + calculateItemPrice(item), 0);
  const discountAmount = promoApplied ? Math.round(rawSubtotal * 0.1) : 0;
  const finalTotal = rawSubtotal - discountAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'VIP2026' || promoCode.trim().toUpperCase() === 'MAISON' || promoCode.trim().toUpperCase() === 'ХВОЯ') {
      setPromoApplied(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md">
      <div className="bg-[#08140e] border-l border-[#c5a059]/30 w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl text-[#f7f5f0] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#c5a059]/20">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#c5a059]" />
            <h3 className="text-xl font-bold text-[#f7f5f0]">
              Ваша Корзина
            </h3>
            <span className="text-xs bg-[#c5a059]/20 px-2 py-0.5 rounded-full text-[#e2d1a6] font-mono">
              {cart.reduce((a, b) => a + b.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#132d20] text-[#e2d1a6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart items list */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-[#c5a059]/40 mx-auto" />
              <p className="text-[#c2cbbe] text-sm">Ваша корзина пока пуста</p>
              <p className="text-xs text-[#a3b1a8] font-normal">
                Выберите датскую ель или украшения в каталоге
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = calculateItemPrice(item);

              return (
                <div
                  key={item.id}
                  className="bg-[#0d2218] p-4 rounded-xl border border-[#c5a059]/20 space-y-3 relative group"
                >
                  <div className="flex gap-3">
                    <img
                      src={item.tree.image}
                      alt={item.tree.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-lg border border-[#c5a059]/30 flex-shrink-0"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-[#f7f5f0] leading-snug">
                          {item.tree.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#c5a059]/50 hover:text-rose-400 transition-colors cursor-pointer ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {item.selectedHeightMeters > 0 && (
                        <div className="text-[11px] text-[#c5a059] font-mono">
                          Высота: {item.selectedHeightMeters}м
                        </div>
                      )}

                      {/* Included Addons Summary */}
                      <div className="text-[10px] text-[#c2cbbe] space-y-0.5 pt-1">
                        {item.addons.forgedStand && <div>• Подставка (+{servicePrices.standPrice.toLocaleString()}₽)</div>}
                        {item.addons.warmLedLights && <div>• Гирлянда (+{servicePrices.garlandPrice.toLocaleString()}₽)</div>}
                        {item.addons.designerDecor && <div>• Авторский декор (+{servicePrices.designerDecorPrice.toLocaleString()}₽)</div>}
                        {item.addons.butlerInstallation && <div>• Монтаж дворецким (+{servicePrices.installationPrice.toLocaleString()}₽)</div>}
                        {item.addons.postHolidayPickup && <div>• Вывоз в январе (+{servicePrices.januaryPickupPrice.toLocaleString()}₽)</div>}
                        {item.addons.removalBag && <div>• Защитный мешок (+{servicePrices.removalBagPrice.toLocaleString()}₽)</div>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#c5a059]/15">
                    <div className="flex items-center gap-2 bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-2 py-1 text-xs">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-[#e2d1a6] font-bold hover:text-[#f7f5f0] px-1"
                      >
                        -
                      </button>
                      <span className="font-mono text-[#f7f5f0] font-bold px-1">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-[#e2d1a6] font-bold hover:text-[#f7f5f0] px-1"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-sm font-bold text-[#e2d1a6]">
                      {itemTotal.toLocaleString()} ₽
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Promo code form */}
        {cart.length > 0 && (
          <div className="py-3 border-t border-[#c5a059]/20">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Промокод (VIP2026 / ХВОЯ)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-[#0d2218] border border-[#c5a059]/30 rounded-xl px-3 py-2 pl-8 text-xs text-[#f7f5f0] uppercase focus:outline-none focus:border-[#e2d1a6]"
                />
                <Tag className="w-3.5 h-3.5 text-[#c5a059]/60 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
              <button
                type="submit"
                className="px-3 py-2 bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] rounded-xl text-xs hover:bg-[#1b3e2c] transition-all cursor-pointer"
              >
                ОК
              </button>
            </form>
            {promoApplied && (
              <div className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Применена дворянская скидка 10%
              </div>
            )}
          </div>
        )}

        {/* Total & Checkout */}
        {cart.length > 0 && (
          <div className="pt-4 border-t border-[#c5a059]/20 space-y-4">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#c2cbbe]">
                <span>Сумма заказа:</span>
                <span className="font-mono">{rawSubtotal.toLocaleString()} ₽</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span>Скидка (10%):</span>
                  <span className="font-mono">-{discountAmount.toLocaleString()} ₽</span>
                </div>
              )}
              <div className="flex justify-between text-[#c2cbbe]">
                <span>Бережная Доставка:</span>
                <span className="font-mono text-emerald-400">
                  {servicePrices.deliveryPrice > 0 ? `${servicePrices.deliveryPrice.toLocaleString()} ₽` : 'Бесплатно'}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#e2d1a6] pt-2 border-t border-[#c5a059]/15">
                <span>Итого к оплате:</span>
                <span>{(finalTotal + servicePrices.deliveryPrice).toLocaleString()} ₽</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Перейти к оформлению</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
