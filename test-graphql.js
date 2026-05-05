import fetch from 'node-fetch';

async function test() {
  const params = {
    query: `query { shop { name } }`
  }
  const res = await fetch('http://localhost:3000/nexus/shopify-gateway', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params)
  });
  const json = await res.json();
  console.log('Nexus GraphQL proxy result:', json);
  
  const res2 = await fetch('http://localhost:3000/api/shopify/orders');
  console.log('Orders result:', await res2.json());
}

test();
