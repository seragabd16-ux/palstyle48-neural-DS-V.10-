
export interface Product {
  id: string;
  name: string;
  title?: string; // Add title as optional for compatibility
  price: number;
  image: string;
  images?: string[];
  colors?: string[];
  colorImages?: Record<string, string[]>;
  category: string;
  description: string;
  stock: number;
  barcode?: string;
  trends?: { 
    platform: 'tiktok' | 'instagram'; 
    score: number; 
    audio_hook?: string 
  };
  details?: string[];
  hoverImage?: string; // Add hoverImage
}

export interface IntegrationNode {
  id: string;
  name: string;
  platform: 'shopify' | 'trendyol' | 'tiktok' | 'meta' | 'whatsapp';
  status: 'active' | 'syncing' | 'error' | 'idle';
  lastSync: string;
  dataPoints: {
    orders: number;
    customers: number;
    messages: number;
  };
  icon?: any;
}

export interface AI_Agent {
  id: string;
  name: string;
  role: 'MARKETING' | 'SUPPORT' | 'ANALYST' | 'MESSAGING';
  status: 'online' | 'thinking' | 'idle' | 'ACTIVE' | 'IDLE' | 'TRAINING';
  currentTask?: string;
  efficiency: number;
  suggestion?: string; // Add suggestion
  neuralInsight?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  platform: 'Trendyol' | 'Shopify' | 'App' | 'TikTok';
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  date: string;
  items: { name: string; quantity: number; variant?: string }[];
  shippingAddress: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  totalSpent: number;
  orderCount: number;
  lastOrderDate: string;
  status: 'VIP' | 'Regular' | 'New' | 'Whale' | 'Lead' | 'At-Risk';
  location: string;
  sourcePlatform: 'Shopify' | 'Trendyol' | 'TikTok' | 'Manual' | 'Instagram' | 'WhatsApp' | 'Meta Lead'; // Add Instagram
  ltv?: number; // Add ltv
  tier?: string; // Add tier
}

export interface AutomationRule {
  id: string;
  name: string;
  type: 'WHATSAPP' | 'EMAIL' | 'SYSTEM';
  trigger: 'ORDER_CREATED' | 'STOCK_LOW' | 'CUSTOMER_VIP' | 'INCOMING_MESSAGE';
  isActive: boolean;
  template: string;
  stats: {
    executed: number;
    successRate: number;
  };
}

export interface AutomationLog {
  id: string;
  timestamp: string;
  ruleName: string;
  action: string;
  status: 'SUCCESS' | 'FAILED';
  details: string;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: 'MARKETING' | 'UTILITY' | 'AUTHENTICATION';
  language: string;
  status: 'APPROVED' | 'REJECTED' | 'PENDING';
  components: Array<{
    type: 'HEADER' | 'BODY' | 'BUTTONS' | 'FOOTER';
    format?: 'IMAGE' | 'VIDEO' | 'TEXT';
    text?: string;
  }>;
}

export interface Campaign {
  id: string;
  name: string;
  platform: 'Meta' | 'TikTok' | 'Google' | 'Snapchat';
  status: 'ACTIVE' | 'PAUSED' | 'LEARNING' | 'COMPLETED';
  budget: number;
  spend: number;
  roas: number;
  conversions: number;
  aiOptimization: boolean;
}

export interface ContentPost {
  id: string;
  title: string;
  platform: 'Instagram' | 'TikTok' | 'Twitter';
  type: 'Reel' | 'Story' | 'Post';
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED';
  scheduledDate: string;
  caption: string;
  mediaUrl: string;
  aiGenerated: boolean;
}

export interface AnalyticsData {
  date: string;
  revenue: number;
  visitors: number;
  conversionRate: number;
}
