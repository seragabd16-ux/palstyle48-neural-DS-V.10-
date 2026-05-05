import fetch from 'node-fetch';

async function test(route) {
  const res = await fetch('http://localhost:3000' + route);
  const json = await res.json();
  console.log('['+route+']', JSON.stringify(json).substring(0, 500));
}

test('/api/shopify/customers');
test('/api/shopify/products');
test('/api/shopify/analytics');
