import React from 'react';
import { Phone, MapPin, Mail, Sparkles, ShieldCheck, KeyRound } from 'lucide-react';
import { BrandCoatOfArms } from './BrandCoatOfArms';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-[#050e0a] text-[#f7f5f0] border-t border-[#c5a059]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1 Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandCoatOfArms size="custom" showTitle={false} className="w-12 h-12" />
              <div>
                <span className="font-semibold tracking-wider text-lg text-[#f7f5f0] uppercase block">
                  Хвойный Двор
                </span>
                <span className="text-[10px] text-[#c5a059] tracking-widest uppercase">
                  Императорский Салон
                </span>
              </div>
            </div>
            <p className="text-xs text-[#a3b1a8] font-normal leading-relaxed">
              Эксклюзивный импортер королевских датских пихт Нордмана, баварских голубых елей и премиальных хвойных деревьев высшей категории.
            </p>
            <div className="text-[10px] text-[#c5a059] font-mono">
              Официальный поставщик VIP-резиденций и загородных поместий.
            </div>
          </div>

          {/* Col 2 Concierge Contact */}
          <div className="space-y-3 text-xs">
            <h4 className="font-semibold text-[#e2d1a6] uppercase tracking-wider text-sm mb-2">
              VIP Консьерж-Служба
            </h4>
            <div className="flex items-start gap-2 text-[#c2cbbe]">
              <Phone className="w-4 h-4 text-[#c5a059] mt-0.5" />
              <div>
                <a href="tel:+74958880099" className="hover:text-[#e2d1a6] font-mono font-bold block">
                  +7 (495) 888-00-99
                </a>
                <span className="text-[10px] opacity-60">Круглосуточная VIP-линия</span>
              </div>
            </div>
            <div className="flex items-start gap-2 text-[#c2cbbe]">
              <Mail className="w-4 h-4 text-[#c5a059] mt-0.5" />
              <a href="mailto:concierge@maison-de-sapin.ru" className="hover:text-[#e2d1a6] font-mono">
                concierge@maison-de-sapin.ru
              </a>
            </div>
            <div className="flex items-start gap-2 text-[#c2cbbe]">
              <MapPin className="w-4 h-4 text-[#c5a059] mt-0.5" />
              <span>Салон: Рублёво-Успенское ш., д. 85, Жуковка</span>
            </div>
          </div>

          {/* Col 3 Care & Warranties */}
          <div className="space-y-3 text-xs">
            <h4 className="font-semibold text-[#e2d1a6] uppercase tracking-wider text-sm mb-2">
              Правила Ухода & Гарантия
            </h4>
            <ul className="space-y-2 text-[#c2cbbe] font-normal">
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Гарантия свежести хвои до 90 дней
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" /> Минеральный питательный раствор в подарок
              </li>
              <li>• Установка вдали от отопительных приборов</li>
              <li>• Поддержание уровня воды в гидроподставке</li>
            </ul>
          </div>

          {/* Col 4 Guarantee & Security */}
          <div className="space-y-3 text-xs">
            <h4 className="font-semibold text-[#e2d1a6] uppercase tracking-wider text-sm mb-2">
              Приватность & Конфиденциальность
            </h4>
            <p className="text-[#a3b1a8] leading-relaxed font-normal">
              Мы строго соблюдаем протокол конфиденциальности закрытых территорий, охраны резиденций и пропускных систем.
            </p>
            <div className="p-3 bg-[#08140e] rounded-xl border border-[#c5a059]/20 text-[11px] text-[#e2d1a6] font-mono flex items-center justify-between">
              <span>🔒 Закрытый реестр заказов.</span>
              {onOpenAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="text-[#c5a059] hover:text-[#e2d1a6] underline flex items-center gap-1 cursor-pointer"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>Админ-вход</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#c5a059]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#a3b1a8]/60 font-mono gap-4">
          <div>
            © 2026 Maison de Sapin. Все права защищены. Элитный салон датских пихт.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#e2d1a6] transition-colors">Политика конфиденциальности</a>
            <span>•</span>
            <a href="#" className="hover:text-[#e2d1a6] transition-colors">VIP Сертификат Качества</a>
            {onOpenAdmin && (
              <>
                <span>•</span>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-[#e2d1a6] transition-colors text-[#c5a059] cursor-pointer"
                >
                  Панель Администратора
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};
