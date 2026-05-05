
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHOPIFY_STORE_DOMAIN: string
  readonly VITE_SHOPIFY_STOREFRONT_API_TOKEN: string
  readonly SHOPIFY_ADMIN_API_TOKEN: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
