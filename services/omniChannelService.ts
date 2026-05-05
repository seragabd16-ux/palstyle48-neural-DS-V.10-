
import { IntegrationNode, Order, Customer } from '../types';

// MOCK API RESPONSES FOR SIMULATION
export const INTEGRATIONS: IntegrationNode[] = [
  { 
    id: 'int_trendyol', 
    name: 'Trendyol Seller', 
    platform: 'trendyol', 
    status: 'active', 
    lastSync: '2 min ago',
    dataPoints: { orders: 1240, customers: 850, messages: 12 }
  },
  { 
    id: 'int_tiktok', 
    name: 'TikTok Shop', 
    platform: 'tiktok', 
    status: 'idle', 
    lastSync: '1 hour ago',
    dataPoints: { orders: 450, customers: 300, messages: 85 }
  },
  { 
    id: 'int_shopify', 
    name: 'Shopify Core', 
    platform: 'shopify', 
    status: 'active', 
    lastSync: 'Live',
    dataPoints: { orders: 5200, customers: 4100, messages: 0 }
  },
  { 
    id: 'int_meta', 
    name: 'Meta Ads & Msg', 
    platform: 'meta', 
    status: 'active', 
    lastSync: 'Live',
    dataPoints: { orders: 0, customers: 1200, messages: 342 }
  }
];

export const OmniService = {
  
  // 1. SYNC CATALOG (Push Products to All Platforms)
  syncCatalog: async (platform: string) => {
    console.log(`[Omni] Pushing Catalog to ${platform}...`);
    await new Promise(r => setTimeout(r, 2000)); // Simulate API latency
    return { success: true, itemsSynced: 48 };
  },

  // 2. SIPHON DATA (Pull Orders/Customers)
  siphonData: async () => {
    await new Promise(r => setTimeout(r, 3000));
    return {
      newOrders: 12,
      newCustomers: 8,
      revenueUpdate: 1450.00
    };
  },

  // 3. AUTO-REPLY (AI Chatbot Logic)
  autoReply: async (messageId: string, platform: string) => {
    await new Promise(r => setTimeout(r, 1500));
    return { status: 'sent', reply: "Welcome to Palstyle48. Your inquiry has been logged. An operative will be with you shortly." };
  }
};
