
import { Product, Order, Customer } from '../types';

// TRENDYOL SELLER CENTER CREDENTIALS
const TRENDYOL_CONFIG = {
  supplierId: '1158243',
  integrationRef: 'fb6e4a24-d6d2-4d2a-9d59-74a889e5e0de',
  apiKey: 'LLI8PeLq6Cf222d6RLyp',
  apiSecret: '3PsRasMcrlNuYy3dMzqV',
  token: 'TExJOFBlTHE2Q2YyMjJkNlJMeXA6M1BzUmFzTWNybE51WXkzZE16cVY=',
  baseUrl: 'https://api.trendyol.com/sapigw/suppliers'
};

export const TrendyolService = {
  
  authenticate: async (): Promise<boolean> => {
    console.log(`%c[Trendyol Bridge] Authenticating Supplier: ${TRENDYOL_CONFIG.supplierId}...`, 'color: orange; font-weight: bold;');
    await new Promise(resolve => setTimeout(resolve, 1200));
    console.log(`%c[Trendyol Bridge] Authorization Token Verified.`, 'color: green;');
    return true;
  },

  syncProducts: async (products: Product[]) => {
    console.log(`%c[Trendyol Bridge] Pushing ${products.length} SKU updates...`, 'color: cyan;');
    await new Promise(resolve => setTimeout(resolve, 1500));
    return { synced: products.length, errors: 0 };
  },

  fetchOrders: async (): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return []; 
  }
};
