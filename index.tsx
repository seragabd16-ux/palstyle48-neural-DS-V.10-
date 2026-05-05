
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; 
import { useStore } from './store/useStore';
import { ShopifyProvider } from './shopify/ShopifyProvider';

const rootElement = document.getElementById('antigravity-root') || document.getElementById('root');

if (rootElement) {
  // 1. SHOPIFY DATA BRIDGE
  const shopData = (window as any).PALSTYLE_DATA;

  if (shopData) {
    console.log("%c[ANTIGRAVITY OS] // LINKED TO SHOPIFY KERNEL", "color: #0f0; background: #000; padding: 4px;");
    
    // Immediate Hydration
    if (shopData.products && shopData.products.length > 0) {
      useStore.getState().setProducts(shopData.products);
    }
  } else {
    console.warn("%c[ANTIGRAVITY OS] // OFFLINE MODE (MOCK DATA)", "color: #fbbf24; background: #000; padding: 4px;");
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ShopifyProvider>
        <App />
      </ShopifyProvider>
    </React.StrictMode>
  );
}
