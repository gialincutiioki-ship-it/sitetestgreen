import React, { useState } from 'react';
import { X, Sparkles, Calendar, Phone, CheckCircle, User, MapPin } from 'lucide-react';

interface DesignerConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConsultationSubmitted?: (data: { name: string; phone: string; address: string; notes: string }) => void;
}

export const DesignerConsultationModal: React.FC<DesignerConsultationModalProps> = ({
  isOpen,
  onClose,
  onConsultationSubmitted
}) => {
  if (!isOpen) return null;

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    messenger: 'telegram',
    address: '',
    preferredDate: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onConsultationSubmitted) {
      onConsultationSubmitted(formData);
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-paper-card border border-[#c5a059]/30 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-[#f7f5f0] my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:text-[#f7f5f0] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#f7f5f0]">
                Вызов Дизайнера на Дом
              </h3>
              <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed">
                Персональный дизайнер-декоратор приедет к вам с тестерами живой хвои, образцами текстиля и декор-каталогом 2026.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[#c5a059] font-mono mb-1">Ваше Имя / Как обращаться:</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Александр Владимирович"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 pl-10 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                  <User className="w-4 h-4 text-[#c5a059]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-[#c5a059] font-mono mb-1">Телефон / WhatsApp / Telegram:</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 pl-10 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                  <Phone className="w-4 h-4 text-[#c5a059]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-[#c5a059] font-mono mb-1">Район / Адрес резиденции:</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Рублёво-Успенское шоссе, КП Барвиха"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 pl-10 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                  <MapPin className="w-4 h-4 text-[#c5a059]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-[#c5a059] font-mono mb-1">Удобная дата визита:</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 pl-10 text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />
                  <Calendar className="w-4 h-4 text-[#c5a059]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 cursor-pointer"
            >
              Забронировать Визит Стилиста
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 mx-auto animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#f7f5f0]">
              Заявка Принята
            </h3>
            <p className="text-xs text-[#c2cbbe] leading-relaxed font-normal">
              Ваш персональный консьерж свяжется с вами в течение 10 минут для подтверждения времени визита шеф-декоратора.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs hover:bg-[#1b3e2c] transition-all cursor-pointer"
            >
              Закрыть окно
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
