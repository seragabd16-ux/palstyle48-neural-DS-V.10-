import fetch from 'node-fetch';

async function test() {
  const res = await fetch('http://localhost:3000/api/shopify/orders');
  const json = await res.json();
  console.log(JSON.stringify(json).substring(0, 500));
}

test();
