import React, { useState } from 'react';
import { CartItem, VIPOrderForm, DeliveryTimeSlot, ResidenceType, ServicePrices } from '../types';
import { X, CheckCircle, ShieldCheck, Sparkles, Truck, CreditCard, FileText, Download } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
  servicePrices: ServicePrices;
  onOrderSubmitted?: (orderData: { form: VIPOrderForm; orderId: string; cart: CartItem[]; total: number }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onClearCart,
  servicePrices,
  onOrderSubmitted
}) => {
  if (!isOpen) return null;

  const [orderComplete, setOrderComplete] = useState(false);
  const [orderPassId, setOrderPassId] = useState('');

  const [form, setForm] = useState<VIPOrderForm>({
    fullName: '',
    phone: '',
    messenger: 'telegram',
    residenceType: 'Загородная усадьба / Особняк',
    city: 'Москва и Московская область',
    address: '',
    ceilingHeightMeters: 3.2,
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    deliveryTimeSlot: 'Дневной ВИП-слот (12:00 - 17:00)',
    needsFloorProtection: true,
    wantsChampagneGreeting: true,
    specialInstructions: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'card_on_delivery' | 'invoice' | 'concierge_chat' | 'cash'>('card_on_delivery');

  // Calculate total with servicePrices
  const itemsSubtotal = cart.reduce((acc, item) => {
    let p = item.heightPrice;
    if (item.addons.forgedStand) p += servicePrices.standPrice;
    if (item.addons.warmLedLights) p += servicePrices.garlandPrice;
    if (item.addons.designerDecor) p += servicePrices.designerDecorPrice;
    if (item.addons.butlerInstallation) p += servicePrices.installationPrice;
    if (item.addons.postHolidayPickup) p += servicePrices.januaryPickupPrice;
    if (item.addons.removalBag) p += servicePrices.removalBagPrice;
    return acc + p * item.quantity;
  }, 0);

  const rawTotal = itemsSubtotal + servicePrices.deliveryPrice;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `ХД-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPassId(generatedId);
    if (onOrderSubmitted) {
      onOrderSubmitted({ form, orderId: generatedId, cart, total: rawTotal });
    }
    setOrderComplete(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-paper-card border border-[#c5a059]/30 rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-[#f7f5f0] my-6 p-6 sm:p-10">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:text-[#f7f5f0] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!orderComplete ? (
          <form onSubmit={handleSubmitOrder} className="space-y-8">
            <div className="text-center space-y-2 border-b border-[#c5a059]/20 pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30 text-[#e2d1a6] text-xs tracking-wide uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Безопасное Оформление Заказа</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#f7f5f0]">
                VIP Доставка & Персональный Дворецкий
              </h2>
              <p className="text-xs text-[#c2cbbe] font-normal max-w-lg mx-auto">
                Укажите параметры резиденции и пропускные данные. Персональный менеджер свяжется с вами для согласования логистики.
              </p>
            </div>

            {/* Order Summary Pill */}
            <div className="bg-[#08140e] p-4 rounded-2xl border border-[#c5a059]/20 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div>
                <span className="text-[#a3b1a8] block">Позиций в заказе:</span>
                <span className="font-bold text-[#f7f5f0] text-sm">{cart.length} наимен.</span>
              </div>
              <div>
                <span className="text-[#a3b1a8] block">Итого к оплате:</span>
                <span className="font-bold text-[#e2d1a6] text-lg">{rawTotal.toLocaleString()} ₽</span>
              </div>
              <div className="text-emerald-400 font-mono text-[11px] bg-[#0d2a1d] px-3 py-1.5 rounded-xl border border-emerald-500/30 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> VIP Транспорт Включен
              </div>
            </div>

            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#e2d1a6] uppercase tracking-wider border-b border-[#c5a059]/15 pb-2">
                1. Контактные Данные Клиента
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#c2cbbe] mb-1 font-mono">ФИО Клиента:</label>
                  <input
                    type="text"
                    required
                    placeholder="Граф Александр Воронцов"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                </div>
                <div>
                  <label className="block text-[#c2cbbe] mb-1 font-mono">Контактный Телефон:</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 777-88-99"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                </div>
              </div>
            </div>

            {/* Address & Residence Specs */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#e2d1a6] uppercase tracking-wider border-b border-[#c5a059]/15 pb-2">
                2. Адрес Резиденции & Логистика
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-[#c2cbbe] mb-1 font-mono">Тип Объекта:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      'Загородная усадьба / Особняк',
                      'Пентхаус / Апартаменты',
                      'Офис / Представительство',
                      'Ресторан / Клуб'
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, residenceType: type as ResidenceType })}
                        className={`p-2.5 rounded-xl border text-[11px] transition-all text-center cursor-pointer ${
                          form.residenceType === type
                            ? 'bg-[#132d20] border-[#e2d1a6] text-[#f7f5f0] font-semibold'
                            : 'bg-[#08140e] border-[#c5a059]/20 text-[#c2cbbe]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#c2cbbe] mb-1 font-mono">Адрес и пропускная система (КПП):</label>
                  <input
                    type="text"
                    required
                    placeholder="Московская обл., КП Жуковка-2, д. 14 (Пропуск заказан)"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                </div>

                <div>
                  <label className="block text-[#c2cbbe] mb-1 font-mono">Дата Доставки:</label>
                  <input
                    type="date"
                    required
                    value={form.deliveryDate}
                    onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                </div>

                <div>
                  <label className="block text-[#c2cbbe] mb-1 font-mono">Временной Слот:</label>
                  <select
                    value={form.deliveryTimeSlot}
                    onChange={(e) => setForm({ ...form, deliveryTimeSlot: e.target.value as DeliveryTimeSlot })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6] cursor-pointer"
                  >
                    <option value="Утренний дворецкий (08:00 - 12:00)">Утренний дворецкий (08:00 - 12:00)</option>
                    <option value="Дневной ВИП-слот (12:00 - 17:00)">Дневной ВИП-слот (12:00 - 17:00)</option>
                    <option value="Вечерний премиум (17:00 - 22:00)">Вечерний премиум (17:00 - 22:00)</option>
                    <option value="Бесшумная ночная установка (22:00 - 06:00)">Бесшумная ночная установка (22:00 - 06:00)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#e2d1a6] uppercase tracking-wider border-b border-[#c5a059]/15 pb-2">
                3. Способ Оплаты
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { id: 'card_on_delivery', label: 'Оплата картой / QR при приемке у дворецкого', icon: CreditCard },
                  { id: 'invoice', label: 'Безналичный расчет для юр. лиц (Счет с НДС)', icon: FileText },
                  { id: 'concierge_chat', label: 'Через персонального консьержа в Telegram', icon: Sparkles },
                  { id: 'cash', label: 'Наличные в фирменном конверте дворецкому', icon: ShieldCheck }
                ].map((pay) => {
                  const PayIcon = pay.icon;
                  const isSel = paymentMethod === pay.id;
                  return (
                    <button
                      key={pay.id}
                      type="button"
                      onClick={() => setPaymentMethod(pay.id as any)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                        isSel
                          ? 'bg-[#132d20] border-[#e2d1a6] text-[#f7f5f0] font-semibold'
                          : 'bg-[#08140e] border-[#c5a059]/20 text-[#c2cbbe]'
                      }`}
                    >
                      <PayIcon className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                      <span>{pay.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-5 px-8 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-base hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Подтвердить и Заказать Дворецкого ({rawTotal.toLocaleString()} ₽)</span>
            </button>
          </form>
        ) : (
          /* VIP Order Pass Printable / Shareable Card */
          <div className="py-6 space-y-8 text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400/60 flex items-center justify-center text-emerald-300 mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block mb-1">
                Статус: Заказ Подтвержден & Забронирован
              </span>
              <h2 className="text-3xl font-bold text-[#f7f5f0]">
                Паспорт VIP Заказа №{orderPassId}
              </h2>
              <p className="text-xs text-[#c2cbbe] max-w-md mx-auto mt-2 font-normal">
                Благодарим за выбор Торгового Дома «Хвойный Двор». Ваш персональный мастер назначит индивидуальную доставку.
              </p>
            </div>

            {/* Pass Summary Details */}
            <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-6 text-left text-xs space-y-3 font-mono">
              <div className="flex justify-between border-b border-[#c5a059]/15 pb-2">
                <span className="text-[#a3b1a8]">Заказчик:</span>
                <span className="text-[#f7f5f0] font-bold">{form.fullName || 'Вип Клиент'}</span>
              </div>
              <div className="flex justify-between border-b border-[#c5a059]/15 pb-2">
                <span className="text-[#a3b1a8]">Адрес доставки:</span>
                <span className="text-[#f7f5f0] text-right">{form.address || 'Москва, Особняк'}</span>
              </div>
              <div className="flex justify-between border-b border-[#c5a059]/15 pb-2">
                <span className="text-[#a3b1a8]">Дата и Слот:</span>
                <span className="text-[#e2d1a6] font-bold">{form.deliveryDate} ({form.deliveryTimeSlot})</span>
              </div>
              <div className="flex justify-between border-b border-[#c5a059]/15 pb-2">
                <span className="text-[#a3b1a8]">Дворецкий-Такелажник:</span>
                <span className="text-emerald-400 font-bold">Эдвард де Врис (Команда №1)</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[#a3b1a8]">Итоговая сумма:</span>
                <span className="text-[#e2d1a6] text-sm font-bold">{rawTotal.toLocaleString()} ₽</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  alert('Паспорт заказа сохранен в вашем календаре и отправлен консьержу.');
                }}
                className="py-3 px-6 rounded-xl bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs hover:bg-[#1b3e2c] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Скачать Электронный Чек</span>
              </button>

              <button
                onClick={onClose}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-xs hover:brightness-105 transition-all cursor-pointer"
              >
                Вернуться на Главную
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
