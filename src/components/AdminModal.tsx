import React, { useState } from 'react';
import { ChristmasTree, HeightOption, ServicePrices, HandcraftedOrnament, ContactPhone, ChatMessage, ChatSession, QuickReply } from '../types';
import {
  X,
  Lock,
  Unlock,
  KeyRound,
  Check,
  Save,
  RotateCcw,
  Package,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Image as ImageIcon,
  Truck,
  Sparkles,
  Layers,
  Star,
  Phone,
  MessageSquare,
  Send,
  User,
  Trees
} from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  trees: ChristmasTree[];
  onSaveTrees: (updatedTrees: ChristmasTree[]) => void;
  onResetTrees: () => void;
  servicePrices: ServicePrices;
  onSaveServicePrices: (updatedPrices: ServicePrices) => void;
  ornaments: HandcraftedOrnament[];
  onSaveOrnaments: (updatedOrnaments: HandcraftedOrnament[]) => void;
  contactPhones: ContactPhone[];
  onSaveContactPhones: (updatedPhones: ContactPhone[]) => void;
  chatSessions: ChatSession[];
  onSendAdminMessage: (sessionId: string, text: string) => void;
  onClearChatSession: (sessionId: string) => void;
  onMarkSessionRead?: (sessionId: string) => void;
  quickReplies: QuickReply[];
  onSaveQuickReplies: (replies: QuickReply[]) => void;
  currentPin: string;
  onChangePin: (newPin: string) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  trees,
  onSaveTrees,
  onResetTrees,
  servicePrices,
  onSaveServicePrices,
  ornaments,
  onSaveOrnaments,
  contactPhones,
  onSaveContactPhones,
  chatSessions,
  onSendAdminMessage,
  onClearChatSession,
  onMarkSessionRead,
  quickReplies,
  onSaveQuickReplies,
  currentPin,
  onChangePin
}) => {
  if (!isOpen) return null;

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [inputPin, setInputPin] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPinCode, setShowPinCode] = useState(false);

  // Active Tab: 'products' | 'services' | 'ornaments' | 'contacts' | 'chats' | 'security'
  const [activeTab, setActiveTab] = useState<'products' | 'services' | 'ornaments' | 'contacts' | 'chats' | 'security'>('products');

  // Selected Chat Session ID for Admin
  const [selectedSessionId, setSelectedSessionId] = useState<string>(() => chatSessions[0]?.id || 'session-main');

  // Admin reply input state
  const [adminReplyText, setAdminReplyText] = useState('');

  // Quick Replies Editor Modal State
  const [showQuickRepliesModal, setShowQuickRepliesModal] = useState(false);
  const [editableQuickReplies, setEditableQuickReplies] = useState<QuickReply[]>(() =>
    JSON.parse(JSON.stringify(quickReplies))
  );
  const [newQuickTitle, setNewQuickTitle] = useState('');
  const [newQuickText, setNewQuickText] = useState('');



  // Local Editable Copy of Trees
  const [editableTrees, setEditableTrees] = useState<ChristmasTree[]>(() =>
    JSON.parse(JSON.stringify(trees))
  );

  // Local Editable Copy of Service Prices
  const [editableServices, setEditableServices] = useState<ServicePrices>(() => ({
    ...servicePrices
  }));

  // Local Editable Copy of Handcrafted Ornaments
  const [editableOrnaments, setEditableOrnaments] = useState<HandcraftedOrnament[]>(() =>
    JSON.parse(JSON.stringify(ornaments))
  );

  // Local Editable Copy of Contact Phones
  const [editableContacts, setEditableContacts] = useState<ContactPhone[]>(() =>
    JSON.parse(JSON.stringify(contactPhones))
  );

  // New Phone temp state
  const [newPhoneNum, setNewPhoneNum] = useState('');
  const [newPhoneLabel, setNewPhoneLabel] = useState('Отдел Заказов');


  // Change PIN Form State
  const [oldPinInput, setOldPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Toast Notification
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Search Filter
  const [searchTerm, setSearchTerm] = useState('');

  // Height option adding temp state per tree ID
  const [newHeightForms, setNewHeightForms] = useState<Record<string, { heightMeters: string; priceRub: string; recommendedRoomHeight: string }>>({});

  // Image adding temp state per tree ID
  const [newImageUrlInput, setNewImageUrlInput] = useState<Record<string, string>>({});

  // New Ornament Form State
  const [showAddOrnamentModal, setShowAddOrnamentModal] = useState(false);
  const [newOrnament, setNewOrnament] = useState<Partial<HandcraftedOrnament>>({
    name: '',
    craftOrigin: 'Гусь-Хрустальный',
    priceRub: 9900,
    description: '',
    image: 'https://images.unsplash.com/photo-1543258103-a62bdc06ff87?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    material: 'Хрусталь, сусальное золото',
    piecesCount: 6,
    badge: 'Ручной промысел'
  });

  // Handle Login Submit
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPin === currentPin) {
      setIsAuthenticated(true);
      setAuthError('');
      setInputPin('');
    } else {
      setAuthError('Неверный PIN-код. Попробуйте еще раз (по умолчанию: 2026)');
    }
  };

  // --- TREE HEIGHT & PRICE MANAGEMENT ---
  const handlePriceChange = (treeId: string, heightMeters: number, newPrice: number) => {
    setEditableTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId) {
          return {
            ...t,
            heightOptions: t.heightOptions.map((opt) =>
              opt.heightMeters === heightMeters ? { ...opt, priceRub: Math.max(0, newPrice) } : opt
            )
          };
        }
        return t;
      })
    );
  };

  const handleToggleStock = (treeId: string, heightMeters: number) => {
    setEditableTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId) {
          return {
            ...t,
            heightOptions: t.heightOptions.map((opt) =>
              opt.heightMeters === heightMeters ? { ...opt, inStock: !opt.inStock } : opt
            )
          };
        }
        return t;
      })
    );
  };

  const handleDeleteHeightOption = (treeId: string, heightMeters: number) => {
    if (window.confirm(`Удалить размер ${heightMeters}м у этого дерева?`)) {
      setEditableTrees((prev) =>
        prev.map((t) => {
          if (t.id === treeId) {
            return {
              ...t,
              heightOptions: t.heightOptions.filter((opt) => opt.heightMeters !== heightMeters)
            };
          }
          return t;
        })
      );
    }
  };

  const handleAddHeightOption = (treeId: string) => {
    const formData = newHeightForms[treeId];
    if (!formData) return;
    const h = parseFloat(formData.heightMeters);
    const p = parseInt(formData.priceRub);
    if (isNaN(h) || h <= 0) {
      alert('Пожалуйста, укажите корректную высоту в метрах (например, 2.5)');
      return;
    }
    if (isNaN(p) || p < 0) {
      alert('Пожалуйста, укажите цену');
      return;
    }

    const roomReq = formData.recommendedRoomHeight || `от ${(h + 0.5).toFixed(1)} м`;

    setEditableTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId) {
          const exists = t.heightOptions.some((opt) => opt.heightMeters === h);
          if (exists) {
            alert(`Размер ${h}м уже существует у этой ели`);
            return t;
          }
          const updatedOptions = [
            ...t.heightOptions,
            { heightMeters: h, priceRub: p, recommendedRoomHeight: roomReq, inStock: true }
          ].sort((a, b) => a.heightMeters - b.heightMeters);

          return { ...t, heightOptions: updatedOptions };
        }
        return t;
      })
    );

    // Clear form for tree
    setNewHeightForms((prev) => ({ ...prev, [treeId]: { heightMeters: '', priceRub: '', recommendedRoomHeight: '' } }));
  };

  // --- TREE GALLERY IMAGES MANAGEMENT ---
  const handleAddTreeImage = (treeId: string) => {
    const url = newImageUrlInput[treeId]?.trim();
    if (!url) return;

    setEditableTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId) {
          const currentImages = t.images || [t.image];
          if (currentImages.includes(url)) {
            alert('Данная ссылка на изображение уже есть в галерее');
            return t;
          }
          return {
            ...t,
            images: [...currentImages, url]
          };
        }
        return t;
      })
    );

    setNewImageUrlInput((prev) => ({ ...prev, [treeId]: '' }));
  };

  const handleDeleteTreeImage = (treeId: string, imgUrl: string) => {
    setEditableTrees((prev) =>
      prev.map((t) => {
        if (t.id === treeId) {
          const currentImages = t.images || [t.image];
          if (currentImages.length <= 1) {
            alert('У товара должна оставаться хотя бы одна фотография');
            return t;
          }
          const filtered = currentImages.filter((img) => img !== imgUrl);
          const newCover = t.image === imgUrl ? filtered[0] : t.image;
          return {
            ...t,
            image: newCover,
            images: filtered
          };
        }
        return t;
      })
    );
  };

  const handleSetMainCover = (treeId: string, imgUrl: string) => {
    setEditableTrees((prev) =>
      prev.map((t) => (t.id === treeId ? { ...t, image: imgUrl } : t))
    );
  };

  // --- SERVICE & ADDON PRICES ---
  const handleServicePriceChange = (field: keyof ServicePrices, val: number) => {
    setEditableServices((prev) => ({
      ...prev,
      [field]: Math.max(0, val)
    }));
  };

  // --- HANDCRAFTED ORNAMENTS MANAGEMENT ---
  const handleOrnamentPriceChange = (id: string, newPrice: number) => {
    setEditableOrnaments((prev) =>
      prev.map((o) => (o.id === id ? { ...o, priceRub: Math.max(0, newPrice) } : o))
    );
  };

  const handleToggleOrnamentStock = (id: string) => {
    setEditableOrnaments((prev) =>
      prev.map((o) => (o.id === id ? { ...o, inStock: !o.inStock } : o))
    );
  };

  const handleDeleteOrnament = (id: string) => {
    if (window.confirm('Удалить это украшение из каталога?')) {
      setEditableOrnaments((prev) => prev.filter((o) => o.id !== id));
    }
  };

  const handleCreateOrnament = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrnament.name || !newOrnament.priceRub) {
      alert('Укажите название и цену украшения');
      return;
    }

    const created: HandcraftedOrnament = {
      id: `ornament-${Date.now()}`,
      name: newOrnament.name || 'Набор украшений',
      craftOrigin: newOrnament.craftOrigin || 'Гусь-Хрустальный',
      priceRub: Number(newOrnament.priceRub) || 9900,
      description: newOrnament.description || 'Ручная роспись и традиционная выдувка мастеров.',
      image: newOrnament.image || 'https://images.unsplash.com/photo-1543258103-a62bdc06ff87?auto=format&fit=crop&w=800&q=80',
      inStock: newOrnament.inStock ?? true,
      material: newOrnament.material || 'Хрусталь, дерево',
      piecesCount: Number(newOrnament.piecesCount) || 6,
      badge: newOrnament.badge || 'Ручной промысел'
    };

    setEditableOrnaments((prev) => [created, ...prev]);
    setShowAddOrnamentModal(false);
    setSaveToast('Новое авторское украшение добавлено!');
    setTimeout(() => setSaveToast(null), 3000);
  };

  // --- CONTACT PHONES MANAGEMENT ---
  const handleAddContactPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhoneNum.trim()) return;
    const newContact: ContactPhone = {
      id: `p-${Date.now()}`,
      number: newPhoneNum.trim(),
      label: newPhoneLabel.trim() || 'Служба Доставки',
      isPrimary: editableContacts.length === 0
    };
    setEditableContacts((prev) => [...prev, newContact]);
    setNewPhoneNum('');
    setNewPhoneLabel('Отдел Заказов');
  };

  const handleDeleteContactPhone = (id: string) => {
    if (editableContacts.length <= 1) {
      alert('Должен оставаться хотя бы один контактный телефон!');
      return;
    }
    setEditableContacts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSetPrimaryPhone = (id: string) => {
    setEditableContacts((prev) =>
      prev.map((p) => ({ ...p, isPrimary: p.id === id }))
    );
  };

  // --- SAVE ALL ACTIONS ---
  const handleSaveAll = () => {
    onSaveTrees(editableTrees);
    onSaveServicePrices(editableServices);
    onSaveOrnaments(editableOrnaments);
    onSaveContactPhones(editableContacts);
    setSaveToast('Все изменения каталога, услуг, украшений и телефонов сохранены!');
    setTimeout(() => setSaveToast(null), 3500);
  };

  const handleReset = () => {
    if (window.confirm('Вы уверены, что хотите сбросить каталог и цены к исходным заводским настройкам?')) {
      onResetTrees();
      setSaveToast('Все параметры сброшены!');
      setTimeout(() => setSaveToast(null), 3500);
      onClose();
    }
  };

  // Change PIN submit
  const handleChangePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPinInput !== currentPin) {
      setPinChangeMsg({ type: 'error', text: 'Старый PIN-код введен неверно' });
      return;
    }
    if (newPinInput.trim().length < 4) {
      setPinChangeMsg({ type: 'error', text: 'Новый PIN-код должен содержать минимум 4 символа' });
      return;
    }
    if (newPinInput !== confirmPinInput) {
      setPinChangeMsg({ type: 'error', text: 'Новый PIN-код и его подтверждение не совпадают' });
      return;
    }

    onChangePin(newPinInput.trim());
    setPinChangeMsg({ type: 'success', text: 'PIN-код администратора успешно обновлен!' });
    setOldPinInput('');
    setNewPinInput('');
    setConfirmPinInput('');
  };

  const filteredTrees = editableTrees.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-paper-card border border-[#c5a059]/30 rounded-3xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl relative text-[#f7f5f0] my-4">
        
        {/* Top Header */}
        <div className="p-5 sm:p-7 border-b border-[#c5a059]/20 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#132d20] border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6]">
              {isAuthenticated ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5 text-[#c5a059]" />}
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#c5a059] flex items-center gap-1.5">
                <span>Артельная Управляющая Кабинета</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-[#f7f5f0]">
                Панель Управления «Хвойный Двор»
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:text-[#f7f5f0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AUTH SCREEN IF NOT LOGGED IN */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-md mx-auto my-auto space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#132d20] border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] mx-auto shadow-xl">
              <KeyRound className="w-8 h-8 text-[#c5a059]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-[#f7f5f0]">
                Дворянская Входная Засека
              </h3>
              <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed">
                Введите ключ-пароль администратора для управления ценами, размерами елей, услугами и украшениями ручной работы.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <input
                  type={showPinCode ? 'text' : 'password'}
                  required
                  placeholder="Введите PIN-код"
                  value={inputPin}
                  onChange={(e) => setInputPin(e.target.value)}
                  className="w-full bg-[#08140e] border border-[#c5a059]/40 rounded-2xl px-4 py-3.5 text-center text-xl font-mono tracking-widest text-[#e2d1a6] focus:outline-none focus:border-[#e2d1a6]"
                  maxLength={12}
                />
                <button
                  type="button"
                  onClick={() => setShowPinCode(!showPinCode)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c5a059]/60 hover:text-[#e2d1a6] p-1 cursor-pointer"
                >
                  {showPinCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {authError && (
                <div className="text-xs text-rose-400 bg-rose-950/40 p-3 rounded-xl border border-rose-500/30 flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 cursor-pointer"
              >
                Войти в Админ-Панель
              </button>
            </form>

            <div className="text-[11px] text-[#a3b1a8] font-mono bg-[#08140e] p-3 rounded-xl border border-[#c5a059]/20">
              🔑 PIN по умолчанию: <span className="text-[#e2d1a6] font-bold">2026</span>
            </div>
          </div>
        ) : (
          /* WORKSPACE */
          <div className="flex-1 overflow-y-auto flex flex-col">
            
            {/* Save Notification Toast */}
            {saveToast && (
              <div className="bg-emerald-900/90 border-b border-emerald-500/40 px-6 py-3 text-xs text-emerald-200 flex items-center justify-between font-mono animate-fade-in">
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  {saveToast}
                </span>
                <button onClick={() => setSaveToast(null)} className="text-emerald-400 hover:text-white">
                  ✕
                </button>
              </div>
            )}

            {/* Navigation Tabs Bar */}
            <div className="bg-[#08140e] border-b border-[#c5a059]/20 px-4 sm:px-6 pt-3 flex flex-wrap gap-2 sm:gap-4 text-xs font-medium uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('products')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'products'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <Package className="w-4 h-4 text-[#c5a059]" />
                <span>Ели & Размеры & Галерея</span>
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'services'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <Truck className="w-4 h-4 text-[#c5a059]" />
                <span>Услуги, Доставка, Мешки, Утилизация</span>
              </button>

              <button
                onClick={() => setActiveTab('ornaments')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'ornaments'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#c5a059]" />
                <span>Украшения Ручной Работы</span>
              </button>

              <button
                onClick={() => setActiveTab('contacts')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'contacts'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <Phone className="w-4 h-4 text-[#c5a059]" />
                <span>Телефоны & Связь</span>
              </button>

              <button
                onClick={() => setActiveTab('chats')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'chats'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-[#c5a059]" />
                <span className="flex items-center gap-1.5">
                  Онлайн Чаты
                  {chatSessions.reduce((sum, s) => sum + (s.unreadForAdmin ? 1 : 0), 0) > 0 && (
                    <span className="bg-[#c5a059] text-[#08140e] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {chatSessions.reduce((sum, s) => sum + (s.unreadForAdmin ? 1 : 0), 0)}
                    </span>
                  )}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('security')}
                className={`pb-3 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'security'
                    ? 'border-[#e2d1a6] text-[#e2d1a6] font-bold'
                    : 'border-transparent text-[#a3b1a8] hover:text-[#f7f5f0]'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
                <span>PIN-код</span>
              </button>
            </div>

            {/* TAB 1: TREES, HEIGHTS, AND MULTI-IMAGES */}
            {activeTab === 'products' && (
              <div className="p-4 sm:p-8 space-y-6 flex-1 overflow-y-auto">
                {/* Search & Actions Bar */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <input
                    type="text"
                    placeholder="Поиск по названию или сорту..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-72 bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-xs text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                  />

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-xl bg-[#08140e] border border-rose-500/30 text-rose-300 text-xs hover:bg-rose-950/30 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Сбросить</span>
                    </button>

                    <button
                      onClick={handleSaveAll}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-xs hover:brightness-105 transition-all shadow-lg shadow-[#c5a059]/15 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Сохранить Все Изменения</span>
                    </button>
                  </div>
                </div>

                {/* Trees Card List */}
                <div className="space-y-8">
                  {filteredTrees.map((tree) => {
                    const gallery = tree.images && tree.images.length > 0 ? tree.images : [tree.image];
                    const heightForm = newHeightForms[tree.id] || { heightMeters: '', priceRub: '', recommendedRoomHeight: '' };

                    return (
                      <div
                        key={tree.id}
                        className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-6 shadow-xl"
                      >
                        {/* Tree Title & Basic Info */}
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#c5a059]/15 pb-4">
                          <div className="flex items-start gap-4">
                            <img
                              src={tree.image}
                              alt={tree.name}
                              referrerPolicy="no-referrer"
                              className="w-16 h-20 object-cover rounded-xl border border-[#c5a059]/40 shadow-md"
                            />
                            <div>
                              <span className="text-[10px] font-mono uppercase text-[#c5a059] bg-[#132d20] px-2 py-0.5 rounded border border-[#c5a059]/30">
                                {tree.grade}
                              </span>
                              <h4 className="text-base sm:text-lg font-bold text-[#f7f5f0] mt-1">
                                {tree.name}
                              </h4>
                              <div className="text-xs text-[#a3b1a8] italic">{tree.latinName} • {tree.origin}</div>
                            </div>
                          </div>
                        </div>

                        {/* GALLERY IMAGES MANAGEMENT SECTION */}
                        <div className="space-y-3 bg-[#0a1b12] p-4 rounded-xl border border-[#c5a059]/20">
                          <div className="flex justify-between items-center text-xs font-mono text-[#e2d1a6]">
                            <span className="flex items-center gap-1.5 font-bold uppercase">
                              <ImageIcon className="w-4 h-4 text-[#c5a059]" />
                              Галерея фотографий дерева ({gallery.length} фото):
                            </span>
                            <span className="text-[11px] text-[#a3b1a8]">
                              Кликните на обложку, чтобы сделать главной
                            </span>
                          </div>

                          {/* Image Thumbnails List */}
                          <div className="flex flex-wrap gap-3">
                            {gallery.map((imgUrl, idx) => {
                              const isMain = tree.image === imgUrl;
                              return (
                                <div key={idx} className="relative group">
                                  <img
                                    src={imgUrl}
                                    alt={`Фото ${idx + 1}`}
                                    referrerPolicy="no-referrer"
                                    onClick={() => handleSetMainCover(tree.id, imgUrl)}
                                    className={`w-16 h-20 object-cover rounded-lg border-2 cursor-pointer transition-all ${
                                      isMain
                                        ? 'border-[#e2d1a6] ring-2 ring-[#c5a059]/50 scale-105'
                                        : 'border-[#c5a059]/30 opacity-70 hover:opacity-100'
                                    }`}
                                  />
                                  {isMain && (
                                    <span className="absolute bottom-1 left-1 right-1 bg-[#08140e]/90 text-[#e2d1a6] text-[9px] font-mono text-center rounded py-0.5 border border-[#c5a059]/40">
                                      Обложка
                                    </span>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteTreeImage(tree.id, imgUrl)}
                                    className="absolute -top-1.5 -right-1.5 bg-rose-900 text-rose-200 rounded-full p-1 border border-rose-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow"
                                    title="Удалить фото"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>

                          {/* Add Image URL Input */}
                          <div className="flex gap-2 pt-2">
                            <input
                              type="url"
                              placeholder="Вставьте URL адрес новой фотографии..."
                              value={newImageUrlInput[tree.id] || ''}
                              onChange={(e) =>
                                setNewImageUrlInput((prev) => ({ ...prev, [tree.id]: e.target.value }))
                              }
                              className="flex-1 bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-3 py-1.5 text-xs text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddTreeImage(tree.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs font-mono hover:bg-[#1b382a] cursor-pointer flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Добавить фото
                            </button>
                          </div>
                        </div>

                        {/* HEIGHT OPTIONS & PRICES EDITING TABLE */}
                        <div className="space-y-3">
                          <div className="flex justify-between items-center text-xs font-mono text-[#e2d1a6]">
                            <span className="font-bold uppercase flex items-center gap-1.5">
                              <Layers className="w-4 h-4 text-[#c5a059]" />
                              Управление Размерами и Ценами ({tree.heightOptions.length} вариантов высоты):
                            </span>
                          </div>

                          {/* Height Options List */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {tree.heightOptions.map((opt) => (
                              <div
                                key={opt.heightMeters}
                                className={`p-3.5 rounded-xl border transition-all ${
                                  opt.inStock
                                    ? 'bg-[#0d2218] border-[#c5a059]/30'
                                    : 'bg-rose-950/20 border-rose-500/30 opacity-75'
                                }`}
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-xs font-bold text-[#e2d1a6] font-mono">
                                    Рост: {opt.heightMeters} м
                                  </span>

                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleStock(tree.id, opt.heightMeters)}
                                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-all cursor-pointer ${
                                        opt.inStock
                                          ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                                          : 'bg-rose-500/20 border border-rose-400/40 text-rose-300'
                                      }`}
                                    >
                                      {opt.inStock ? 'В наличии' : 'Нет'}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteHeightOption(tree.id, opt.heightMeters)}
                                      className="p-1 rounded bg-rose-950/60 border border-rose-500/40 text-rose-300 hover:bg-rose-900 cursor-pointer"
                                      title="Удалить этот размер"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[10px] text-[#a3b1a8] uppercase font-mono block">
                                    Цена (руб.):
                                  </label>
                                  <div className="relative">
                                    <input
                                      type="number"
                                      value={opt.priceRub}
                                      onChange={(e) =>
                                        handlePriceChange(tree.id, opt.heightMeters, parseInt(e.target.value) || 0)
                                      }
                                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-3 py-1 text-xs text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                                      step={500}
                                    />
                                    <span className="text-xs font-mono font-bold text-[#c5a059]/60 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">₽</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* ADD NEW HEIGHT OPTION FORM */}
                          <div className="bg-[#0c1f15] p-3.5 rounded-xl border border-[#c5a059]/25 mt-3 space-y-2">
                            <span className="text-xs font-mono text-[#c5a059] uppercase font-bold flex items-center gap-1">
                              <Plus className="w-3.5 h-3.5" />
                              Добавить новый размер к этой ели:
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <div>
                                <label className="text-[10px] text-[#a3b1a8] block mb-0.5">Высота (в метрах):</label>
                                <input
                                  type="number"
                                  step="0.05"
                                  placeholder="Например, 3.80"
                                  value={heightForm.heightMeters}
                                  onChange={(e) =>
                                    setNewHeightForms((prev) => ({
                                      ...prev,
                                      [tree.id]: { ...heightForm, heightMeters: e.target.value }
                                    }))
                                  }
                                  className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-2.5 py-1 text-xs text-[#f7f5f0]"
                                />
                              </div>

                              <div>
                                <label className="text-[10px] text-[#a3b1a8] block mb-0.5">Цена (руб.):</label>
                                <input
                                  type="number"
                                  step="500"
                                  placeholder="Например, 65000"
                                  value={heightForm.priceRub}
                                  onChange={(e) =>
                                    setNewHeightForms((prev) => ({
                                      ...prev,
                                      [tree.id]: { ...heightForm, priceRub: e.target.value }
                                    }))
                                  }
                                  className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-2.5 py-1 text-xs text-[#f7f5f0]"
                                />
                              </div>

                              <div className="flex items-end">
                                <button
                                  type="button"
                                  onClick={() => handleAddHeightOption(tree.id)}
                                  className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-105 cursor-pointer flex items-center justify-center gap-1"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Добавить размер</span>
                                </button>
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={handleSaveAll}
                    className="py-3.5 px-8 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Сохранить Все Изменения</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: SERVICES, DELIVERIES, BAGS & DISPOSAL */}
            {activeTab === 'services' && (
              <div className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#f7f5f0] flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#c5a059]" />
                    <span>Редактор Тарифов Услуг, Доставки и Сопутствующих Товаров</span>
                  </h3>
                  <p className="text-xs text-[#a3b1a8]">
                    Здесь вы можете изменить цены на кованые подставки, гирлянды, утилизацию в январе, хлопковые мешки и VIP-доставку.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Forged Stand */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Кованая гидро-подставка «Хвойный Двор» (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.standPrice}
                      onChange={(e) => handleServicePriceChange('standPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Тяжелое основание с гидравлическим резервуаром для полива
                    </div>
                  </div>

                  {/* Micro-LED Garland */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Профессиональная гирлянда Micro-LED (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.garlandPrice}
                      onChange={(e) => handleServicePriceChange('garlandPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      1000 теплых свечей ниточного монтажа
                    </div>
                  </div>

                  {/* Designer Decor */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Авторский декор и наряжение под ключ (руб.):
                    </label>
                    <input
                      type="number"
                      step={500}
                      value={editableServices.designerDecorPrice}
                      onChange={(e) => handleServicePriceChange('designerDecorPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Выезд главного декоратора с авторским стилем
                    </div>
                  </div>

                  {/* Silent Installation */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Бесшумный монтаж и установка мастером (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.installationPrice}
                      onChange={(e) => handleServicePriceChange('installationPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Сборка, спил ствола, защита паркета
                    </div>
                  </div>

                  {/* January Pickup */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Бережный эко-демонтаж и утилизация в январе (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.januaryPickupPrice}
                      onChange={(e) => handleServicePriceChange('januaryPickupPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Вывоз на переработку после рождественских праздников
                    </div>
                  </div>

                  {/* Protective Removal Bag */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Защитный мешок для бережного демонтажа иголок (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.removalBagPrice}
                      onChange={(e) => handleServicePriceChange('removalBagPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Плотный хлопковый чехол «Хвойный Двор» под основание
                    </div>
                  </div>

                  {/* Express Delivery */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Тариф VIP Экспресс-доставки к точному часу (руб.):
                    </label>
                    <input
                      type="number"
                      step={100}
                      value={editableServices.expressDeliveryPrice}
                      onChange={(e) => handleServicePriceChange('expressDeliveryPrice', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Подача спецтранспорта в 2-часовое окно
                    </div>
                  </div>

                  {/* MKAD Per KM */}
                  <div className="bg-[#08140e] border border-[#c5a059]/30 rounded-2xl p-5 space-y-2">
                    <label className="text-xs font-bold text-[#e2d1a6] block">
                      Доплата за МКАД / область (руб/км):
                    </label>
                    <input
                      type="number"
                      step={5}
                      value={editableServices.mkadDeliveryPricePerKm}
                      onChange={(e) => handleServicePriceChange('mkadDeliveryPricePerKm', parseInt(e.target.value) || 0)}
                      className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-xl px-4 py-2.5 text-sm text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                    />
                    <div className="text-[11px] text-[#a3b1a8]">
                      Расчеткилометража до загородных резиденций
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={handleSaveAll}
                    className="py-3.5 px-8 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Сохранить Все Изменения</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: HANDCRAFTED ORNAMENTS */}
            {activeTab === 'ornaments' && (
              <div className="p-4 sm:p-8 space-y-6 flex-1 overflow-y-auto">
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#f7f5f0] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#c5a059]" />
                      <span>Украшения Ручной Работы и Наборы</span>
                    </h3>
                    <p className="text-xs text-[#a3b1a8] mt-1">
                      Хрусталь Гусь-Хрустальный, Палехская лаковая миниатюра, Вологодское кружево и Хохлома.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => setShowAddOrnamentModal(true)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-xs hover:brightness-105 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Добавить украшение</span>
                    </button>
                  </div>
                </div>

                {/* Ornaments List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {editableOrnaments.map((orn) => (
                    <div
                      key={orn.id}
                      className={`p-4 rounded-2xl border transition-all space-y-3 ${
                        orn.inStock ? 'bg-[#08140e] border-[#c5a059]/30' : 'bg-rose-950/20 border-rose-500/30 opacity-75'
                      }`}
                    >
                      <div className="flex gap-4">
                        <img
                          src={orn.image}
                          alt={orn.name}
                          referrerPolicy="no-referrer"
                          className="w-20 h-20 object-cover rounded-xl border border-[#c5a059]/30 flex-shrink-0"
                        />
                        <div className="flex-1 space-y-1">
                          <span className="text-[10px] font-mono text-[#c5a059] bg-[#132d20] px-2 py-0.5 rounded border border-[#c5a059]/30">
                            {orn.craftOrigin}
                          </span>
                          <h4 className="text-sm font-bold text-[#f7f5f0]">{orn.name}</h4>
                          <p className="text-[11px] text-[#a3b1a8] line-clamp-2">{orn.description}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#c5a059]/15 items-center">
                        <div>
                          <label className="text-[10px] text-[#a3b1a8] block font-mono">Цена (руб.):</label>
                          <input
                            type="number"
                            step={100}
                            value={orn.priceRub}
                            onChange={(e) => handleOrnamentPriceChange(orn.id, parseInt(e.target.value) || 0)}
                            className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-2.5 py-1 text-xs text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-3">
                          <button
                            type="button"
                            onClick={() => handleToggleOrnamentStock(orn.id)}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all cursor-pointer ${
                              orn.inStock
                                ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300'
                                : 'bg-rose-500/20 border border-rose-400/40 text-rose-300'
                            }`}
                          >
                            {orn.inStock ? 'В наличии' : 'Нет'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteOrnament(orn.id)}
                            className="p-1 rounded bg-rose-950/60 border border-rose-500/40 text-rose-300 hover:bg-rose-900 cursor-pointer"
                            title="Удалить"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* MODAL TO ADD ORNAMENT */}
                {showAddOrnamentModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-[#08140e] border border-[#c5a059]/40 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
                      <div className="flex justify-between items-center border-b border-[#c5a059]/20 pb-3">
                        <h4 className="text-base font-bold text-[#f7f5f0] flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#c5a059]" />
                          <span>Новое Авторское Украшение</span>
                        </h4>
                        <button
                          onClick={() => setShowAddOrnamentModal(false)}
                          className="text-[#a3b1a8] hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <form onSubmit={handleCreateOrnament} className="space-y-3 text-xs">
                        <div>
                          <label className="block text-[#a3b1a8] mb-1">Название набора:</label>
                          <input
                            type="text"
                            required
                            placeholder="Например, Набор хрустальных верхушек «Северный Олень»"
                            value={newOrnament.name}
                            onChange={(e) => setNewOrnament({ ...newOrnament, name: e.target.value })}
                            className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#f7f5f0]"
                          />
                        </div>

                        <div>
                          <label className="block text-[#a3b1a8] mb-1">Промысел / Происхождение:</label>
                          <input
                            type="text"
                            required
                            placeholder="Например, Гусь-Хрустальный, Палех, Хохлома"
                            value={newOrnament.craftOrigin}
                            onChange={(e) => setNewOrnament({ ...newOrnament, craftOrigin: e.target.value })}
                            className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#f7f5f0]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[#a3b1a8] mb-1">Цена (руб.):</label>
                            <input
                              type="number"
                              required
                              value={newOrnament.priceRub}
                              onChange={(e) => setNewOrnament({ ...newOrnament, priceRub: parseInt(e.target.value) || 0 })}
                              className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#e2d1a6] font-mono font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-[#a3b1a8] mb-1">Кол-во предметов:</label>
                            <input
                              type="number"
                              value={newOrnament.piecesCount}
                              onChange={(e) => setNewOrnament({ ...newOrnament, piecesCount: parseInt(e.target.value) || 1 })}
                              className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#f7f5f0]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[#a3b1a8] mb-1">Описание:</label>
                          <textarea
                            rows={2}
                            placeholder="Ручная выдувка, натуральное золото и лаковое покрытие..."
                            value={newOrnament.description}
                            onChange={(e) => setNewOrnament({ ...newOrnament, description: e.target.value })}
                            className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#f7f5f0]"
                          />
                        </div>

                        <div>
                          <label className="block text-[#a3b1a8] mb-1">URL Изображения:</label>
                          <input
                            type="url"
                            required
                            value={newOrnament.image}
                            onChange={(e) => setNewOrnament({ ...newOrnament, image: e.target.value })}
                            className="w-full bg-[#0a1b12] border border-[#c5a059]/30 rounded-lg px-3 py-2 text-[#f7f5f0]"
                          />
                        </div>

                        <div className="pt-2 flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setShowAddOrnamentModal(false)}
                            className="px-4 py-2 rounded-lg bg-[#0a1b12] border border-[#c5a059]/20 text-[#a3b1a8]"
                          >
                            Отмена
                          </button>
                          <button
                            type="submit"
                            className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold"
                          >
                            Сохранить
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={handleSaveAll}
                    className="py-3.5 px-8 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Сохранить Все Изменения</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB: CONTACT PHONES MANAGEMENT */}
            {activeTab === 'contacts' && (
              <div className="p-4 sm:p-8 space-y-6 flex-1 overflow-y-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#c5a059]/20 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#e2d1a6] font-mono flex items-center gap-2">
                      Управление Телефонными Номерами
                    </h3>
                    <p className="text-xs text-[#a3b1a8] mt-0.5">
                      Настройка номеров телефонов, отображаемых на сайте и в меню связи.
                    </p>
                  </div>

                  <button
                    onClick={handleSaveAll}
                    className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Save className="w-4 h-4" />
                    <span>Сохранить Номера</span>
                  </button>
                </div>

                {/* Add New Phone Form */}
                <form
                  onSubmit={handleAddContactPhone}
                  className="bg-[#0c1c14] p-4 sm:p-5 rounded-2xl border border-[#c5a059]/30 flex flex-col sm:flex-row items-end gap-3"
                >
                  <div className="flex-1 w-full space-y-1">
                    <label className="text-[11px] text-[#c5a059] font-mono block">
                      Номер телефона:
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+7 (915) 176-17-16"
                      value={newPhoneNum}
                      onChange={(e) => setNewPhoneNum(e.target.value)}
                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2 text-xs text-[#f7f5f0] font-mono focus:outline-none focus:border-[#e2d1a6]"
                    />
                  </div>

                  <div className="flex-1 w-full space-y-1">
                    <label className="text-[11px] text-[#c5a059] font-mono block">
                      Название отдела / Служба:
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Отдел Заказов 24/7"
                      value={newPhoneLabel}
                      onChange={(e) => setNewPhoneLabel(e.target.value)}
                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-2 text-xs text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto py-2.5 px-5 rounded-xl bg-[#132d20] border border-[#c5a059]/50 text-[#e2d1a6] hover:bg-[#1b382a] font-bold text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Добавить Телефон</span>
                  </button>
                </form>

                {/* Existing Phone Numbers List */}
                <div className="space-y-3">
                  {editableContacts.map((phone) => (
                    <div
                      key={phone.id}
                      className="bg-[#0c1c14] p-4 rounded-2xl border border-[#c5a059]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                        <div>
                          <label className="text-[10px] text-[#a3b1a8] font-mono uppercase block mb-1">
                            Номер
                          </label>
                          <input
                            type="text"
                            value={phone.number}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditableContacts((prev) =>
                                prev.map((p) => (p.id === phone.id ? { ...p, number: val } : p))
                              );
                            }}
                            className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-3 py-1.5 text-xs text-[#e2d1a6] font-mono font-bold focus:outline-none focus:border-[#e2d1a6]"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-[#a3b1a8] font-mono uppercase block mb-1">
                            Отдел / Описание
                          </label>
                          <input
                            type="text"
                            value={phone.label}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditableContacts((prev) =>
                                prev.map((p) => (p.id === phone.id ? { ...p, label: val } : p))
                              );
                            }}
                            className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-3 py-1.5 text-xs text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryPhone(phone.id)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                            phone.isPrimary
                              ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300 font-bold'
                              : 'bg-[#08140e] border-[#c5a059]/30 text-[#a3b1a8] hover:text-[#e2d1a6]'
                          }`}
                        >
                          {phone.isPrimary ? '★ Основной' : 'Сделать основным'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteContactPhone(phone.id)}
                          className="p-2 rounded-lg bg-[#08140e] border border-rose-900/50 text-rose-400 hover:bg-rose-950/80 transition-all cursor-pointer"
                          title="Удалить номер"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: ONLINE CHATS MANAGEMENT */}
            {activeTab === 'chats' && (() => {
              const activeSession = chatSessions.find((s) => s.id === selectedSessionId) || chatSessions[0];
              const sessionMessages = activeSession ? activeSession.messages : [];

              return (
                <div className="p-4 sm:p-6 space-y-4 flex-1 flex flex-col h-full min-h-[520px]">
                  
                  {/* Top Bar / Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#08140e] p-4 rounded-2xl border border-[#c5a059]/30">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#e2d1a6] font-mono flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#c5a059]" />
                        <span>Онлайн-Консультации и Диалоги с Клиентами</span>
                      </h3>
                      <p className="text-xs text-[#a3b1a8]">
                        Выберите диалог слева для ответа конкретному клиенту. Сообщения передаются мгновенно.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowQuickRepliesModal(true)}
                      className="px-3.5 py-2 rounded-xl bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs hover:bg-[#1b382a] transition-all flex items-center gap-1.5 cursor-pointer font-mono whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>⚙️ Редактировать Готовые Ответы</span>
                    </button>
                  </div>

                  {/* Main Chat Work Area: Left Sidebar (Sessions List) + Right Main Area (Messages) */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 min-h-[380px] max-h-[500px]">
                    
                    {/* LEFT SIDEBAR: CLIENT DIALOGS LIST */}
                    <div className="md:col-span-4 bg-[#08140e] border border-[#c5a059]/20 rounded-2xl p-3 flex flex-col space-y-2 overflow-y-auto">
                      <div className="text-[11px] font-mono uppercase text-[#c5a059] font-bold tracking-wider px-2 py-1 flex items-center justify-between border-b border-[#c5a059]/15 pb-2">
                        <span>Список Клиентов ({chatSessions.length}):</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      </div>

                      {chatSessions.length === 0 ? (
                        <div className="text-center py-8 text-[#a3b1a8] text-xs font-mono">
                          Нет активных чатов
                        </div>
                      ) : (
                        chatSessions.map((session) => {
                          const isSelected = session.id === selectedSessionId;
                          const lastMsg = session.messages[session.messages.length - 1];

                          return (
                            <button
                              key={session.id}
                              type="button"
                              onClick={() => {
                                setSelectedSessionId(session.id);
                                if (onMarkSessionRead) onMarkSessionRead(session.id);
                              }}
                              className={`p-3 rounded-xl text-left transition-all border cursor-pointer font-mono flex flex-col space-y-1 relative ${
                                isSelected
                                  ? 'bg-[#132d20] border-[#e2d1a6] text-[#f7f5f0] shadow-md'
                                  : 'bg-[#0a1b12] border-[#c5a059]/15 text-[#a3b1a8] hover:border-[#c5a059]/40 hover:text-[#f7f5f0]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-[#e2d1a6] truncate max-w-[170px]">
                                  {session.clientName}
                                </span>
                                {session.unreadForAdmin && (
                                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-[#08140e] flex-shrink-0 animate-pulse" />
                                )}
                              </div>

                              {session.phone && (
                                <div className="text-[10px] text-[#a3b1a8]">{session.phone}</div>
                              )}

                              {lastMsg && (
                                <p className="text-[11px] text-[#c2cbbe] line-clamp-1 opacity-80 pt-1 border-t border-white/5">
                                  {lastMsg.sender === 'admin' ? 'Вы: ' : ''}{lastMsg.text}
                                </p>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>

                    {/* RIGHT MAIN AREA: SELECTED CLIENT DIALOG */}
                    <div className="md:col-span-8 bg-[#08140e] border border-[#c5a059]/20 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                      
                      {/* Selected Client Sub-Header */}
                      {activeSession && (
                        <div className="flex items-center justify-between border-b border-[#c5a059]/20 pb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 font-mono text-xs font-bold">
                              <User className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#f7f5f0] font-mono">
                                {activeSession.clientName}
                              </div>
                              <div className="text-[10px] text-[#a3b1a8] font-mono">
                                {activeSession.phone || 'Сессия на сайте'}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onClearChatSession(activeSession.id)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#132d20] border border-rose-500/30 text-rose-300 text-[11px] font-mono hover:bg-rose-950/50 transition-all flex items-center gap-1 cursor-pointer"
                            title="Очистить диалог с этим клиентом"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Очистить переписку</span>
                          </button>
                        </div>
                      )}

                      {/* Chat Messages Log */}
                      <div className="flex-1 overflow-y-auto space-y-3 pr-1 min-h-[220px] max-h-[300px]">
                        {sessionMessages.length === 0 ? (
                          <div className="text-center py-12 text-[#a3b1a8] text-xs font-mono">
                            История переписки с этим клиентом пуста. Напишите первое сообщение ниже.
                          </div>
                        ) : (
                          sessionMessages.map((msg) => (
                            <div
                              key={msg.id}
                              className={`flex items-start gap-2.5 ${
                                msg.sender === 'user' ? 'justify-start' : 'justify-end'
                              }`}
                            >
                              {msg.sender === 'user' && (
                                <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 flex-shrink-0 text-xs font-bold font-mono">
                                  <User className="w-3.5 h-3.5" />
                                </div>
                              )}

                              <div
                                className={`max-w-[80%] p-3 rounded-2xl text-xs font-mono leading-relaxed ${
                                  msg.sender === 'user'
                                    ? 'bg-[#0c1c14] border border-[#c5a059]/40 text-[#f7f5f0] rounded-tl-none shadow-md'
                                    : 'bg-gradient-to-r from-[#c5a059] to-[#8c6d2d] text-[#08140e] font-semibold rounded-tr-none shadow-md'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-4 mb-1 border-b border-current/10 pb-1">
                                  <span className="font-bold text-[9px] uppercase tracking-wider opacity-80">
                                    {msg.sender === 'user' ? activeSession?.clientName || 'Клиент' : 'Администратор (Вы)'}
                                  </span>
                                  <span className="text-[9px] opacity-70 font-normal">
                                    {msg.time}
                                  </span>
                                </div>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                              </div>

                              {msg.sender === 'admin' && (
                                <div className="w-7 h-7 rounded-lg bg-[#c5a059]/20 border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] flex-shrink-0 text-xs font-bold font-mono">
                                  <Trees className="w-3.5 h-3.5" />
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>

                      {/* QUICK REPLIES CHIPS BAR */}
                      <div className="space-y-1.5 pt-2 border-t border-[#c5a059]/20">
                        <div className="text-[10px] text-[#c5a059] font-mono font-bold uppercase flex items-center justify-between">
                          <span>Вставить готовый ответ:</span>
                          <button
                            type="button"
                            onClick={() => setShowQuickRepliesModal(true)}
                            className="text-[10px] text-[#a3b1a8] hover:text-[#e2d1a6] underline cursor-pointer"
                          >
                            Редактировать шаблоны
                          </button>
                        </div>

                        <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none">
                          {quickReplies.map((qr) => (
                            <button
                              key={qr.id}
                              type="button"
                              onClick={() => setAdminReplyText(qr.text)}
                              className="px-2.5 py-1 rounded-lg bg-[#132d20] border border-[#c5a059]/30 text-[#e2d1a6] text-[11px] font-mono hover:bg-[#1b382a] hover:border-[#e2d1a6] whitespace-nowrap transition-all cursor-pointer flex items-center gap-1"
                              title={qr.text}
                            >
                              <span>{qr.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Reply Form */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!adminReplyText.trim() || !activeSession) return;
                          onSendAdminMessage(activeSession.id, adminReplyText.trim());
                          setAdminReplyText('');
                        }}
                        className="flex items-center gap-2 pt-1"
                      >
                        <input
                          type="text"
                          value={adminReplyText}
                          onChange={(e) => setAdminReplyText(e.target.value)}
                          placeholder={`Напишите ответ клиенту ${activeSession?.clientName || ''}...`}
                          className="flex-1 bg-[#0a1b12] border border-[#c5a059]/40 rounded-xl px-3.5 py-2.5 text-xs text-[#f7f5f0] placeholder-[#a3b1a8] focus:outline-none focus:border-[#e2d1a6] font-mono"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-110 transition-all cursor-pointer shadow-lg flex items-center gap-1.5 font-mono whitespace-nowrap"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Отправить</span>
                        </button>
                      </form>

                    </div>

                  </div>

                </div>
              );
            })()}

            {/* QUICK REPLIES MANAGER MODAL */}
            {showQuickRepliesModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                <div className="bg-paper-card border border-[#c5a059]/40 rounded-3xl max-w-2xl w-full p-6 space-y-6 text-[#f7f5f0] shadow-2xl relative font-mono">
                  
                  <div className="flex justify-between items-center border-b border-[#c5a059]/20 pb-4">
                    <h3 className="text-lg font-bold text-[#e2d1a6] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#c5a059]" />
                      <span>Редактирование Готовых Ответов</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowQuickRepliesModal(false)}
                      className="p-1.5 rounded-full bg-[#08140e] border border-[#c5a059]/30 text-[#e2d1a6] hover:text-[#f7f5f0]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Existing Quick Replies List */}
                  <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                    {editableQuickReplies.map((qr, index) => (
                      <div
                        key={qr.id}
                        className="bg-[#08140e] border border-[#c5a059]/30 rounded-xl p-3 space-y-2"
                      >
                        <div className="flex justify-between items-center gap-2">
                          <input
                            type="text"
                            value={qr.title}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditableQuickReplies((prev) =>
                                prev.map((item, idx) => (idx === index ? { ...item, title: val } : item))
                              );
                            }}
                            placeholder="Заголовок кнопочки (напр., 👋 Приветствие)"
                            className="bg-[#0c1c14] border border-[#c5a059]/30 rounded-lg px-3 py-1 text-xs text-[#e2d1a6] font-bold focus:outline-none focus:border-[#e2d1a6] w-full"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setEditableQuickReplies((prev) => prev.filter((_, idx) => idx !== index));
                            }}
                            className="p-1.5 bg-rose-950/60 border border-rose-500/40 text-rose-300 rounded-lg hover:bg-rose-900 cursor-pointer"
                            title="Удалить этот шаблон"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <textarea
                          rows={2}
                          value={qr.text}
                          onChange={(e) => {
                            const val = e.target.value;
                            setEditableQuickReplies((prev) =>
                              prev.map((item, idx) => (idx === index ? { ...item, text: val } : item))
                            );
                          }}
                          placeholder="Текст готового ответа клиенту..."
                          className="w-full bg-[#0c1c14] border border-[#c5a059]/20 rounded-lg p-2.5 text-xs text-[#f7f5f0] focus:outline-none focus:border-[#e2d1a6]"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Add New Quick Reply Form */}
                  <div className="bg-[#0c1c14] p-3.5 rounded-2xl border border-[#c5a059]/30 space-y-2">
                    <span className="text-xs font-bold text-[#c5a059] flex items-center gap-1">
                      <Plus className="w-3.5 h-3.5" />
                      Добавить новый шаблон ответа:
                    </span>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Заголовок (например, 🌲 Сроки бронирования)"
                        value={newQuickTitle}
                        onChange={(e) => setNewQuickTitle(e.target.value)}
                        className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg px-3 py-1.5 text-xs text-[#f7f5f0]"
                      />
                      <textarea
                        rows={2}
                        placeholder="Текст быстрого ответа..."
                        value={newQuickText}
                        onChange={(e) => setNewQuickText(e.target.value)}
                        className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-lg p-2 text-xs text-[#f7f5f0]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newQuickTitle.trim() || !newQuickText.trim()) {
                            alert('Укажите заголовок и текст ответа');
                            return;
                          }
                          setEditableQuickReplies((prev) => [
                            ...prev,
                            { id: `qr-${Date.now()}`, title: newQuickTitle.trim(), text: newQuickText.trim() }
                          ]);
                          setNewQuickTitle('');
                          setNewQuickText('');
                        }}
                        className="w-full py-2 bg-[#132d20] border border-[#c5a059]/40 text-[#e2d1a6] text-xs rounded-xl font-bold hover:bg-[#1b382a] cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Добавить шаблон</span>
                      </button>
                    </div>
                  </div>

                  {/* Modal Action Buttons */}
                  <div className="flex justify-end gap-3 pt-2 border-t border-[#c5a059]/20">
                    <button
                      type="button"
                      onClick={() => setShowQuickRepliesModal(false)}
                      className="px-4 py-2.5 rounded-xl bg-[#08140e] border border-[#c5a059]/30 text-[#a3b1a8] text-xs cursor-pointer"
                    >
                      Отмена
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSaveQuickReplies(editableQuickReplies);
                        setShowQuickRepliesModal(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-bold text-xs hover:brightness-110 shadow-lg cursor-pointer"
                    >
                      Сохранить Все Шаблоны
                    </button>
                  </div>

                </div>
              </div>
            )}


            {/* TAB 4: SECURITY / CHANGE PIN */}
            {activeTab === 'security' && (
              <div className="p-6 sm:p-12 max-w-lg mx-auto w-full space-y-6 flex-1">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#132d20] border border-[#c5a059]/40 flex items-center justify-center text-[#e2d1a6] mx-auto">
                    <KeyRound className="w-6 h-6 text-[#c5a059]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#f7f5f0]">
                    Смена Защитного PIN-Кода
                  </h3>
                  <p className="text-xs text-[#c2cbbe] font-normal leading-relaxed">
                    Установите персональный секретный код для доступа к управлению «Хвойного Двора».
                  </p>
                </div>

                <form onSubmit={handleChangePinSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#c5a059] font-mono mb-1">
                      Текущий PIN-код:
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Введите текущий PIN"
                      value={oldPinInput}
                      onChange={(e) => setOldPinInput(e.target.value)}
                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-[#f7f5f0] font-mono tracking-widest text-center text-sm focus:outline-none focus:border-[#e2d1a6]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#c5a059] font-mono mb-1">
                      Новый PIN-код:
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Минимум 4 символа"
                      value={newPinInput}
                      onChange={(e) => setNewPinInput(e.target.value)}
                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-[#f7f5f0] font-mono tracking-widest text-center text-sm focus:outline-none focus:border-[#e2d1a6]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#c5a059] font-mono mb-1">
                      Повторите новый PIN-код:
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="Подтверждение"
                      value={confirmPinInput}
                      onChange={(e) => setConfirmPinInput(e.target.value)}
                      className="w-full bg-[#08140e] border border-[#c5a059]/30 rounded-xl px-4 py-3 text-[#f7f5f0] font-mono tracking-widest text-center text-sm focus:outline-none focus:border-[#e2d1a6]"
                    />
                  </div>

                  {pinChangeMsg && (
                    <div
                      className={`p-3 rounded-xl border text-xs text-center font-mono ${
                        pinChangeMsg.type === 'success'
                          ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                          : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                      }`}
                    >
                      {pinChangeMsg.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e2d1a6] to-[#c5a059] text-[#08140e] font-semibold text-sm hover:brightness-105 transition-all shadow-xl shadow-[#c5a059]/15 cursor-pointer mt-2"
                  >
                    Сохранить Новый PIN
                  </button>
                </form>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
