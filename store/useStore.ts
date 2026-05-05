
import { create } from 'zustand';
import { Product, CartItem, Order, Customer, IntegrationNode, AI_Agent } from '../types';
import { INTEGRATIONS } from '../services/omniChannelService';
import { ShopifyService } from '../services/shopifyService';

export interface Message {
  id: string;
  platform: 'WHATSAPP' | 'INSTAGRAM' | 'MESSENGER' | 'TIKTOK';
  customerName: string;
  lastMessage: string;
  time: string;
  unread: number;
  aiReplied: boolean;
  needsHuman: boolean;
}

// CLEAN DATASETS (NO MORE SIMULATION)
const MOCK_PRODUCTS: Product[] = [];
const MOCK_ORDERS: Order[] = [];
const MOCK_CUSTOMERS: Customer[] = [];
const MOCK_MESSAGES: Message[] = [];
const MOCK_CAMPAIGNS: any[] = [];
const MOCK_CONTENT: any[] = [];
const MOCK_ANALYTICS: any[] = [];

interface StoreState {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  messages: Message[];
  cart: CartItem[];
  integrations: IntegrationNode[];
  aiAgents: AI_Agent[];
  campaigns: any[];
  contentPosts: any[];
  analyticsData: any[];
  
  isAdmin: boolean;
  isCartOpen: boolean;
  isMenuOpen: boolean;
  isSearchOpen: boolean;
  searchQuery: string;
  quickViewProduct: Product | null;
  theme: 'dark' | 'light';
  language: 'en' | 'tr' | 'ar';
  currency: 'USD' | 'TRY';
  dashboardView: 'overview' | 'marketing' | 'sales' | 'ai-war-room' | 'inventory' | 'orders' | 'crm' | 'omni-nexus' | 'growth-matrix' | 'omni-messages' | 'content-studio' | 'system-config' | 'auto-marketing' | 'calendar-email' | 'master-agent';
  shopifyStatus: 'idle' | 'loading' | 'success' | 'error';
  shopifyError: string | null;
  simulationMode: boolean;
  metaAdsStatus: 'idle' | 'loading' | 'success' | 'error';
  metaAdsData: any | null;
  
  setProducts: (products: Product[]) => void;
  addCampaign: (campaign: any) => void;
  toggleSimulationMode: () => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateProductStock: (id: string, newStock: number) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  toggleAdmin: () => void;
  toggleTheme: () => void;
  setDashboardView: (view: StoreState['dashboardView']) => void;
  addToCart: (product: Product, size?: string, customization?: any) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  toggleCart: () => void;
  setCartOpen: (isOpen: boolean) => void;
  toggleMenu: () => void;
  toggleSearch: () => void;
  setSearchQuery: (query: string) => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  setLanguage: (lang: 'en' | 'tr' | 'ar') => void;
  setCurrency: (curr: 'USD' | 'TRY') => void;
  
  syncPlatform: (platformId: string) => void;
  setAgentStatus: (agentId: string, status: AI_Agent['status']) => void;
  fetchShopifyData: () => Promise<void>;
  fetchMessages: () => Promise<void>;
  fetchCampaigns: () => Promise<void>;
  dismissShopifyError: () => void;
}

