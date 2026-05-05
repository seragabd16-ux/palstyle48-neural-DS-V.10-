import 'dotenv/config';
import fetch from 'node-fetch';

async function test() {
  const token = process.env.META_ACCESS_TOKEN;
  console.log('Testing Meta Graph API with token...');
  const res = await fetch(`https://graph.facebook.com/v19.0/me?access_token=${token}`);
  const json = await res.json();
  console.log('Result:', json);
}
test();
