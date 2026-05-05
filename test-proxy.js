import fetch from 'node-fetch';

async function testProxy() {
    console.log('Testing local Shopify proxy...');
    const query = `query { shop { name } }`;
    try {
        const res = await fetch('http://localhost:3000/nexus/shopify-gateway', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query })
        });
        const data = await res.json();
        console.log('Proxy Response:', JSON.stringify(data));
    } catch (e) {
        console.error('Proxy Error:', e);
    }
}

testProxy();
