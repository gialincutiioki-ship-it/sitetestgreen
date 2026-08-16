import React, { useState } from 'react';
import { Truck, ShieldCheck, Clock, UserCheck, Sparkles, CheckCircle, Gift } from 'lucide-react';
import { DeliveryTimeSlot, ResidenceType } from '../types';

interface VipDeliverySectionProps {
  onOpenDesignerConsultation: () => void;
}

export const VipDeliverySection: React.FC<VipDeliverySectionProps> = ({
  onOpenDesignerConsultation
}) => {
  const [selectedResidence, setSelectedResidence] = useState<ResidenceType>('Загородная усадьба / Особняк');
  const [selectedSlot, setSelectedSlot] = useState<DeliveryTimeSlot>('Дневной ВИП-слот (12:00 - 17:00)');
  const [wantsFloorCover, setWantsFloorCover] = useState<boolean>(true);
  const [wantsNightSetup, setWantsNightSetup] = useState<boolean>(false);

  const pillars = [
    {
      icon: Truck,
      title: 'Климатический Спецтранспорт',
      desc: 'Каждое дерево перевозится в закрытом фургоне с поддерживаемой влажностью 80% и температурой +4°C, исключая температурный шок для хвои.'
    },
    {
      icon: UserCheck,
      title: 'Перчатки & Защита Паркета',
      desc: 'Дворецкие доставляют дерево в бахилах, аккуратно застилают паркет или мрамор бархатным защитным полотном, исключая повреждения интерьера.'
    },
    {
      icon: Clock,
      title: 'Бесшумный Ночной Сюрприз',
      desc: 'Возможность установки елки с 22:00 до 06:00. Проснитесь утром с ощущением сказки — идеально украшенная ель уже стоит в вашей гостиной.'
    },
    {
      icon: ShieldCheck,
      title: 'Эко-демонтаж и Вывоз в Январе',
      desc: 'После праздников дворецкий бережно упакует ель в чехол, пылесосит хвоинки специальным бесшумным фильтром и отвезет дерево на переработку.'
    }
  ];

  return (
    <section id="delivery" className="py-24 bg-paper-dark text-[#f7f5f0] relative overflow-hidden border-t border-[#c5a059]/20">
      {/* Animated 2D Translucent Diagonal Stripes Layer */}
      <div className="bg-diagonal-stripes-animated pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs tracking-wide uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>Консьерж-Сервис Премиум Класса</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f5f0] mb-4 tracking-tight">
            VIP-Доставка и Установка Дворецким
          </h2>
          <p className="text-[#c2cbbe] text-base sm:text-lg font-normal leading-relaxed">
            Мы берем на себя полный цикл — от деликатной транспортировки с климат-контролем до лазерной установки и заправки минеральным раствором.
          </p>
        </div>

        {/* 4 Service Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-paper-card p-6 rounded-2xl border border-[#c5a059]/20 shadow-xl hover:border-[#c5a059]/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#132d20] border border-[#c5a059]/30 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <IconComponent className="w-6 h-6 text-[#e2d1a6]" />
                </div>
                <h3 className="text-lg font-bold text-[#f7f5f0] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#c2cbbe] leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* VIP Delivery Calculator & Concierge Booking Box */}
        <div className="bg-paper-card rounded-3xl border border-[#c5a059]/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#c5a059] font-mono text-xs uppercase tracking-wider">
                <Gift className="w-4 h-4 text-[#c5a059]" />
                <span>Индивидуальный Регламент Обслуживания</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f7f5f0] leading-tight">
                Персональный Ввод в Эксплуатацию & Защита Вашего Дома
              </h3>
              <p className="text-[#c2cbbe] text-sm leading-relaxed font-normal">
                Выберите тип резиденции и предпочтительный временной слот. Наша служба сервиса согласует пропуск для спецтранспорта и подготовит весь необходимый инвентарь.
              </p>

              {/* Residence selector */}
              <div className="space-y-2">
                <label className="text-xs text-[#c5a059] font-mono uppercase tracking-wider block">
                  Тип объекта для установки:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    'Загородная усадьба / Особняк',
                    'Пентхаус / Апартаменты',
                    'Офис / Представительство',
                    'Ресторан / Клуб'
                  ].map((res) => (
                    <button
                      key={res}
                      onClick={() => setSelectedResidence(res as ResidenceType)}
                      className={`p-3 rounded-xl border text-xs text-left transition-all cursor-pointer flex items-center justify-between ${
                        selectedResidence === res
                          ? 'bg-[#1b3e2c] border-[#e2d1a6] text-[#f7f5f0] font-semibold shadow-md'
                          : 'bg-[#08140e] border-[#c5a059]/20 text-[#c2cbbe] hover:border-[#c5a059]/40'
                      }`}
                    >
                      <span>{res}</span>
                      {selectedResidence === res && <CheckCircle className="w-4 h-4 text-[#e2d1a6]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slot selector */}
              <div className="space-y-2">
                <label className="text-xs text-[#c5a059] font-mono uppercase tracking-wider block">
                  Премиум Временной Слот:
                </label>
                <select
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value as DeliveryTimeSlot)}
                  className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6] cursor-pointer"
                >
                  <option value="Утренний дворецкий (08:00 - 12:00)">Утренний дворецкий (08:00 - 12:00)</option>
                  <option value="Дневной ВИП-слот (12:00 - 17:00)">Дневной ВИП-слот (12:00 - 17:00)</option>
                  <option value="Вечерний премиум (17:00 - 22:00)">Вечерний премиум (17:00 - 22:00)</option>
                  <option value="Бесшумная ночная установка (22:00 - 06:00)">Бесшумная ночная сюрприз-установка (22:00 - 06:00)</option>
                </select>
              </div>

              {/* Extra checkboxes */}
              <div className="flex flex-wrap gap-4 text-xs text-[#c2cbbe] pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantsFloorCover}
                    onChange={(e) => setWantsFloorCover(e.target.checked)}
                    className="accent-[#c5a059] rounded"
                  />
                  <span>Бархатная защита мрамора/паркета (Включено)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={wantsNightSetup}
                    onChange={(e) => setWantsNightSetup(e.target.checked)}
                    className="accent-[#c5a059] rounded"
                  />
                  <span>Ночной монтаж-сюрприз (+3,500 ₽)</span>
                </label>
              </div>
            </div>

            {/* Right Card Call to Action */}
            <div className="lg:col-span-5 bg-[#08140e] p-6 sm:p-8 rounded-2xl border border-[#c5a059]/30 shadow-2xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-[#f7f5f0]">
                  Выезд Дизайнера на Дом
                </h4>
                <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed">
                  Не уверены в выборе размера или цвета украшений? Наш главный дизайнер-декоратор приедет к вам с живыми ветками-образцами всех сортов и арома-тестерами хвои.
                </p>
                <ul className="text-xs text-[#e2d1a6] space-y-2 font-mono">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Тестирование аромата 5 сортов
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Лазерный замер потолка и лестниц
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Каталог европейского декора 2026
                  </li>
                </ul>
              </div>

              <button
                onClick={onOpenDesignerConsultation}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 text-center cursor-pointer"
              >
                Вызвать Дизайнера с Образцами
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
