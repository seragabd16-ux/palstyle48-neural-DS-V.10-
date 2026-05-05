console.log('DATABASE_URL starts with:', process.env.DATABASE_URL ? process.env.DATABASE_URL.substring(0, 5) : 'NONE');
console.log('SHOPIFY_ADMIN_API_TOKEN exists:', !!process.env.SHOPIFY_ADMIN_API_TOKEN);