export const useStore = create<StoreState>((set) => ({
  products: MOCK_PRODUCTS,
  orders: MOCK_ORDERS,
  customers: MOCK_CUSTOMERS,
  messages: [],
  campaigns: [],
  contentPosts: [],
  analyticsData: [],
  cart: [],
  integrations: INTEGRATIONS,
  aiAgents: [
    { id: 'agent_marketing', name: 'ECHO', role: 'MARKETING', status: 'online', efficiency: 98, suggestion: 'Awaiting real data to optimize marketing strategy.' },
    { id: 'agent_support', name: 'AEGIS', role: 'SUPPORT', status: 'idle', efficiency: 95, suggestion: 'Connect your channels to start managing customer support.' },
    { id: 'agent_analyst', name: 'ORACLE', role: 'ANALYST', status: 'thinking', efficiency: 99, suggestion: 'Once platforms are connected, I will analyze your sales growth.' },
    { id: 'agent_messaging', name: 'HERMES', role: 'MESSAGING', status: 'online', efficiency: 97, suggestion: 'Connect Meta/WhatsApp to automate your responses.' },
  ],
  isAdmin: false,
  isCartOpen: false,
  isMenuOpen: false,
  isSearchOpen: false,
  searchQuery: '',
  quickViewProduct: null,
  theme: 'dark',
  language: 'ar',
  currency: 'USD',
  dashboardView: 'overview',
  shopifyStatus: 'idle',
  shopifyError: null,
  simulationMode: false, // Default to false as requested
  metaAdsStatus: 'idle',
  metaAdsData: null,

  fetchShopifyData: async () => {
    set({ shopifyStatus: 'loading', shopifyError: null });
    try {
      // Parallel fetch for all core data
      const [shopifyProducts, shopifyOrders, shopifyCustomers] = await Promise.all([
        ShopifyService.fetchProducts(),
        ShopifyService.fetchOrders(),
        ShopifyService.fetchCustomers()
      ]);
      
      // Secondary parallel fetch for communications and marketing
      const useStoreRef = useStore.getState();
      Promise.all([
        useStoreRef.fetchMessages(),
        useStoreRef.fetchCampaigns()
      ]);

      if (shopifyProducts && shopifyProducts.length > 0) {
        set({ 
            products: shopifyProducts, 
            orders: shopifyOrders || [],
            customers: shopifyCustomers || [],
            shopifyStatus: 'success' 
        });
      } else {
        set({ shopifyStatus: 'error', shopifyError: 'Shopify is not connected or catalog is empty.' });
      }
    } catch (error) {
      set({ shopifyStatus: 'error', shopifyError: error instanceof Error ? error.message : 'Unknown error' });
    }
  },

  fetchCampaigns: async () => {
    set({ metaAdsStatus: 'loading' });
    try {
      const res = await fetch('/api/growth/campaigns');
      if (res.ok) {
        const data = await res.json();
        set({ 
          metaAdsData: data, 
          campaigns: data.campaigns || [],
          metaAdsStatus: data.status === 'CONNECTED' ? 'success' : 'error' 
        });
      } else {
        set({ metaAdsStatus: 'error' });
      }
    } catch (e) {
      console.error("Meta Ads sync error", e);
      set({ metaAdsStatus: 'error' });
    }
  },

  fetchMessages: async () => {
    try {
      const res = await fetch('/api/communications/inbox');
      if (res.ok) {
        const data = await res.json();
        set({ messages: data || [] });
      }
    } catch (e) {
      console.error("Failed to fetch messages", e);
      set({ messages: [] });
    }
  },

  dismissShopifyError: () => set({ shopifyStatus: 'idle', shopifyError: null }),

  toggleSimulationMode: () => set((state) => ({ simulationMode: !state.simulationMode })),
  
  addCampaign: (campaign) => set((state) => ({ campaigns: [campaign, ...state.campaigns] })),
  
  setProducts: (newProducts) => set({ products: newProducts }),
  addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
  deleteProduct: (id) => set((state) => ({ products: state.products.filter(p => p.id !== id) })),
  
  updateProductStock: (id, newStock) => set((state) => ({
    products: state.products.map(p => p.id === id ? { ...p, stock: newStock } : p)
  })),
  updateOrderStatus: (id, status) => set((state) => ({
    orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
  })),
  
  toggleAdmin: () => set((state) => ({ isAdmin: !state.isAdmin })),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setDashboardView: (view) => set({ dashboardView: view }),
  
  addToCart: (product, size = 'M', customization) => set((state) => {
    const customId = customization ? `${product.id}-${size}-${JSON.stringify(customization)}` : `${product.id}-${size}`;
    let displayImage = product.image;
    if (customization?.color && product.colorImages && product.colorImages[customization.color]) {
        const variantImages = product.colorImages[customization.color];
        if (variantImages.length > 0) {
            displayImage = variantImages[0];
        }
    }
    const existing = state.cart.find(i => (i as any).customId === customId);
    if (existing) {
      return { 
        cart: state.cart.map(i => (i as any).customId === customId ? { ...i, quantity: i.quantity + 1 } : i), 
        isCartOpen: true 
      };
    }
    return { 
      cart: [...state.cart, { ...product, image: displayImage, quantity: 1, selectedSize: size, customization, customId } as any], 
      isCartOpen: true 
    };
  }),

  removeFromCart: (productId, size) => set((state) => ({ cart: state.cart.filter(item => !((item.id === productId) && ((item as any).selectedSize === size))) })),
  updateQuantity: (productId, size, quantity) => set((state) => ({ cart: state.cart.map(item => item.id === productId && (item as any).selectedSize === size ? { ...item, quantity: Math.max(1, quantity) } : item) })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  openQuickView: (product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),
  setLanguage: (lang) => set({ language: lang }),
  setCurrency: (curr) => set({ currency: curr }),

  syncPlatform: (platformId) => set((state) => ({
    integrations: state.integrations.map(node => 
        node.id === platformId ? { ...node, status: 'syncing' } : node
    )
  })),
  setAgentStatus: (agentId, status) => set((state) => ({
    aiAgents: state.aiAgents.map(agent => 
        agent.id === agentId ? { ...agent, status } : agent
    )
  }))
}));
