import fetch from 'node-fetch';

async function test() {
  const res = await fetch('http://localhost:3000/api/shopify/analytics');
  const json = await res.json();
  console.log(json);
}

test();
