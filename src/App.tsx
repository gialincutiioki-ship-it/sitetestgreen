/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CHRISTMAS_TREES, DEFAULT_SERVICE_PRICES } from './data/trees';
import { HANDCRAFTED_ORNAMENTS } from './data/ornaments';
import { ChristmasTree, CartItem, CartAddons, HandcraftedOrnament, ServicePrices, ContactPhone, ChatMessage, ChatSession, QuickReply, VIPOrderForm } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CeilingVisualizer } from './components/CeilingVisualizer';
import { Catalog } from './components/Catalog';
import { HandcraftedOrnamentsSection } from './components/HandcraftedOrnamentsSection';
import { VipDeliverySection } from './components/VipDeliverySection';
import { SpecialProjects } from './components/SpecialProjects';
import { TreeDetailModal } from './components/TreeDetailModal';
import { DesignerConsultationModal } from './components/DesignerConsultationModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminModal } from './components/AdminModal';
import { ContactHubModal } from './components/ContactHubModal';
import { OpeningRibbonModal } from './components/OpeningRibbonModal';
import { FloatingPhoneWidget } from './components/FloatingPhoneWidget';
import { FloatingCartWidget } from './components/FloatingCartWidget';
import { Footer } from './components/Footer';

const INITIAL_CONTACT_PHONES: ContactPhone[] = [
  { id: 'p1', number: '+7 (915) 176-17-16', label: 'Главный Отдел Заказов (24/7)', isPrimary: true },
  { id: 'p2', number: '+7 (495) 888-00-99', label: 'VIP Консьерж & Флорист', isPrimary: false }
];

