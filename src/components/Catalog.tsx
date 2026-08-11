import React, { useState, useMemo } from 'react';
import { ChristmasTree } from '../types';
import { Sparkles, Eye, ShoppingBag, Filter, RefreshCw, Award } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';

interface CatalogProps {
  trees: ChristmasTree[];
  onOpenDetailModal: (tree: ChristmasTree) => void;
  onAddToCart: (tree: ChristmasTree, heightMeters: number) => void;
}

export const Catalog: React.FC<CatalogProps> = ({
  trees,
  onOpenDetailModal,
  onAddToCart
}) => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedHeights, setSelectedHeights] = useState<Record<string, number>>({});

  // Tree Type Filter Tabs
  const treeTypes = [
    { id: 'all', label: 'Все сорта (6)' },
    { id: 'nordmann', label: 'Пихты Нордмана' },
    { id: 'snow', label: 'Заснеженные' },
    { id: 'spruce', label: 'Голубые Ели' },
    { id: 'fraser', label: 'Пихты Фразера' },
    { id: 'potted', label: 'Живые в кадке VIP' }
  ];

  // Filtered Trees Calculation
  const filteredTrees = useMemo(() => {
    return trees.filter((tree) => {
      const matchesType = selectedType === 'all' || tree.type === selectedType;
      const matchesGrade = selectedGrade === 'all' || tree.grade === selectedGrade;
      const matchesSearch =
        searchQuery.trim() === '' ||
        tree.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tree.latinName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tree.origin.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesType && matchesGrade && matchesSearch;
    });
  }, [trees, selectedType, selectedGrade, searchQuery]);

  // Handle Height Selection per tree
  const getSelectedHeightForTree = (tree: ChristmasTree) => {
    return selectedHeights[tree.id] ?? tree.heightOptions[0].heightMeters;
  };

  const setTreeHeight = (treeId: string, height: number) => {
    setSelectedHeights((prev) => ({ ...prev, [treeId]: height }));
  };

  return (
    <section id="catalog" className="py-20 bg-paper-dark text-[#f7f5f0] relative overflow-hidden">
      {/* Animated 2D Translucent Diagonal Stripes Layer */}
      <div className="bg-diagonal-stripes-animated pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs tracking-wide uppercase mb-4">
            <Award className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Коллекция Хвойных Деревьев 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f5f0] mb-4 tracking-tight">
            Каталог Королевских Елей
          </h2>
          <p className="text-[#c2cbbe] text-base sm:text-lg font-normal leading-relaxed">
            Каждое дерево отбирается вручную персональным дендрологом в королевских питомниках Дании, Баварии и Австрии.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-paper-card border border-[#c5a059]/25 rounded-2xl p-4 sm:p-6 mb-12 shadow-2xl space-y-4">
          {/* Top Row: Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#c5a059]/15">
            {treeTypes.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedType === tab.id
                    ? 'bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold shadow-lg shadow-[#c5a059]/15'
                    : 'bg-[#08140e] text-[#c2cbbe] hover:text-[#f7f5f0] hover:bg-[#132d20] border border-[#c5a059]/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bottom Row: Search & Grade Filter */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-2">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="Поиск по названию или питомнику..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 pl-10 text-xs sm:text-sm text-[#f7f5f0] placeholder-[#a3b1a8]/60 focus:outline-none focus:border-[#e2d1a6]"
              />
              <Filter className="w-4 h-4 text-[#c5a059]/70 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-xs text-[#a3b1a8] font-mono">Класс:</span>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-3 py-2 text-xs text-[#e2d1a6] focus:outline-none focus:border-[#e2d1a6] cursor-pointer"
              >
                <option value="all">Все классы (Imperial/Grand/Gold)</option>
                <option value="Imperial Royal">Imperial Royal Class</option>
                <option value="Gold Edition">Gold Edition</option>
                <option value="Grand Select">Grand Select</option>
              </select>

              {(selectedType !== 'all' || selectedGrade !== 'all' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setSelectedType('all');
                    setSelectedGrade('all');
                    setSearchQuery('');
                  }}
                  className="p-2 text-[#c5a059] hover:text-[#e2d1a6] transition-colors"
                  title="Сбросить фильтры"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrees.map((tree) => {
            const currentHeight = getSelectedHeightForTree(tree);
            const currentOption =
              tree.heightOptions.find((opt) => opt.heightMeters === currentHeight) || tree.heightOptions[0];

            return (
              <div
                key={tree.id}
                className="bg-paper-card rounded-2xl border border-[#c5a059]/30 overflow-hidden shadow-2xl luxury-card-glow flex flex-col group relative"
              >
                  {/* Image Carousel Container */}
                  <div className="p-3 bg-black/40">
                    <ImageCarousel
                      images={tree.images && tree.images.length > 0 ? tree.images : [tree.image]}
                      title={tree.name}
                      badgeText={tree.grade}
                      imageAspectRatio="h-72"
                    />
                  </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-xs text-[#c5a059] font-mono uppercase tracking-wider mb-1">
                      {tree.origin}
                    </div>
                    <h3 className="text-xl font-bold text-[#f7f5f0] group-hover:text-[#e2d1a6] transition-colors leading-snug">
                      {tree.name}
                    </h3>
                    <p className="text-xs italic text-[#a3b1a8] mt-0.5">
                      {tree.latinName}
                    </p>

                    <p className="text-xs text-[#c2cbbe] line-clamp-2 font-normal mt-3 leading-relaxed">
                      {tree.description}
                    </p>
                  </div>

                  {/* Height Selector Buttons */}
                  <div className="space-y-2 pt-2 border-t border-[#c5a059]/15">
                    <div className="flex justify-between items-center text-xs text-[#e2d1a6] font-mono">
                      <span>Выберите высоту:</span>
                      <span className="text-[#c5a059] font-bold">
                        {currentOption.heightMeters} м
                        {!currentOption.inStock && (
                          <span className="ml-2 text-rose-400 font-normal text-[10px] bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-500/30">
                            Нет в наличии
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tree.heightOptions.map((opt) => {
                        const isSelected = opt.heightMeters === currentHeight;
                        const isOutOfStock = !opt.inStock;
                        return (
                          <button
                            key={opt.heightMeters}
                            onClick={() => setTreeHeight(tree.id, opt.heightMeters)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer relative ${
                              isSelected
                                ? isOutOfStock
                                  ? 'bg-rose-900/60 text-rose-200 font-bold border border-rose-500'
                                  : 'bg-[#e2d1a6] text-[#08140e] font-bold shadow-md'
                                : isOutOfStock
                                  ? 'bg-rose-950/30 text-rose-400/70 border border-rose-900/40 line-through'
                                  : 'bg-[#08140e] text-[#c2cbbe] border border-[#c5a059]/20 hover:border-[#c5a059]/50'
                            }`}
                          >
                            {opt.heightMeters}м
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-3 border-t border-[#c5a059]/15 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] text-[#a3b1a8] uppercase tracking-wider flex items-center gap-1.5">
                        <span>Специальная цена</span>
                        <span className="bg-rose-950/90 text-rose-300 border border-rose-500/50 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">
                          -20%
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <div className="text-2xl font-bold text-[#fdf0cd] gold-shimmer-text">
                          {Math.round(currentOption.priceRub * 0.8).toLocaleString()} <span className="text-sm font-normal text-[#e2d1a6]">₽</span>
                        </div>
                        <div className="red-ribbon-strike text-xs font-mono">
                          {currentOption.priceRub.toLocaleString()} ₽
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenDetailModal(tree)}
                        className="p-3 rounded-xl bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:border-[#e2d1a6] hover:bg-[#132d20] transition-all cursor-pointer"
                        title="Подробная спецификация и комплектация"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      {currentOption.inStock ? (
                        <button
                          onClick={() => onAddToCart(tree, currentHeight)}
                          className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-110 hover:scale-105 transition-all shadow-lg shadow-[#c5a059]/20 flex items-center gap-1.5 cursor-pointer luxury-shimmer-effect"
                        >
                          <ShoppingBag className="w-4 h-4 text-[#08140e]" />
                          <span>В корзину</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="py-3 px-4 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 font-semibold text-xs opacity-70 cursor-not-allowed flex items-center gap-1.5"
                        >
                          <span>Нет в наличии</span>
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {filteredTrees.length === 0 && (
          <div className="text-center py-16 bg-paper-card rounded-2xl border border-[#c5a059]/25 p-8">
            <p className="text-[#c2cbbe] text-lg">По выбранным параметрам елок не найдено.</p>
            <button
              onClick={() => {
                setSelectedType('all');
                setSelectedGrade('all');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs hover:bg-[#1b3e2c] transition-all"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
