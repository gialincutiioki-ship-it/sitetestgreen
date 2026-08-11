import React, { useState } from 'react';
import { ChristmasTree } from '../types';
import { Ruler, Sparkles, Check, ArrowRight, Home, ShieldCheck } from 'lucide-react';

interface CeilingVisualizerProps {
  trees: ChristmasTree[];
  onSelectTreeAndHeight: (tree: ChristmasTree, heightMeters: number) => void;
}

export const CeilingVisualizer: React.FC<CeilingVisualizerProps> = ({
  trees,
  onSelectTreeAndHeight
}) => {
  const [selectedTreeId, setSelectedTreeId] = useState<string>('nordmann-royal');
  const [ceilingHeight, setCeilingHeight] = useState<number>(3.2); // meters
  const [selectedHeightIndex, setSelectedHeightIndex] = useState<number>(2); // default height option

  const activeTree = trees.find((t) => t.id === selectedTreeId) || trees[0];
  const currentHeightOption = activeTree.heightOptions[selectedHeightIndex] || activeTree.heightOptions[0];
  const treeHeightMeters = currentHeightOption.heightMeters;

  // Gap between top of tree and ceiling in meters
  const gapMeters = ceilingHeight - treeHeightMeters;
  const isFits = gapMeters >= 0.35; // At least 35cm for topper/star and breathing space
  const isTooTall = gapMeters < 0.15;

  const treeScaleInRoom = (treeHeightMeters / ceilingHeight) * 100;

  return (
    <section id="visualizer" className="py-20 bg-paper-dark text-[#f7f5f0] relative overflow-hidden border-y border-[#c5a059]/20">
      {/* Animated 2D Translucent Diagonal Stripes Layer */}
      <div className="bg-diagonal-stripes-animated pointer-events-none z-0" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c5a059]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs uppercase tracking-wide mb-4">
            <Ruler className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Интерактивный Примерщик Высоты</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f5f0] mb-4 tracking-tight">
            Примерка Ёлки под Ваш Потолок
          </h2>
          <p className="text-[#c2cbbe] text-base sm:text-lg font-normal leading-relaxed">
            Подберите идеально пропорциональную пихту для гостиной, атриума или загородной резиденции с учетом верхушки и кастомной подставки.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Controls Panel */}
          <div className="bg-[#0d2218]/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#c5a059]/25 shadow-2xl space-y-6">
            {/* Tree Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#c5a059] font-medium mb-2">
                1. Выберите сорт ели
              </label>
              <select
                value={selectedTreeId}
                onChange={(e) => {
                  setSelectedTreeId(e.target.value);
                  setSelectedHeightIndex(0);
                }}
                className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-[#f7f5f0] text-sm focus:outline-none focus:border-[#e2d1a6] focus:ring-1 focus:ring-[#c5a059]/50 cursor-pointer"
              >
                {trees.map((tree) => (
                  <option key={tree.id} value={tree.id}>
                    {tree.name} ({tree.grade})
                  </option>
                ))}
              </select>
            </div>

            {/* Ceiling Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-wider text-[#c5a059] font-medium">
                  2. Высота ваших потолков
                </label>
                <span className="text-lg font-bold text-[#e2d1a6]">
                  {ceilingHeight.toFixed(1)} м
                </span>
              </div>
              <input
                type="range"
                min="2.4"
                max="7.0"
                step="0.1"
                value={ceilingHeight}
                onChange={(e) => setCeilingHeight(parseFloat(e.target.value))}
                className="w-full accent-[#c5a059] bg-[#08140e] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#a3b1a8] mt-1 font-mono">
                <span>2.4 м (Квартира)</span>
                <span>3.5 м (Пентхаус)</span>
                <span>7.0 м (Особняк)</span>
              </div>
            </div>

            {/* Height Options Button Grid */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#c5a059] font-medium mb-3">
                3. Рост дерева в каталоге
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {activeTree.heightOptions.map((opt, idx) => {
                  const active = idx === selectedHeightIndex;
                  return (
                    <button
                      key={opt.heightMeters}
                      onClick={() => setSelectedHeightIndex(idx)}
                      className={`px-3 py-2.5 rounded-xl border text-xs text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1b3e2c] border-[#e2d1a6] text-[#f7f5f0] font-semibold shadow-lg shadow-[#c5a059]/10'
                          : 'bg-[#08140e] border-[#c5a059]/20 text-[#c2cbbe] hover:border-[#c5a059]/50 hover:text-[#f7f5f0]'
                      }`}
                    >
                      <div className="font-bold text-sm text-[#e2d1a6]">{opt.heightMeters} м</div>
                      <div className="text-[10px] text-[#a3b1a8] mt-0.5">{opt.priceRub.toLocaleString()} ₽</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Proportional Assessment Badge */}
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isFits
                  ? 'bg-[#0d2e20]/60 border-emerald-500/40 text-emerald-200'
                  : isTooTall
                  ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  : 'bg-[#292211]/60 border-[#c5a059]/40 text-[#e2d1a6]'
              }`}
            >
              <div className="mt-0.5">
                {isFits ? (
                  <Check className="w-5 h-5 text-emerald-400" />
                ) : (
                  <ShieldCheck className="w-5 h-5 text-[#c5a059]" />
                )}
              </div>
              <div className="text-xs space-y-1">
                <div className="font-semibold uppercase tracking-wide">
                  {isFits
                    ? 'Идеальная пропорция помещения'
                    : isTooTall
                    ? 'Внимание: Минимальный зазор под верхушку'
                    : 'Комфортная посадка'}
                </div>
                <p className="opacity-90 leading-normal">
                  {isFits
                    ? `Зазор до потолка ${gapMeters.toFixed(2)} м — достаточно места для верхушки-звезды и свободной циркуляции воздуха.`
                    : isTooTall
                    ? `Зазор всего ${(gapMeters * 100).toFixed(0)} см. Рекомендуем выбрать высоту меньше или заказать подрезку у дворецкого.`
                    : `Зазор ${(gapMeters * 100).toFixed(0)} см. Подойдет аккуратное навершие.`}
                </p>
              </div>
            </div>

            {/* Action button */}
            <button
              onClick={() => onSelectTreeAndHeight(activeTree, treeHeightMeters)}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-base hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Заказать {activeTree.name} ({treeHeightMeters}м)</span>
              <ArrowRight className="w-4 h-4 ml-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
