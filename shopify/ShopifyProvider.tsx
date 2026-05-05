import React, { ReactNode } from 'react';
import { ShopifyProvider as HydrogenProvider } from '@shopify/hydrogen-react';

interface Props {
  children: ReactNode;
}

export function ShopifyProvider({ children }: Props) {
  const storeDomain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || 'palstyle48-103.myshopify.com';
  const publicStorefrontToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_API_TOKEN || '';
  const storefrontApiVersion = '2024-01';

  if (!publicStorefrontToken) {
    console.warn('[Shopify] Missing VITE_SHOPIFY_STOREFRONT_API_TOKEN. Running in Mock Mode.');
    return <>{children}</>;
  }

  return (
    <HydrogenProvider
      storeDomain={`https://${storeDomain}`}
      storefrontToken={publicStorefrontToken}
      storefrontApiVersion={storefrontApiVersion}
      countryIsoCode="US"
      languageIsoCode="EN"
    >
      {children}
    </HydrogenProvider>
  );
}
