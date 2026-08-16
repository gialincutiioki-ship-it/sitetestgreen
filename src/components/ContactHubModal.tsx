import React, { useState, useEffect, useRef } from 'react';
import { ContactPhone, ChatMessage } from '../types';
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Send,
  X,
  MessageSquare,
  Sparkles,
  Copy,
  Check,
  Volume2,
  VolumeX,
  User,
  ShieldCheck,
  ExternalLink,
  Trees,
  RotateCcw
} from 'lucide-react';

interface ContactHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactPhones: ContactPhone[];
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onStartNewSession?: () => void;
}

export const ContactHubModal: React.FC<ContactHubModalProps> = ({
  isOpen,
  onClose,
  contactPhones,
  chatMessages,
  onSendMessage,
  onStartNewSession
}) => {
  const [activeTab, setActiveTab] = useState<'call' | 'phones' | 'messengers' | 'chat'>('call');

  // Web Call State
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  // Copy phone state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Chat Input State
  const [inputChat, setInputChat] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const primaryPhone = contactPhones.find((p) => p.isPrimary)?.number || contactPhones[0]?.number || '+7 (915) 176-17-16';

  // Call Duration Timer Effect
  useEffect(() => {
    let timer: any;
    if (callState === 'connected') {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [callState]);

  // Simulate Connecting -> Connected
  const handleStartWebCall = () => {
    setCallState('calling');
    setTimeout(() => {
      setCallState('connected');
    }, 2500);
  };

  const handleEndCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
    }, 1500);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCopy = (num: string, id: string) => {
    navigator.clipboard.writeText(num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendChat = (textToSend?: string) => {
    const text = textToSend || inputChat;
    if (!text.trim()) return;

    onSendMessage(text.trim());
    if (!textToSend) setInputChat('');
  };

  useEffect(() => {
    if (activeTab === 'chat') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, activeTab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-[#08140e] border border-[#c5a059]/40 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#f7f5f0]">
        
        {/* Header */}
        <div className="p-5 border-b border-[#c5a059]/20 bg-gradient-to-r from-[#0c1c14] via-[#132d20] to-[#0c1c14] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#e2d1a6] via-[#c5a059] to-[#8c6d2d] p-[1px] shadow-lg">
              <div className="w-full h-full bg-[#08140e] rounded-2xl flex items-center justify-center text-[#e2d1a6]">
                <PhoneCall className="w-5 h-5 animate-pulse text-[#e2d1a6]" />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e2d1a6] font-mono flex items-center gap-2">
                Служба Связи с Мастером
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              </h2>
              <p className="text-xs text-[#a3b1a8]">
                Торговый Дом «Хвойный Двор» • Онлайн 24/7
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#132d20] text-[#e2d1a6] hover:bg-rose-950/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#c5a059]/20 bg-[#06100b] p-1.5 gap-1 text-xs font-mono overflow-x-auto">
          <button
            onClick={() => setActiveTab('call')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'call'
                ? 'bg-[#c5a059] text-[#08140e] font-bold shadow-md'
                : 'text-[#a3b1a8] hover:text-[#e2d1a6] hover:bg-[#132d20]/50'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Звонок с сайта</span>
          </button>

          <button
            onClick={() => setActiveTab('phones')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'phones'
                ? 'bg-[#c5a059] text-[#08140e] font-bold shadow-md'
                : 'text-[#a3b1a8] hover:text-[#e2d1a6] hover:bg-[#132d20]/50'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Телефоны ({contactPhones.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('messengers')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'messengers'
                ? 'bg-[#c5a059] text-[#08140e] font-bold shadow-md'
                : 'text-[#a3b1a8] hover:text-[#e2d1a6] hover:bg-[#132d20]/50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Мессенджеры & СМС</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'chat'
                ? 'bg-[#c5a059] text-[#08140e] font-bold shadow-md'
                : 'text-[#a3b1a8] hover:text-[#e2d1a6] hover:bg-[#132d20]/50'
            }`}
          >
            <Trees className="w-4 h-4" />
            <span>Чат с Мастером</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* TAB 1: Web Call */}
          {activeTab === 'call' && (
            <div className="space-y-6 text-center py-4">
              {callState === 'idle' && (
                <div className="space-y-5 max-w-md mx-auto">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-[#c5a059] via-[#e2d1a6] to-[#8c6d2d] p-1 shadow-2xl animate-bounce">
                    <div className="w-full h-full rounded-full bg-[#08140e] flex items-center justify-center text-[#e2d1a6]">
                      <PhoneCall className="w-10 h-10" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#e2d1a6] font-mono">
                      Бесплатный Голосовой Звонок
                    </h3>
                    <p className="text-xs text-[#a3b1a8] mt-1">
                      Прямое аудиосопоставление через браузер без необходимости устанавливать сторонние программы.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/20 text-xs text-[#e2d1a6] font-mono space-y-1.5 text-left">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <ShieldCheck className="w-4 h-4" /> Защищенный зашифрованный канал WebRTC
                    </div>
                    <div>• Бесплатно по всему миру</div>
                    <div>• Соединение за 3 секунды с дежурным консьержем</div>
                  </div>

                  <button
                    onClick={handleStartWebCall}
                    className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-base hover:brightness-110 transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PhoneCall className="w-5 h-5" />
                    <span>Начать Звонок с Сайта</span>
                  </button>
                </div>
              )}

              {callState === 'calling' && (
                <div className="space-y-6 py-8">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-400 animate-ping opacity-75" />
                    <div className="w-full h-full rounded-full bg-[#0d2a1d] border-2 border-emerald-400 flex items-center justify-center text-emerald-400">
                      <PhoneCall className="w-12 h-12 animate-pulse" />
                    </div>
                  </div>

                  <div>
                    <div className="text-emerald-400 text-sm font-mono font-bold animate-pulse">
                      Установление связи с оператором...
                    </div>
                    <p className="text-xs text-[#a3b1a8] mt-1">
                      Вызов в Главный Дворянский Салон «Хвойный Двор»
                    </p>
                  </div>

                  <button
                    onClick={handleEndCall}
                    className="py-3 px-8 rounded-2xl bg-rose-900/80 hover:bg-rose-800 text-white font-bold text-xs font-mono transition-all border border-rose-500/40 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <PhoneOff className="w-4 h-4" />
                    <span>Сбросить Вызов</span>
                  </button>
                </div>
              )}

              {callState === 'connected' && (
                <div className="space-y-6 py-4">
                  <div className="w-24 h-24 mx-auto rounded-full bg-emerald-950/80 border-2 border-emerald-400 p-1 flex items-center justify-center text-emerald-400 shadow-2xl relative">
                    <User className="w-12 h-12 text-emerald-300" />
                    <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#08140e] flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-[#08140e]" />
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#e2d1a6]">
                      Главный Декоратор Иван Сергеевич
                    </h4>
                    <p className="text-xs text-emerald-400 font-mono mt-0.5">
                      На линии • {formatTimer(callDuration)}
                    </p>
                  </div>

                  {/* Audio Waveform Animation */}
                  <div className="flex items-center justify-center gap-1.5 h-10">
                    {[40, 75, 25, 90, 60, 100, 45, 80, 30, 70].map((h, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 bg-gradient-to-t from-emerald-600 to-[#e2d1a6] rounded-full animate-pulse"
                        style={{
                          height: `${h}%`,
                          animationDuration: `${0.4 + (idx % 5) * 0.2}s`
                        }}
                      />
                    ))}
                  </div>

                  {/* Call Controls */}
                  <div className="flex items-center justify-center gap-4 pt-2">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isMuted
                          ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                          : 'bg-[#132d20] border-[#c5a059]/40 text-[#e2d1a6] hover:bg-[#1b382a]'
                      }`}
                      title={isMuted ? 'Включить микрофон' : 'Выключить микрофон'}
                    >
                      {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                    </button>

                    <button
                      onClick={handleEndCall}
                      className="p-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white shadow-xl hover:scale-105 transition-all cursor-pointer"
                      title="Завершить звонок"
                    >
                      <PhoneOff className="w-7 h-7" />
                    </button>

                    <button
                      onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        !isSpeakerOn
                          ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                          : 'bg-[#132d20] border-[#c5a059]/40 text-[#e2d1a6] hover:bg-[#1b382a]'
                      }`}
                      title={isSpeakerOn ? 'Динамик включен' : 'Динамик выключен'}
                    >
                      {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                    </button>
                  </div>
                </div>
              )}

              {callState === 'ended' && (
                <div className="space-y-4 py-8">
                  <div className="w-16 h-16 mx-auto rounded-full bg-rose-950/60 border border-rose-500/30 flex items-center justify-center text-rose-300">
                    <PhoneOff className="w-8 h-8" />
                  </div>
                  <div className="text-[#e2d1a6] font-mono text-sm">
                    Разговор завершен
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Phone Numbers List */}
          {activeTab === 'phones' && (
            <div className="space-y-4">
              <div className="text-xs text-[#a3b1a8] mb-2 font-mono">
                Прямые телефонные линии отделов персонального обслуживания:
              </div>

              {contactPhones.map((phone) => (
                <div
                  key={phone.id}
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#c5a059]/60 transition-all"
                >
                  <div>
                    <div className="text-xs text-[#c5a059] font-mono flex items-center gap-1.5">
                      <span>{phone.label}</span>
                      {phone.isPrimary && (
                        <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded border border-emerald-500/30">
                          Основной
                        </span>
                      )}
                    </div>
                    <a
                      href={`tel:${phone.number.replace(/[^+\d]/g, '')}`}
                      className="text-lg font-bold text-[#e2d1a6] font-mono hover:underline tracking-wider block mt-1"
                    >
                      {phone.number}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${phone.number.replace(/[^+\d]/g, '')}`}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#8c6d2d] text-[#08140e] font-bold text-xs hover:brightness-110 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Позвонить</span>
                    </a>

                    <button
                      onClick={() => handleCopy(phone.number, phone.id)}
                      className="p-2.5 rounded-xl bg-[#132d20] border border-[#c5a059]/30 text-[#e2d1a6] hover:bg-[#1b382a] transition-all cursor-pointer"
                      title="Скопировать номер"
                    >
                      {copiedId === phone.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Messengers & SMS */}
          {activeTab === 'messengers' && (
            <div className="space-y-4">
              <div className="text-xs text-[#a3b1a8] font-mono mb-2">
                Выбирайте удобный мессенджер или СМС для моментальной консультации и фото-отчета:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Telegram */}
                <a
                  href="https://t.me/khvoyny_dvor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/25 hover:border-[#0088cc] hover:bg-[#0088cc]/10 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0088cc]/20 border border-[#0088cc]/40 flex items-center justify-center text-[#0088cc]">
                      ✈️
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#f7f5f0] group-hover:text-[#0088cc]">
                        Telegram
                      </div>
                      <div className="text-[11px] text-[#a3b1a8] font-mono">
                        @khvoyny_dvor
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#a3b1a8] group-hover:text-[#0088cc]" />
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${primaryPhone.replace(/[^+\d]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/25 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      💬
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#f7f5f0] group-hover:text-emerald-400">
                        WhatsApp
                      </div>
                      <div className="text-[11px] text-[#a3b1a8] font-mono">
                        {primaryPhone}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#a3b1a8] group-hover:text-emerald-400" />
                </a>

                {/* VK */}
                <a
                  href="https://vk.me/khvoyny_dvor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/25 hover:border-[#0077ff] hover:bg-[#0077ff]/10 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0077ff]/20 border border-[#0077ff]/40 flex items-center justify-center text-[#0077ff]">
                      VK
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#f7f5f0] group-hover:text-[#0077ff]">
                        ВКонтакте
                      </div>
                      <div className="text-[11px] text-[#a3b1a8] font-mono">
                        Сообщения сообщества
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#a3b1a8] group-hover:text-[#0077ff]" />
                </a>

                {/* MAX Messenger */}
                <a
                  href="https://max.ru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/25 hover:border-[#c5a059] hover:bg-[#c5a059]/10 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] font-bold text-xs font-mono">
                      MAX
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#f7f5f0] group-hover:text-[#e2d1a6]">
                        Мессенджер MAX
                      </div>
                      <div className="text-[11px] text-[#a3b1a8] font-mono">
                        Корпоративный чат MAX
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#a3b1a8] group-hover:text-[#e2d1a6]" />
                </a>

                {/* SMS Message (Opens SMS on Apple / Android) */}
                <a
                  href={`sms:${primaryPhone.replace(/[^+\d]/g, '')}`}
                  className="p-4 rounded-2xl bg-[#0c1c14] border border-[#c5a059]/25 hover:border-amber-400 hover:bg-amber-400/10 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#f7f5f0] group-hover:text-amber-300">
                        SMS Сообщение
                      </div>
                      <div className="text-[11px] text-[#a3b1a8] font-mono">
                        Открыть SMS на телефоне (Apple/Android)
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#a3b1a8] group-hover:text-amber-300" />
                </a>
              </div>
            </div>
          )}

          {/* TAB 4: Live Chat with Real Operator */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[380px]">
              {/* Chat Sub-Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#c5a059]/20 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[#e2d1a6] font-bold">Онлайн-Консультация</span>
                </div>
                {onStartNewSession && (
                  <button
                    onClick={onStartNewSession}
                    className="px-2.5 py-1 rounded-lg bg-[#132d20] border border-[#c5a059]/30 text-[#e2d1a6] hover:bg-[#1b382a] text-[11px] flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Обновить диалог для нового пользователя (сохранив историю в админке)"
                  >
                    <RotateCcw className="w-3 h-3 text-[#c5a059]" />
                    <span>Новый диалог</span>
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-2">

                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'admin' && (
                      <div className="w-7 h-7 rounded-lg bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] text-xs flex-shrink-0">
                        <Trees className="w-4 h-4 text-[#e2d1a6]" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-xs font-mono leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-[#c5a059] to-[#8c6d2d] text-[#08140e] font-semibold rounded-tr-none shadow-md'
                          : 'bg-[#0c1c14] border border-[#c5a059]/30 text-[#f7f5f0] rounded-tl-none shadow-md'
                      }`}
                    >
                      <div className="text-[10px] opacity-60 mb-0.5 font-bold uppercase">
                        {msg.sender === 'user' ? 'Вы' : 'Консьерж-Декоратор'}
                      </div>
                      <p>{msg.text}</p>
                      <span className="text-[9px] opacity-70 block text-right mt-1">
                        {msg.time}
                      </span>
                    </div>

                    {msg.sender === 'user' && (
                      <div className="w-7 h-7 rounded-lg bg-[#132d20] border border-[#c5a059]/30 flex items-center justify-center text-[#e2d1a6] text-xs flex-shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatBottomRef} />
              </div>

              {/* Quick Prompt Chips */}
              <div className="flex gap-1.5 overflow-x-auto my-2 py-1 scrollbar-none text-[11px] font-mono">
                <button
                  onClick={() => handleSendChat('Помогите выбрать высоту ели под мой потолок')}
                  className="px-2.5 py-1 rounded-lg bg-[#0c1c14] border border-[#c5a059]/30 text-[#e2d1a6] whitespace-nowrap hover:bg-[#132d20] cursor-pointer"
                >
                  🌲 Выбор высоты
                </button>
                <button
                  onClick={() => handleSendChat('Хочу заказать персональный показ / 3D-примерку')}
                  className="px-2.5 py-1 rounded-lg bg-[#0c1c14] border border-[#c5a059]/30 text-[#e2d1a6] whitespace-nowrap hover:bg-[#132d20] cursor-pointer"
                >
                  ✨ 3D-Примерка
                </button>
                <button
                  onClick={() => handleSendChat('Уточнить условия бесплатной доставки и подьема')}
                  className="px-2.5 py-1 rounded-lg bg-[#0c1c14] border border-[#c5a059]/30 text-[#e2d1a6] whitespace-nowrap hover:bg-[#132d20] cursor-pointer"
                >
                  🚚 VIP Доставка
                </button>
              </div>

              {/* Chat Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendChat();
                }}
                className="flex items-center gap-2 pt-2 border-t border-[#c5a059]/20"
              >
                <input
                  type="text"
                  value={inputChat}
                  onChange={(e) => setInputChat(e.target.value)}
                  placeholder="Напишите сообщение в салон..."
                  className="flex-1 bg-[#0c1c14] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#f7f5f0] placeholder-[#a3b1a8] focus:outline-none focus:border-[#e2d1a6] font-mono"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-[#c5a059] text-[#08140e] font-bold hover:brightness-110 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