export default function App() {
  // Trees state with localStorage persistence
  const [trees, setTrees] = useState<ChristmasTree[]>(() => {
    try {
      const saved = localStorage.getItem('maison_custom_trees');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load custom trees from localStorage:', e);
    }
    return CHRISTMAS_TREES;
  });

  // Contact Phones state with localStorage persistence
  const [contactPhones, setContactPhones] = useState<ContactPhone[]>(() => {
    try {
      const saved = localStorage.getItem('maison_custom_contacts');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load contact phones:', e);
    }
    return INITIAL_CONTACT_PHONES;
  });

  // Quick Replies (Canned Responses) state
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>(() => {
    try {
      const saved = localStorage.getItem('maison_quick_replies');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load quick replies:', e);
    }
    return [
      {
        id: 'qr-1',
        title: '👋 Приветствие',
        text: 'Здравствуйте! Рады приветствовать вас в Салоне «Хвойный Двор». Какой вариант ели или украшений вас интересует?'
      },
      {
        id: 'qr-2',
        title: '✨ 3D-Примерка',
        text: 'Мы предлагаем бесплатную выездную 3D-примерку: привезем 2-3 ели разной высоты напрямую к вашей усадьбе!'
      },
      {
        id: 'qr-3',
        title: '🛡️ Гарантия свежести',
        text: 'Наши пихты Нордмана отбираются в датском питомнике вручную. Даем 100% гарантию стойкости хвои до конца января.'
      },
      {
        id: 'qr-4',
        title: '🚚 Условия доставки',
        text: 'Доставка по Москве и области осуществляется нашими спец-фургонами. Бесшумный подъем на этаж и установка входят в VIP-пакет.'
      }
    ];
  });

  const handleSaveQuickReplies = (updated: QuickReply[]) => {
    setQuickReplies(updated);
    try {
      localStorage.setItem('maison_quick_replies', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save quick replies:', e);
    }
  };

  // Active User Session ID for current user's chat (resets/refreshes per session, while history stays in admin)
  const [activeUserSessionId, setActiveUserSessionId] = useState<string>(() => {
    try {
      const saved = sessionStorage.getItem('maison_active_user_session_id');
      if (saved) return saved;
    } catch (e) {
      console.error('Failed to read active user session ID:', e);
    }
    const initialId = `session-user-${Date.now()}`;
    try {
      sessionStorage.setItem('maison_active_user_session_id', initialId);
    } catch (e) {}
    return initialId;
  });

  // Multiple Chat Sessions state with localStorage persistence
  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    let list: ChatSession[] = [];
    try {
      const saved = localStorage.getItem('maison_chat_sessions');
      if (saved) list = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load chat sessions:', e);
    }

    if (!list || list.length === 0) {
      list = [
        {
          id: 'session-client-2',
          clientName: 'Екатерина В. (Рублёво-Успенское)',
          phone: '+7 (985) 412-88-90',
          lastUpdated: Date.now() - 1800000,
          unreadForAdmin: true,
          messages: [
            {
              id: 'msg-c2-1',
              sender: 'user',
              text: 'Добрый день! Подскажите, есть ли в наличии датская ель высотой 3.5 метра с пышной кроной?',
              time: '14:20',
              timestamp: Date.now() - 1800000
            },
            {
              id: 'msg-c2-2',
              sender: 'admin',
              text: 'Здравствуйте, Екатерина! Да, в наличии осталась Премиум Нордман 3.5м из Императорской коллекции. Можем забронировать.',
              time: '14:25',
              timestamp: Date.now() - 1500000
            }
          ]
        },
        {
          id: 'session-client-3',
          clientName: 'Михаил (Особняк Барвиха)',
          phone: '+7 (903) 771-00-55',
          lastUpdated: Date.now() - 86400000,
          unreadForAdmin: false,
          messages: [
            {
              id: 'msg-c3-1',
              sender: 'user',
              text: 'Интересует наряжение ели под ключ в золотых и хрустальных тонах.',
              time: 'Вчера',
              timestamp: Date.now() - 86400000
            }
          ]
        }
      ];
    }

    // Ensure active session exists in loaded sessions
    const activeId = sessionStorage.getItem('maison_active_user_session_id') || `session-user-${Date.now()}`;
    if (!list.some((s) => s.id === activeId)) {
      list.unshift({
        id: activeId,
        clientName: `Онлайн Гость (#${activeId.slice(-4)})`,
        phone: 'Чат на сайте',
        lastUpdated: Date.now(),
        unreadForAdmin: false,
        messages: [
          {
            id: `msg-welcome-${activeId}`,
            sender: 'admin',
            text: 'Здравствуйте! Рады приветствовать вас в Салоне «Хвойный Двор». Задайте любой вопрос по выбору, размерам или оформлению.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timestamp: Date.now()
          }
        ]
      });
    }

    return list;
  });

  // Handler to start a new fresh user chat session (resets user view, but keeps all history in admin panel)
  const handleStartNewUserSession = () => {
    const newSessionId = `session-user-${Date.now()}`;
    setActiveUserSessionId(newSessionId);
    try {
      sessionStorage.setItem('maison_active_user_session_id', newSessionId);
    } catch (e) {}

    const newSession: ChatSession = {
      id: newSessionId,
      clientName: `Онлайн Гость (#${newSessionId.slice(-4)})`,
      phone: 'Чат на сайте',
      lastUpdated: Date.now(),
      unreadForAdmin: false,
      messages: [
        {
          id: `msg-welcome-${newSessionId}`,
          sender: 'admin',
          text: 'Здравствуйте! Рады приветствовать вас в Салоне «Хвойный Двор». Чем мы можем помочь вам сегодня?',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now()
        }
      ]
    };

    setChatSessions((prev) => {
      const updated = [newSession, ...prev];
      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save chat sessions:', e);
      }
      return updated;
    });
  };

  // Handler for saving orders to admin history
  const handleOrderSubmitted = (data: { form: VIPOrderForm; orderId: string; cart: CartItem[]; total: number }) => {
    const orderSessionId = `order-session-${Date.now()}`;
    const itemsSummary = data.cart.map((c) => `- ${c.tree?.name || 'Ель'} (${c.selectedHeightMeters ? `${c.selectedHeightMeters}м` : 'Украшение'}): ${c.quantity} шт.`).join('\n');

    const newOrderSession: ChatSession = {
      id: orderSessionId,
      clientName: data.form.fullName || 'VIP Заказчик',
      phone: data.form.phone || 'Не указан',
      lastUpdated: Date.now(),
      unreadForAdmin: true,
      messages: [
        {
          id: `msg-order-${Date.now()}`,
          sender: 'user',
          text: `📦 НОВЫЙ VIP-ЗАКАЗ [${data.orderId}]\nСумма: ${data.total.toLocaleString()} ₽\n\nСостав заказа:\n${itemsSummary}\n\nАдрес: ${data.form.city}, ${data.form.address}\nСлот доставки: ${data.form.deliveryTimeSlot}\nТип жилья: ${data.form.residenceType}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now()
        }
      ]
    };

    setChatSessions((prev) => {
      const updated = [newOrderSession, ...prev];
      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save order to admin history:', e);
      }
      return updated;
    });
  };

  // Handler for saving designer consultation request to admin history
  const handleConsultationSubmitted = (data: { name: string; phone: string; address: string; notes: string }) => {
    const consultSessionId = `consult-session-${Date.now()}`;
    const newConsultSession: ChatSession = {
      id: consultSessionId,
      clientName: data.name || 'Заявка на Дизайнера',
      phone: data.phone || 'Не указан',
      lastUpdated: Date.now(),
      unreadForAdmin: true,
      messages: [
        {
          id: `msg-consult-${Date.now()}`,
          sender: 'user',
          text: `✨ ЗАЯВКА НА ВЫЗОВ ДИЗАЙНЕРА\nКлиент: ${data.name}\nТелефон: ${data.phone}\nАдрес: ${data.address}\nПожелания: ${data.notes || 'Без комментариев'}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now()
        }
      ]
    };

    setChatSessions((prev) => {
      const updated = [newConsultSession, ...prev];
      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save consultation to admin history:', e);
      }
      return updated;
    });
  };

  const handleSendMessageFromUser = (text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };

    setChatSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id === activeUserSessionId) {
          return {
            ...s,
            lastUpdated: Date.now(),
            unreadForAdmin: true,
            messages: [...s.messages, newMsg]
          };
        }
        return s;
      });

      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save chat sessions:', e);
      }
      return updated;
    });
  };

  const handleSendMessageFromAdmin = (sessionId: string, text: string) => {
    const newMsg: ChatMessage = {
      id: `msg-admin-${Date.now()}`,
      sender: 'admin',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now()
    };

    setChatSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id === sessionId) {
          return {
            ...s,
            lastUpdated: Date.now(),
            unreadForAdmin: false,
            messages: [...s.messages, newMsg]
          };
        }
        return s;
      });

      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save chat sessions:', e);
      }
      return updated;
    });
  };

  const handleClearChatSession = (sessionId: string) => {
    setChatSessions((prev) => {
      const updated = prev.map((s) => {
        if (s.id === sessionId) {
          return { ...s, messages: [] };
        }
        return s;
      });

      try {
        localStorage.setItem('maison_chat_sessions', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to clear chat session:', e);
      }
      return updated;
    });
  };

  const handleMarkSessionRead = (sessionId: string) => {
    setChatSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, unreadForAdmin: false } : s))
    );
  };


  const [isContactHubOpen, setIsContactHubOpen] = useState(false);

  // Ornaments state with localStorage persistence
  const [ornaments, setOrnaments] = useState<HandcraftedOrnament[]>(() => {
    try {
      const saved = localStorage.getItem('maison_custom_ornaments');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load ornaments:', e);
    }
    return HANDCRAFTED_ORNAMENTS;
  });


  // Service prices state with localStorage persistence
  const [servicePrices, setServicePrices] = useState<ServicePrices>(() => {
    try {
      const saved = localStorage.getItem('maison_custom_service_prices');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load service prices:', e);
    }
    return DEFAULT_SERVICE_PRICES;
  });

  // Admin PIN state with localStorage persistence (Default: "2026")
  const [adminPin, setAdminPin] = useState<string>(() => {
    try {
      const savedPin = localStorage.getItem('maison_admin_pin');
      if (savedPin) return savedPin;
    } catch (e) {
      console.error('Failed to load admin pin:', e);
    }
    return '2026';
  });

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'initial-sample',
      itemType: 'tree',
      tree: trees[0] || CHRISTMAS_TREES[0],
      selectedHeightMeters: 2.25,
      heightPrice: 23600, // 29500 * 0.8
      unitPrice: 23600,
      addons: {
        forgedStand: true,
        warmLedLights: false,
        designerDecor: false,
        butlerInstallation: true,
        postHolidayPickup: false,
        removalBag: false
      },
      quantity: 1
    }
  ]);

  const [selectedTreeForModal, setSelectedTreeForModal] = useState<ChristmasTree | null>(null);
  const [isDesignerModalOpen, setIsDesignerModalOpen] = useState(false);
  const [isOpeningModalOpen, setIsOpeningModalOpen] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Save updated trees
  const handleSaveTrees = (updatedTrees: ChristmasTree[]) => {
    setTrees(updatedTrees);
    try {
      localStorage.setItem('maison_custom_trees', JSON.stringify(updatedTrees));
    } catch (e) {
      console.error('Failed to save custom trees:', e);
    }
  };

  // Reset trees to original
  const handleResetTrees = () => {
    setTrees(CHRISTMAS_TREES);
    try {
      localStorage.removeItem('maison_custom_trees');
    } catch (e) {
      console.error('Failed to reset custom trees:', e);
    }
  };

  // Save updated ornaments
  const handleSaveOrnaments = (updatedOrnaments: HandcraftedOrnament[]) => {
    setOrnaments(updatedOrnaments);
    try {
      localStorage.setItem('maison_custom_ornaments', JSON.stringify(updatedOrnaments));
    } catch (e) {
      console.error('Failed to save ornaments:', e);
    }
  };

  // Save updated service prices
  const handleSaveServicePrices = (updatedPrices: ServicePrices) => {
    setServicePrices(updatedPrices);
    try {
      localStorage.setItem('maison_custom_service_prices', JSON.stringify(updatedPrices));
    } catch (e) {
      console.error('Failed to save service prices:', e);
    }
  };

  // Update PIN code
  const handleChangePin = (newPin: string) => {
    setAdminPin(newPin);
    try {
      localStorage.setItem('maison_admin_pin', newPin);
    } catch (e) {
      console.error('Failed to save pin:', e);
    }
  };

  // Add tree to cart from Catalog
  const handleAddToCartFromCatalog = (tree: ChristmasTree, heightMeters: number) => {
    const opt = tree.heightOptions.find((o) => o.heightMeters === heightMeters) || tree.heightOptions[0];
    const newItemId = `${tree.id}-${heightMeters}-${Date.now()}`;
    const discountedPrice = Math.round(opt.priceRub * 0.8);

    const newItem: CartItem = {
      id: newItemId,
      itemType: 'tree',
      tree,
      selectedHeightMeters: heightMeters,
      heightPrice: discountedPrice,
      unitPrice: discountedPrice,
      addons: {
        forgedStand: true,
        warmLedLights: false,
        designerDecor: false,
        butlerInstallation: true,
        postHolidayPickup: false,
        removalBag: false
      },
      quantity: 1
    };

    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  // Add ornament to cart
  const handleAddOrnamentToCart = (ornament: HandcraftedOrnament) => {
    const discountedPrice = Math.round(ornament.priceRub * 0.8);
    const pseudoTree: ChristmasTree = {
      id: ornament.id,
      name: ornament.name,
      latinName: `Народный промысел: ${ornament.craftOrigin}`,
      origin: ornament.craftOrigin,
      type: 'ornament',
      grade: 'Ручная Работа',
      description: ornament.description,
      characteristics: [`Материал: ${ornament.material}`, `В комплекте: ${ornament.piecesCount} шт.`],
      fragranceRating: 5,
      needleDurabilityDays: 365,
      image: ornament.image,
      images: [ornament.image],
      rating: 5.0,
      popular: true,
      heightOptions: [{ heightMeters: 0, priceRub: discountedPrice, inStock: ornament.inStock, recommendedRoomHeight: 'Любая' }]
    };

    const newItem: CartItem = {
      id: `ornament-${ornament.id}-${Date.now()}`,
      itemType: 'ornament',
      tree: pseudoTree,
      ornament,
      selectedHeightMeters: 0,
      heightPrice: discountedPrice,
      unitPrice: discountedPrice,
      addons: {},
      quantity: 1
    };

    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  // Add tree with custom selected addons from Modal or Ceiling Visualizer
  const handleAddToCartWithAddons = (tree: ChristmasTree, heightMeters: number, addons: CartAddons) => {
    const opt = tree.heightOptions.find((o) => o.heightMeters === heightMeters) || tree.heightOptions[0];
    const newItemId = `${tree.id}-${heightMeters}-${Date.now()}`;
    const discountedPrice = Math.round(opt.priceRub * 0.8);

    const newItem: CartItem = {
      id: newItemId,
      itemType: 'tree',
      tree,
      selectedHeightMeters: heightMeters,
      heightPrice: discountedPrice,
      unitPrice: discountedPrice,
      addons,
      quantity: 1
    };

    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Save updated contact phones
  const handleSaveContactPhones = (updatedPhones: ContactPhone[]) => {
    setContactPhones(updatedPhones);
    try {
      localStorage.setItem('maison_custom_contacts', JSON.stringify(updatedPhones));
    } catch (e) {
      console.error('Failed to save contact phones:', e);
    }
  };

  const primaryContact = contactPhones.find((p) => p.isPrimary) || contactPhones[0] || { number: '+7 (915) 176-17-16' };

  return (
    <div className="min-h-screen bg-paper-dark font-sans text-[#f7f5f0] selection:bg-[#c5a059] selection:text-[#08140e]">
      
      {/* Header */}
      <Header
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenDesignerConsultation={() => setIsDesignerModalOpen(true)}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        primaryPhone={primaryContact.number}
        onOpenContactHub={() => setIsContactHubOpen(true)}
        onOpenOpeningModal={() => setIsOpeningModalOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenDesignerConsultation={() => setIsDesignerModalOpen(true)}
        />

        {/* Catalog */}
        <Catalog
          trees={trees}
          onOpenDetailModal={(tree) => setSelectedTreeForModal(tree)}
          onAddToCart={handleAddToCartFromCatalog}
        />

        {/* Ceiling & Tree Visualizer */}
        <CeilingVisualizer
          trees={trees}
          onSelectTreeAndHeight={(tree) => {
            setSelectedTreeForModal(tree);
          }}
        />

        {/* Handcrafted Ornaments Section */}
        <HandcraftedOrnamentsSection
          ornaments={ornaments}
          onAddToCart={handleAddOrnamentToCart}
        />

        {/* VIP Delivery & Butler Service Section */}
        <VipDeliverySection
          onOpenDesignerConsultation={() => setIsDesignerModalOpen(true)}
        />

        {/* Special Projects Showcase */}
        <SpecialProjects />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminModalOpen(true)} />

      {/* Floating Call & Contact Hub Widget */}
      <FloatingPhoneWidget
        onOpenContactHub={() => setIsContactHubOpen(false) || setIsContactHubOpen(true)}
        primaryPhone={primaryContact.number}
      />

      {/* Modals & Slide-over Drawers */}
      <ContactHubModal
        isOpen={isContactHubOpen}
        onClose={() => setIsContactHubOpen(false)}
        contactPhones={contactPhones}
        chatMessages={chatSessions.find((s) => s.id === activeUserSessionId)?.messages || []}
        onSendMessage={handleSendMessageFromUser}
        onStartNewSession={handleStartNewUserSession}
      />

      <TreeDetailModal
        tree={selectedTreeForModal}
        onClose={() => setSelectedTreeForModal(null)}
        onAddToCartWithAddons={handleAddToCartWithAddons}
        servicePrices={servicePrices}
      />

      <DesignerConsultationModal
        isOpen={isDesignerModalOpen}
        onClose={() => setIsDesignerModalOpen(false)}
        onConsultationSubmitted={handleConsultationSubmitted}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        servicePrices={servicePrices}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={() => setCart([])}
        servicePrices={servicePrices}
        onOrderSubmitted={handleOrderSubmitted}
      />

      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        trees={trees}
        onSaveTrees={handleSaveTrees}
        onResetTrees={handleResetTrees}
        currentPin={adminPin}
        onChangePin={handleChangePin}
        ornaments={ornaments}
        onSaveOrnaments={handleSaveOrnaments}
        servicePrices={servicePrices}
        onSaveServicePrices={handleSaveServicePrices}
        contactPhones={contactPhones}
        onSaveContactPhones={handleSaveContactPhones}
        chatSessions={chatSessions}
        onSendAdminMessage={handleSendMessageFromAdmin}
        onClearChatSession={handleClearChatSession}
        onMarkSessionRead={handleMarkSessionRead}
        quickReplies={quickReplies}
        onSaveQuickReplies={handleSaveQuickReplies}
      />

      <OpeningRibbonModal
        isOpen={isOpeningModalOpen}
        onClose={() => setIsOpeningModalOpen(false)}
        onOpenConsultation={() => setIsDesignerModalOpen(true)}
      />


    </div>
  );
}
