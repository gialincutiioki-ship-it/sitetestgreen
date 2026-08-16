import React, { useState } from 'react';
import { ChristmasTree, CartAddons, ServicePrices } from '../types';
import { X, Check, ShoppingBag } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';

interface TreeDetailModalProps {
  tree: ChristmasTree | null;
  onClose: () => void;
  onAddToCartWithAddons: (tree: ChristmasTree, heightMeters: number, addons: CartAddons) => void;
  servicePrices: ServicePrices;
}

export const TreeDetailModal: React.FC<TreeDetailModalProps> = ({
  tree,
  onClose,
  onAddToCartWithAddons,
  servicePrices
}) => {
  if (!tree) return null;

  const gallery = tree.images && tree.images.length > 0 ? tree.images : [tree.image];

  const [selectedHeight, setSelectedHeight] = useState<number>(tree.heightOptions[0].heightMeters);
  const [addons, setAddons] = useState<CartAddons>({
    forgedStand: true,
    warmLedLights: false,
    designerDecor: false,
    butlerInstallation: true,
    postHolidayPickup: false,
    removalBag: false
  });

  const selectedOpt = tree.heightOptions.find((o) => o.heightMeters === selectedHeight) || tree.heightOptions[0];

  // Calculate total price with dynamic editable service prices and 20% tree discount
  const addonPrices = {
    forgedStand: addons.forgedStand ? servicePrices.standPrice : 0,
    warmLedLights: addons.warmLedLights ? servicePrices.garlandPrice : 0,
    designerDecor: addons.designerDecor ? servicePrices.designerDecorPrice : 0,
    butlerInstallation: addons.butlerInstallation ? servicePrices.installationPrice : 0,
    postHolidayPickup: addons.postHolidayPickup ? servicePrices.januaryPickupPrice : 0,
    removalBag: addons.removalBag ? servicePrices.removalBagPrice : 0
  };

  const discountedTreePrice = Math.round(selectedOpt.priceRub * 0.8);
  const addonsTotal = Object.values(addonPrices).reduce((a, b) => a + b, 0);
  const totalDiscountedPrice = discountedTreePrice + addonsTotal;
  const originalTotalPrice = selectedOpt.priceRub + addonsTotal;

  const toggleAddon = (key: keyof CartAddons) => {
    setAddons((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-paper-card border border-[#c5a059]/30 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-[#f7f5f0] my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#08140e]/80 border border-[#c5a059]/30 text-[#e2d1a6] hover:text-[#f7f5f0] hover:bg-[#132d20] transition-all z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column Image & Carousel */}
          <div className="lg:col-span-5 bg-black/40 p-6 flex flex-col justify-between">
            <ImageCarousel
              images={gallery}
              title={tree.name}
              badgeText={tree.grade}
              imageAspectRatio="h-72 sm:h-96"
            />

            <div className="bg-[#08140e]/90 backdrop-blur-md p-3 rounded-xl border border-[#c5a059]/20 text-xs space-y-1 font-mono mt-4">
              <div className="flex justify-between text-[#e2d1a6]">
                <span>Аромат хвои:</span>
                <div className="flex text-[#c5a059]">
                  {'★'.repeat(tree.fragranceRating)}
                  {'☆'.repeat(5 - tree.fragranceRating)}
                </div>
              </div>
              <div className="flex justify-between text-[#e2d1a6]">
                <span>Стойкость иголок:</span>
                <span className="font-bold text-emerald-300">{tree.needleDurabilityDays} дней</span>
              </div>
              <div className="flex justify-between text-[#e2d1a6]">
                <span>Заповедный Питомник:</span>
                <span className="text-[#a3b1a8] text-right">{tree.origin}</span>
              </div>
            </div>
          </div>

          {/* Right Column Specifications & Addons Picker */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs text-[#c5a059] font-mono uppercase tracking-wider mb-1">
                Спецификация Дворянской Комплектации
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f7f5f0]">
                {tree.name}
              </h2>
              <p className="text-xs italic text-[#a3b1a8] mt-0.5">
                {tree.latinName}
              </p>
              <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed mt-3">
                {tree.description}
              </p>
            </div>

            {/* Characteristics Pills */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-[#c5a059] tracking-wider">
                Особенности сорта:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#c2cbbe]">
                {tree.characteristics.map((char, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#08140e] p-2 rounded-lg border border-[#c5a059]/20">
                    <Check className="w-3.5 h-3.5 text-[#c5a059] flex-shrink-0" />
                    <span className="text-[11px]">{char}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Height Picker */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#c5a059] uppercase tracking-wider">Высота дерева:</span>
                <span className="text-[#e2d1a6] font-bold flex items-center gap-2">
                  {selectedOpt.heightMeters}м (Рекомендуемый потолок: {selectedOpt.recommendedRoomHeight})
                  {!selectedOpt.inStock && (
                    <span className="text-rose-400 font-normal text-[10px] bg-rose-950/60 px-2 py-0.5 rounded border border-rose-500/30">
                      Нет в наличии
                    </span>
                  )}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {tree.heightOptions.map((opt) => {
                  const isSelected = selectedHeight === opt.heightMeters;
                  const isOutOfStock = !opt.inStock;
                  return (
                    <button
                      key={opt.heightMeters}
                      onClick={() => setSelectedHeight(opt.heightMeters)}
                      className={`py-2 px-2 rounded-xl text-xs transition-all cursor-pointer text-center ${
                        isSelected
                          ? isOutOfStock
                            ? 'bg-rose-900/60 text-rose-200 border border-rose-500 font-bold'
                            : 'bg-[#e2d1a6] text-[#08140e] font-bold shadow-md'
                          : isOutOfStock
                            ? 'bg-rose-950/30 text-rose-400/70 border border-rose-900/40 line-through'
                            : 'bg-[#08140e] border border-[#c5a059]/20 text-[#c2cbbe] hover:border-[#c5a059]/40'
                      }`}
                    >
                      <div>{opt.heightMeters}м</div>
                      <div className="text-[9px] opacity-80 mt-0.5">{opt.priceRub / 1000}k</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* VIP Addons Toggles */}
            <div className="space-y-3 pt-2 border-t border-[#c5a059]/15">
              <span className="text-xs font-mono uppercase text-[#c5a059] tracking-wider block">
                Сопутствующие Опции & Услуги:
              </span>
              <div className="space-y-2 text-xs">
                {[
                  { key: 'forgedStand', label: 'Кованая гидро-подставка «Хвойный Двор»', price: `+${servicePrices.standPrice.toLocaleString()} ₽` },
                  { key: 'warmLedLights', label: 'Профессиональная гирлянда Micro-LED (1000 огней + монтаж)', price: `+${servicePrices.garlandPrice.toLocaleString()} ₽` },
                  { key: 'designerDecor', label: 'Авторский декор под ключ от декоратора', price: `+${servicePrices.designerDecorPrice.toLocaleString()} ₽` },
                  { key: 'butlerInstallation', label: 'Бесшумный монтаж мастером по уровню', price: `+${servicePrices.installationPrice.toLocaleString()} ₽` },
                  { key: 'postHolidayPickup', label: 'Эко-демонтаж и утилизация в январе', price: `+${servicePrices.januaryPickupPrice.toLocaleString()} ₽` },
                  { key: 'removalBag', label: 'Защитный хлопковый мешок для чистого демонтажа', price: `+${servicePrices.removalBagPrice.toLocaleString()} ₽` }
                ].map((item) => {
                  const isChecked = addons[item.key as keyof CartAddons];
                  return (
                    <label
                      key={item.key}
                      onClick={() => toggleAddon(item.key as keyof CartAddons)}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-[#132d20] border-[#e2d1a6] text-[#f7f5f0] font-medium'
                          : 'bg-[#08140e] border-[#c5a059]/20 text-[#c2cbbe] hover:border-[#c5a059]/40'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] border ${isChecked ? 'bg-[#d4af37] border-[#d4af37] text-[#08140e] font-bold' : 'border-[#c5a059]/40'}`}>
                          {isChecked && '✓'}
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <span className="font-mono text-[#e2d1a6] font-bold ml-2">{item.price}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Footer Summary & Add Button */}
            <div className="pt-4 border-t border-[#c5a059]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-[#a3b1a8] uppercase font-mono flex items-center gap-2">
                  <span>Итоговая стоимость комплекта:</span>
                  <span className="bg-rose-950/90 text-rose-300 border border-rose-500/50 text-[10px] font-bold px-1.5 py-0.2 rounded font-mono">
                    Скидка 20%
                  </span>
                </div>
                <div className="flex items-baseline gap-3 mt-1">
                  <div className="text-3xl font-bold text-[#fdf0cd] gold-shimmer-text">
                    {totalDiscountedPrice.toLocaleString()} <span className="text-base font-normal text-[#e2d1a6]">₽</span>
                  </div>
                  <div className="red-ribbon-strike text-sm font-mono">
                    {originalTotalPrice.toLocaleString()} ₽
                  </div>
                </div>
              </div>

              {selectedOpt.inStock ? (
                <button
                  onClick={() => {
                    onAddToCartWithAddons(tree, selectedHeight, addons);
                    onClose();
                  }}
                  className="w-full sm:w-auto py-4 px-8 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Добавить в Корзину</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full sm:w-auto py-4 px-8 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 font-semibold text-sm opacity-70 cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <span>Размер не доступен</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

