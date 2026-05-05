import fetch from 'node-fetch';

async function test() {
  const query = `
      query getProducts {
        products(first: 50) {
          edges {
            node {
              id
              title
              handle
              descriptionHtml
              productType
              status
              totalInventory
              variants(first: 1) {
                edges {
                  node {
                    price
                  }
                }
              }
              images(first: 2) {
                edges {
                  node {
                    url
                  }
                }
              }
            }
          }
        }
      }
    `;
    
  const res = await fetch('http://localhost:3000/nexus/shopify-gateway', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query })
  });
  const json = await res.json();
  console.log(JSON.stringify(json).substring(0, 500));
}

test();
