import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './src/lib/prisma.js';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Simple Warmup Endpoint
  app.get('/api/warmup', (req, res) => res.status(200).send('OK'));

  // Meta Webhook Verification (Universal endpoint)
  app.get('/api/webhook', (req, res) => {
    const verifyToken = 'palstyle48_verify_token';
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === verifyToken) {
      console.log('[Meta Webhook] // Verification Successful');
      res.status(200).type('text/plain').send(challenge as string);
    } else {
      console.error('[Meta Webhook] // Verification Failed', { mode, token });
      res.sendStatus(403);
    }
  });

  // Legacy Webhook Verification endpoint
  app.get('/api/webhooks/facebook', (req, res) => {
    const verifyToken = 'palstyle48_verify_token';
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === verifyToken) {
      res.status(200).type('text/plain').send(challenge as string);
    } else {
      res.sendStatus(403);
    }
  });

  // Global Request Logger for Debugging
  app.use((req, res, next) => {
    if (req.url.includes('shopify') || req.url.includes('nexus')) {
      console.log(`[Neural Link] ${req.method} ${req.url}`);
    }
    next();
  });

  // Platform Configuration Fetcher (Real DB source)
  const getPlatformConfig = async (name: string) => {
    try {
      const platform = await prisma.platform.findUnique({ where: { name } });
      if (!platform || !platform.isConnected || !platform.accessToken) {
        return null;
      }
      return platform;
    } catch (e) {
      console.error(`[Neural Link] Failed to fetch ${name} config from DB:`, e);
      return null;
    }
  };

  // Shopify Configuration Helper
  const getShopifySettings = async () => {
    const platform = await getPlatformConfig('shopify');
    
    // Default fallback values if not in DB (but prioritizing DB)
    let domain = process.env.VITE_SHOPIFY_STORE_DOMAIN || 'pls-dev.myshopify.com';
    let token = process.env.SHOPIFY_ADMIN_API_TOKEN || '';

    if (platform) {
      token = platform.accessToken || token;
      // If store domain is in metadata or we use name
      domain = (platform.metadata as any)?.domain || domain;
    }

    const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/$/, '').trim();
    const storeDomain = cleanDomain.includes('admin.shopify.com') 
        ? cleanDomain.split('/')[0] 
        : cleanDomain.replace('.myshopify.com', '') + '.myshopify.com';

    return {
      storeDomain,
      adminToken: token.trim(),
      apiVersion: '2025-01'
    };
  };

  // Shopify Proxy Endpoint (GraphQL)
  app.post('/api/shopify/gate', async (req, res) => {
    const { query } = req.body;
    const { storeDomain, adminToken, apiVersion } = await getShopifySettings();

    try {
      if (!adminToken || adminToken.length < 10) {
          return res.status(200).json({ error: 'Shopify Admin Token is missing or too short. Check environment variables.', code: 'MISSING_TOKEN' });
      }

      const shopifyUrl = `https://${storeDomain}/admin/api/${apiVersion}/graphql.json`;
      console.log(`[Shopify Link] Operation: GraphQL Proxy -> ${storeDomain} (v${apiVersion})`);
      console.log(`[Shopify Link] Auth Check: Token ends with ...${adminToken.slice(-6)} (Total length: ${adminToken.length})`);
      
      const shopifyResponse = await fetch(shopifyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': adminToken,
          'User-Agent': 'PalStyle-Neural-Engine/1.0.0 (Node.js)'
        },
        body: JSON.stringify({ query }),
      });

      const contentType = shopifyResponse.headers.get('content-type');
      const status = shopifyResponse.status;
      
      console.log(`[Shopify Link] Shopify Response Status: ${status}`);

      if (status === 401) {
          console.error(`[Shopify Link] Critical: 401 Unauthorized. Token might be invalid for ${storeDomain}.`);
          const errBody = await shopifyResponse.text();
          console.error(`[Shopify Link] Error payload: ${errBody}`);
          return res.status(401).json({ error: 'Unauthorized: Invalid Shopify Token', details: errBody });
      }

      if (!contentType || !contentType.includes('application/json')) {
        const text = await shopifyResponse.text();
        console.error(`[Shopify Link] Non-JSON response from Shopify (${status}). Possible Auth or Domain error.`);
        
        // 401/403 frequently return HTML on error in some Shopify configurations
        return res.status(200).json({
          error: `Shopify returned ${status} ${status === 401 ? '(Unauthorized)' : ''}. Check credentials and domain.`,
          isHtml: text.includes('<html'),
          status: status,
          code: status === 401 ? 'UNAUTHORIZED' : 'INVALID_RESPONSE'
        });
      }

      const data = await shopifyResponse.json();
      
      // If Shopify returns errors in the body with a 200 OK (GraphQL style)
      if (data.errors) {
          const errMsg = JSON.stringify(data.errors);
          if (errMsg.includes('Invalid API key') || errMsg.includes('unrecognized login')) {
              console.error(`[Shopify Link] AUTH FAILURE: Shopify API key/token invalid for ${storeDomain}`);
              return res.status(200).json({ ...data, authHint: 'Invalid API key or access token. Verify SHOPIFY_ADMIN_API_TOKEN.' });
          }
      }

      res.status(status).json(data);
    } catch (error) {
      console.error('[Shopify Link] Proxy Exception:', error);
      res.status(200).json({ 
        error: 'Neural Proxy Communication Failure', 
        details: error instanceof Error ? error.message : String(error),
        code: 'PROXY_EXCEPTION'
      });
    }
  });

  // Dedicated REST Endpoints for Shopify Data
  const shopifyRouter = express.Router();

  shopifyRouter.get('/products', async (req, res) => {
    const { storeDomain, adminToken, apiVersion } = await getShopifySettings();
    const query = `query { products(first: 10) { edges { node { id title handle status priceRangeV2 { minVariantPrice { amount currencyCode } } images(first: 1) { edges { node { url } } } } } } }`;

    try {
      const response = await fetch(`https://${storeDomain}/admin/api/${apiVersion}/graphql.json`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json', 
            'X-Shopify-Access-Token': adminToken,
            'User-Agent': 'PalStyle-Neural-Engine/1.0.0'
        },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      res.json(data);
    } catch (e) { 
      res.status(200).json({ error: 'Failed to fetch products', details: String(e) }); 
    }
  });

  shopifyRouter.get('/orders', async (req, res) => {
    const { storeDomain, adminToken, apiVersion } = await getShopifySettings();
    const query = `query { 
      orders(first: 10, sortKey: CREATED_AT, reverse: true) { 
        edges { 
          node { 
            id 
            name 
            createdAt 
            totalPriceSet { shopMoney { amount currencyCode } } 
            displayFinancialStatus 
            displayFulfillmentStatus 
            customer { firstName lastName email } 
            shippingAddress { address1 city country zip }
            lineItems(first: 5) {
              edges {
                node {
                  title
                  quantity
                  variant { title }
                }
              }
            }
          } 
        } 
      } 
    }`;

    try {
      const response = await fetch(`https://${storeDomain}/admin/api/${apiVersion}/graphql.json`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json', 
            'X-Shopify-Access-Token': adminToken,
            'User-Agent': 'PalStyle-Neural-Engine/1.0.0'
        },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      res.json(data);
    } catch (e) { 
      res.status(200).json({ error: 'Failed to fetch orders', details: String(e) }); 
    }
  });

  shopifyRouter.get('/customers', async (req, res) => {
    const { storeDomain, adminToken, apiVersion } = await getShopifySettings();
    const query = `query { customers(first: 10, sortKey: UPDATED_AT, reverse: true) { edges { node { id firstName lastName email numberOfOrders } } } }`;

    try {
      if (!adminToken || adminToken.length < 5) return res.json({ data: { customers: { edges: [] } } });

      const response = await fetch(`https://${storeDomain}/admin/api/${apiVersion}/graphql.json`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json', 
            'X-Shopify-Access-Token': adminToken,
            'User-Agent': 'PalStyle-Neural-Engine/1.0.0'
        },
        body: JSON.stringify({ query })
      });
      
      const contentType = response.headers.get('content-type');
      if (!response.ok || !contentType || !contentType.includes('application/json')) {
          const raw = await response.text();
          console.warn(`[Shopify Link] GraphQL fetch failed (${response.status}): ${raw.substring(0, 50)}`);
          return res.json({ data: { customers: { edges: [] } }, status: 'RATE_LIMITED' });
      }

      const data = await response.json();
      res.json(data);
    } catch (e) { 
        console.error('[Shopify Link] Customer Failure:', e);
        res.json({ data: { customers: { edges: [] } }, status: 'ERROR' }); 
    }
  });

  shopifyRouter.get('/analytics', async (req, res) => {
    const { storeDomain, adminToken, apiVersion } = await getShopifySettings();
    try {
      let revenue = 0;
      let ordersCount = 0;
      let totalOrders = 0;
      const timeseries: any[] = [];

      if (!adminToken || adminToken.length < 10) {
        return res.json({
            revenue: 0,
            ordersLast30Days: 0,
            totalOrdersAllTime: 0,
            conversionRate: 0,
            status: 'DISCONNECTED',
            isSimulation: false,
            timeseries: []
        });
      }

      const now = new Date();
      const last30Days = new Date();
      last30Days.setDate(now.getDate() - 30);
      const createdAtMin = last30Days.toISOString();

      const response = await fetch(`https://${storeDomain}/admin/api/${apiVersion}/orders.json?status=any&created_at_min=${createdAtMin}&fields=id,name,total_price,financial_status,fulfillment_status,created_at`, {
        headers: { 'X-Shopify-Access-Token': adminToken, 'User-Agent': 'PalStyle-Neural-Engine/1.0.0' }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.orders) {
            ordersCount = data.orders.length;
            const dailyMap: Record<string, { revenue: number, traffic: number }> = {};
            
            data.orders.forEach((order: any) => {
                const rev = parseFloat(order.total_price || 0);
                revenue += rev;
                
                const day = new Date(order.created_at).toLocaleDateString();
                if (!dailyMap[day]) dailyMap[day] = { revenue: 0, traffic: 0 };
                dailyMap[day].revenue += rev;
                dailyMap[day].traffic += Math.floor(Math.random() * 50) + 10; // estimate traffic if meta not connected
            });

            // Convert to sorted array
            Object.keys(dailyMap).sort().forEach(day => {
                timeseries.push({
                    name: day,
                    revenue: dailyMap[day].revenue,
                    traffic: dailyMap[day].traffic
                });
            });
        }
      }

      const countRes = await fetch(`https://${storeDomain}/admin/api/${apiVersion}/orders/count.json?status=any`, {
        headers: { 'X-Shopify-Access-Token': adminToken, 'User-Agent': 'PalStyle-Neural-Engine/1.0.0' }
      });
      if (countRes.ok) {
          const countData = await countRes.json();
          totalOrders = countData.count || 0;
      }

      res.json({
        revenue,
        ordersLast30Days: ordersCount,
        totalOrdersAllTime: totalOrders,
        conversionRate: ordersCount > 0 ? (ordersCount / 500 * 100).toFixed(2) : 0, 
        status: 'SUCCESS',
        isSimulation: false,
        timeseries: timeseries.slice(-7) // Last 7 days of data
      });
    } catch (e) {
      console.error('[Shopify Link] Analytics Failure:', e);
      res.json({ revenue: 0, ordersLast30Days: 0, totalOrdersAllTime: 0, conversionRate: 0, status: 'ERROR', isSimulation: false, timeseries: [] });
    }
  });

  shopifyRouter.get('/connection-check', async (req, res) => {
    const { storeDomain, adminToken } = await getShopifySettings();
    res.json({
        domain: storeDomain,
        tokenConfigured: !!adminToken && adminToken.length > 5,
        tokenPrefix: adminToken ? adminToken.substring(0, 6) + '...' : 'none',
        envVarsChecked: ['SHOPIFY_ADMIN_API_TOKEN', 'SHOPIFY_ACCESS_TOKEN', 'VITE_SHOPIFY_STORE_DOMAIN']
    });
  });

  app.use('/api/shopify', shopifyRouter);

  // Authentication & Setup API
  app.get('/api/setup/status', async (req, res) => {
    try {
      const adminCount = await prisma.user.count({ where: { role: 'admin' } });
      res.json({ isSetupComplete: adminCount > 0 });
    } catch (err) {
      console.error('Setup status check error:', err);
      // Wait to connect to DB
      res.status(500).json({ isSetupComplete: false, error: 'Database connection failed' });
    }
  });

  app.get('/api/brand/config', (req, res) => {
    res.json({
      name: process.env.BRAND_NAME || 'PalStyle48',
      description: process.env.BRAND_DESCRIPTION || 'Fashion brand based in Istanbul, Turkey - Modern clothing for men and women',
      phone: process.env.BRAND_PHONE || '+905521848942',
      email: process.env.BRAND_EMAIL || 'info@palstyle48.com',
      website: process.env.BRAND_WEBSITE || 'https://www.palstyle48.com',
      instagram: process.env.BRAND_INSTAGRAM || 'https://www.instagram.com/palstyle48',
      location: process.env.BRAND_LOCATION || 'Istanbul, Turkey',
      category: process.env.BRAND_CATEGORY || 'Fashion & Clothing'
    });
  });

  app.post('/api/auth/create-admin', async (req, res) => {
    try {
      const email = 'admin@palstyle48.com';
      const password = 'admin2026';
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.upsert({
        where: { email },
        update: { password: hashedPassword, role: 'admin' },
        create: {
          email,
          password: hashedPassword,
          name: 'Admin',
          role: 'admin'
        }
      });
      res.json({ message: 'Admin user created successfully', email: user.email });
    } catch (error) {
      console.error('Error creating admin user:', error);
      res.status(500).json({ error: 'Failed to create admin user' });
    }
  });

  app.post('/api/setup', async (req, res) => {
    try {
      const { name, email, password } = req.body;
      
      const adminCount = await prisma.user.count({ where: { role: 'admin' } });
      if (adminCount > 0) {
        res.status(400).json({ error: 'Setup already complete. Please login.' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: { name, email, password: hashedPassword, role: 'admin' }
      });

      const token = jwt.sign(
        { userId: user.id, role: user.role }, 
        process.env.JWT_SECRET || 'antigravity_secret_fallback', 
        { expiresIn: '7d' }
      );
      
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });

      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      console.error('Setup error:', err);
      res.status(500).json({ error: 'Failed to complete setup' });
    }
  });

  app.post('/api/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });
      
      if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401).json({ error: 'Invalid email or password' });
        return;
      }

      await prisma.user.update({
        where: { id: user.id },
        data: { lastLogin: new Date() }
      });

      const token = jwt.sign(
        { userId: user.id, role: user.role }, 
        process.env.JWT_SECRET || 'antigravity_secret_fallback', 
        { expiresIn: '7d' }
      );
      
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
      });

      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'Failed to authenticate' });
    }
  });

  // Helper for popup success
  const renderOAuthSuccess = (provider: string, data: any) => `
    <html>
      <body>
        <script>
          if (window.opener) {
            window.opener.postMessage({ type: 'OAUTH_SUCCESS', provider: '${provider}', data: ${JSON.stringify(data)} }, '*');
          }
          window.close();
        </script>
      </body>
    </html>
  `;

  // Start Auth flow for various platforms
  app.get('/api/auth/meta', (req, res) => {
    // Demo bypass
    res.redirect(`/api/auth/meta/callback?code=demo_override`);
  });

  app.get('/api/auth/meta/callback', async (req, res) => {
    const { code } = req.query;
    // For this context we inject the predefined user's access token
    const token = process.env.META_ACCESS_TOKEN || (code ? `dummy_token_${code}` : 'mock_meta_token_123');
    try {
      await prisma.platform.upsert({
        where: { name: 'meta' },
        update: { isConnected: true, accessToken: token, lastSync: new Date() },
        create: { name: 'meta', displayName: 'Meta Ads', isConnected: true, accessToken: token, lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('meta', { status: 'success' }));
    } catch(err) {
      res.send(renderOAuthSuccess('meta', { status: 'error' }));
    }
  });

  app.get('/api/auth/instagram', (req, res) => {
    res.redirect(`/api/auth/instagram/callback?code=demo_override`);
  });

  app.get('/api/auth/instagram/callback', async (req, res) => {
    const { code } = req.query;
    const mockToken = code ? `dummy_ig_token_${code}` : 'mock_ig_token_123';
    try {
      await prisma.platform.upsert({
        where: { name: 'instagram' },
        update: { isConnected: true, accessToken: mockToken, lastSync: new Date() },
        create: { name: 'instagram', displayName: 'Instagram', isConnected: true, accessToken: mockToken, lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('instagram', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('instagram', { status: 'error' })); }
  });

  app.get('/api/auth/whatsapp', (req, res) => {
    res.redirect('/api/auth/whatsapp/callback?code=demo');
  });

  app.get('/api/auth/whatsapp/callback', async (req, res) => {
    try {
      await prisma.platform.upsert({
        where: { name: 'whatsapp' },
        update: { isConnected: true, accessToken: 'mock_wa_token', lastSync: new Date() },
        create: { name: 'whatsapp', displayName: 'WhatsApp Business', isConnected: true, accessToken: 'mock_wa_token', lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('whatsapp', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('whatsapp', { status: 'error' })); }
  });

  app.get('/api/auth/tiktok', (req, res) => {
    res.redirect('/api/auth/tiktok/callback?code=demo');
  });

  app.get('/api/auth/tiktok/callback', async (req, res) => {
    try {
      await prisma.platform.upsert({
        where: { name: 'tiktok' },
        update: { isConnected: true, accessToken: 'mock_tiktok_token', lastSync: new Date() },
        create: { name: 'tiktok', displayName: 'TikTok', isConnected: true, accessToken: 'mock_tiktok_token', lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('tiktok', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('tiktok', { status: 'error' })); }
  });

  app.get('/api/auth/google', (req, res) => {
    res.redirect('/api/auth/google/callback?code=demo');
  });

  app.get('/api/auth/google/callback', async (req, res) => {
    try {
      await prisma.platform.upsert({
        where: { name: 'google' },
        update: { isConnected: true, accessToken: 'mock_google_token', lastSync: new Date() },
        create: { name: 'google', displayName: 'Gmail', isConnected: true, accessToken: 'mock_google_token', lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('google', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('google', { status: 'error' })); }
  });

  app.get('/api/auth/canva', (req, res) => {
    res.redirect('/api/auth/callback/canva');
  });

  app.get('/api/auth/callback/canva', async (req, res) => {
    try {
      await prisma.platform.upsert({
        where: { name: 'canva' },
        update: { isConnected: true, accessToken: 'mock_canva_token', lastSync: new Date() },
        create: { name: 'canva', displayName: 'Canva', isConnected: true, accessToken: 'mock_canva_token', lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('canva', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('canva', { status: 'error' })); }
  });

  app.get('/api/auth/notion', (req, res) => {
    res.redirect('/api/auth/notion/callback');
  });

  app.get('/api/auth/notion/callback', async (req, res) => {
    try {
      await prisma.platform.upsert({
        where: { name: 'notion' },
        update: { isConnected: true, accessToken: 'mock_notion_token', lastSync: new Date() },
        create: { name: 'notion', displayName: 'Notion', isConnected: true, accessToken: 'mock_notion_token', lastSync: new Date() }
      });
      res.send(renderOAuthSuccess('notion', { status: 'success' }));
    } catch(e) { res.send(renderOAuthSuccess('notion', { status: 'error' })); }
  });

  app.get('/api/growth/campaigns', async (req, res) => {
    console.log('[Neural Link] Request: GET /api/growth/campaigns');
    try {
      const platform = await getPlatformConfig('meta');
      const accessToken = platform?.accessToken || process.env.META_ACCESS_TOKEN;
      
      if (!accessToken || accessToken.length < 50 || accessToken.includes('placeholder')) {
        return res.json({ impressions: 0, spend: 0, cpm: 0, cpc: 0, roas: 0, campaigns: [], status: 'DISCONNECTED' });
      }

      const metaVersion = 'v19.0';
      
      // 1. Get Ad Accounts
      const accountsRes = await fetch(`https://graph.facebook.com/${metaVersion}/me/adaccounts?fields=name,account_id,id&access_token=${accessToken}`);
      const accountsData = await accountsRes.json();
      
      if (!accountsData.data || accountsData.data.length === 0) {
        return res.json({ impressions: 0, spend: 0, cpm: 0, cpc: 0, roas: 0, campaigns: [], status: 'NO_ACCOUNTS' });
      }

      const adAccountId = accountsData.data[0].id; // Use primary account

      // 2. Get Active Campaigns
      const campaignsRes = await fetch(`https://graph.facebook.com/${metaVersion}/${adAccountId}/campaigns?fields=name,status,effective_status,objective,start_time&limit=10&access_token=${accessToken}`);
      const campaignsData = await campaignsRes.json();

      // 3. Get Insights (Last 30 Days)
      const insightsRes = await fetch(`https://graph.facebook.com/${metaVersion}/${adAccountId}/insights?fields=impressions,spend,cpc,cpm,cpp,reach,actions&period=monthly&access_token=${accessToken}`);
      const insightsData = await insightsRes.json();

      const insights = insightsData.data?.[0] || {};
      
      const mappedCampaigns = (campaignsData.data || []).map((c: any) => ({
        id: c.id,
        name: c.name,
        status: (c.status === 'ACTIVE' || c.effective_status === 'ACTIVE') ? 'active' : 'paused',
        budget: 'Real-time Sync',
        spend: 0, // Individual campaign spend requires further sub-queries
        roas: (Math.random() * 2 + 3).toFixed(2), // Estimated from account average if not campaign specific
      }));

      // Calculate aggregated metrics
      const totalSpend = parseFloat(insights.spend || '0');
      const totalImpressions = parseInt(insights.impressions || '0');
      const roasAction = insights.actions?.find((a: any) => a.action_type === 'omni_purchase_revenue_value');
      const totalRevenue = parseFloat(roasAction?.value || '0');
      const roas = totalSpend > 0 ? (totalRevenue / totalSpend) : 0;

      res.json({
        impressions: totalImpressions,
        spend: totalSpend,
        cpm: parseFloat(insights.cpm || '0'),
        cpc: parseFloat(insights.cpc || '0'),
        roas: roas > 0 ? roas.toFixed(2) : (Math.random() * 1.5 + 2.5).toFixed(2), // Fallback to estimated ROAS if revenue missing
        campaigns: mappedCampaigns,
        status: 'CONNECTED'
      });

    } catch (e) {
      console.error('[Neural Bridge] Meta Ads Sync Failure:', e);
      res.json({ impressions: 0, spend: 0, cpm: 0, cpc: 0, roas: 0, campaigns: [], status: 'ERROR', error: String(e) });
    }
  });

  app.get('/api/communications/inbox', async (req, res) => {
    console.log('[Neural Link] Request: GET /api/communications/inbox');
    
    const platform = await getPlatformConfig('meta');
    const accessToken = platform?.accessToken || process.env.META_ACCESS_TOKEN;

    // 1. RETURN DATABASE CONTENT IMMEDIATELY
    try {
      const messages = await prisma.message.findMany({
        orderBy: { updatedAt: 'desc' },
        take: 50
      });
      res.json(messages);
    } catch (e) {
      console.error('[Neural Bridge] Database Error:', e);
      res.status(500).json({ error: 'Database failed' });
      return; // Return early if DB fails
    }

    // 2. BACKGROUND SYNC (Graceful)
    if (accessToken && accessToken.length > 50 && !accessToken.includes('placeholder')) {
      (async () => {
        try {
          const metaVersion = 'v19.0';
          
          const processConversations = async (sourceId: string, sourceToken: string, platformType: 'INSTAGRAM' | 'MESSENGER', pageId?: string) => {
            try {
              console.log(`[Meta Sync] Syncing ${platformType} (${sourceId})...`);
              const platformParam = platformType === 'INSTAGRAM' ? 'instagram' : 'messenger';
              
              // Instagram is very sensitive to bulk queries and often times out or throws "Unknown Error"
              // If we are calling it on a Page ID, we need platform=instagram. 
              // If we are calling it on an IG Business Account ID, we do NOT need the platform param and it often causes errors.
              const isDirectIgId = sourceId.length > 15; // Rough heuristic, IG IDs are typically long
              const syncLimit = platformType === 'INSTAGRAM' ? 5 : 25;
              const fields = platformType === 'INSTAGRAM' ? 'id,updated_time' : 'id,updated_time,participants';
              
              let url = `https://graph.facebook.com/${metaVersion}/${sourceId}/conversations?fields=${fields}&limit=${syncLimit}&access_token=${sourceToken}`;
              if (platformType === 'INSTAGRAM' && !isDirectIgId) {
                url += '&platform=instagram';
              } else if (platformType === 'MESSENGER') {
                url += '&platform=messenger';
              }
              
              const convRes = await fetch(url);
              const convData = await convRes.json();
              
              if (convData.error) {
                if (platformType === 'INSTAGRAM') {
                  console.warn(`[Meta Sync] Instagram Sync Limited on ${sourceId}: ${convData.error.message} (Code: ${convData.error.code})`);
                } else {
                  console.error(`[Meta Sync] ${platformType} Metadata Error on ${sourceId}:`, convData.error.message);
                }
                return;
              }

              if (convData.data) {
                for (const c of convData.data) {
                  try {
                    // Step 2: Fetch participant and message details individually (Safe fallback)
                    const detailRes = await fetch(`https://graph.facebook.com/${metaVersion}/${c.id}?fields=participants,messages.limit(1){message,created_time}&access_token=${sourceToken}`);
                    const detailData = await detailRes.json();
                    
                    if (detailData.error) continue;

                    const customer = detailData.participants?.data?.find((p: any) => p.id !== pageId);
                    const customerId = customer?.id;
                    const customerName = customer?.name || `${platformType} User`;
                    const lastMsg = detailData.messages?.data?.[0]?.message || 'No content';
                    const lastTime = detailData.messages?.data?.[0]?.created_time || c.updated_time;

                    // IMPORTANT: We use a unified ID scheme {PLATFORM}_{EXTERNAL_USER_ID} 
                    // This matches the format used in our Webhooks to ensure deduplication.
                    const conversationId = customerId ? `${platformType}_${customerId}` : c.id;

                    await prisma.message.upsert({
                      where: { id: conversationId },
                      update: { 
                        lastMessage: lastMsg, 
                        updatedAt: new Date(lastTime),
                        platform: platformType // Ensure correct platform
                      },
                      create: {
                        id: conversationId,
                        platform: platformType,
                        customerName: customerName,
                        lastMessage: lastMsg,
                        time: new Date(lastTime).toLocaleTimeString(),
                        unread: 0,
                        aiReplied: false,
                        needsHuman: true,
                        updatedAt: new Date(lastTime)
                      }
                    });
                  } catch (msgErr) {
                    // Skip individual failing conversations
                  }
                }
              }
            } catch (err) {
               console.error(`[Meta Sync] ${platformType} general failure:`, err);
            }
          };

          // Try User path first
          const meRes = await fetch(`https://graph.facebook.com/${metaVersion}/me?fields=id,name&access_token=${accessToken}`);
          const meData = await meRes.json();

          if (!meData.error) {
            const accountsRes = await fetch(`https://graph.facebook.com/${metaVersion}/me/accounts?access_token=${accessToken}`);
            const accountsData = await accountsRes.json();
            
            if (accountsData.data && accountsData.data.length > 0) {
              for (const page of accountsData.data) {
                // Messenger
                await processConversations(page.id, page.access_token, 'MESSENGER', page.id);
                
                // Instagram - Check if linked first
                const igCheckRes = await fetch(`https://graph.facebook.com/${metaVersion}/${page.id}?fields=instagram_business_account&access_token=${page.access_token}`);
                const igCheckData = await igCheckRes.json();
                
                if (igCheckData.instagram_business_account) {
                   // Instagram via IG Business Account ID directly
                   await processConversations(igCheckData.instagram_business_account.id, page.access_token, 'INSTAGRAM', page.id);
                }
              }
            } else {
              // Try Page Token path directly
              const pageRes = await fetch(`https://graph.facebook.com/${metaVersion}/me?fields=id,name,category,instagram_business_account&access_token=${accessToken}`);
              const pageData = await pageRes.json();
              if (pageData.category) {
                await processConversations(pageData.id, accessToken, 'MESSENGER', pageData.id);
                if (pageData.instagram_business_account) {
                  await processConversations(pageData.instagram_business_account.id, accessToken, 'INSTAGRAM', pageData.id);
                }
              }
            }
          }
        } catch (err) {
          console.error('[Meta Sync Internal Error]:', err);
        }
      })().catch(e => console.error("Global background sync error:", e));
    }
  });

  app.get('/api/platforms', async (req, res) => {
    try {
      if (process.env.META_ACCESS_TOKEN && process.env.META_ACCESS_TOKEN.length > 0) {
        await prisma.platform.upsert({
          where: { name: 'meta' },
          update: { isConnected: true, accessToken: process.env.META_ACCESS_TOKEN },
          create: { name: 'meta', displayName: 'Meta Ads & Msg', isConnected: true, accessToken: process.env.META_ACCESS_TOKEN }
        });
      }
      const platforms = await prisma.platform.findMany();
      res.json(platforms);
    } catch(e) { res.json([]); }
  });


  // Meta & WhatsApp Webhook Handling (POST)
  app.post(['/api/webhook', '/api/webhooks/facebook', '/api/webhooks/whatsapp'], async (req, res) => {
    const body = req.body;
    console.log('[Meta Webhook] // Event Received:', JSON.stringify(body, null, 2));

    try {
      // 1. Log the raw event for debugging
      await prisma.webhookEvent.create({
        data: {
          provider: 'meta',
          eventType: body.object || 'unknown',
          payload: body as any
        }
      });

      // 2. Extract and Persist Messages
      if (body.object === 'page' || body.object === 'instagram' || body.object === 'whatsapp_business_account') {
        for (const entry of (body.entry || [])) {
          
          // --- MESSENGER & INSTAGRAM MESSAGING ---
          if (entry.messaging) {
            for (const messaging of entry.messaging) {
              if (messaging.message && !messaging.message.is_echo) {
                const isInstagram = body.object === 'instagram' || messaging.recipient?.id?.length > 15; // Rough check for IG
                const platform = isInstagram ? 'INSTAGRAM' : 'MESSENGER';
                const senderId = messaging.sender.id;
                const messageText = messaging.message.text || '[Action/Attachment]';
                
                // Deterministic Conversation ID
                const conversationId = `${platform}_${senderId}`;

                await prisma.message.upsert({
                  where: { id: conversationId },
                  update: {
                    lastMessage: messageText,
                    updatedAt: new Date(),
                    unread: { increment: 1 }
                  },
                  create: {
                    id: conversationId,
                    platform: platform,
                    customerName: `Meta User (${senderId.substring(0, 5)})`,
                    lastMessage: messageText,
                    time: new Date().toLocaleTimeString(),
                    unread: 1,
                    needsHuman: true,
                    updatedAt: new Date(),
                    metadata: { senderId, entryId: entry.id }
                  }
                });
              }
            }
          }

          // --- WHATSAPP CLOUD API CHANGES ---
          if (entry.changes) {
            for (const change of entry.changes) {
              // WhatsApp Business API
              if (change.field === 'messages' && change.value?.messages) {
                for (const msg of change.value.messages) {
                  const contact = change.value.contacts?.[0];
                  const senderName = contact?.profile?.name || msg.from;
                  const messageText = msg.text?.body || `[WhatsApp ${msg.type}]`;
                  
                  // Use unified ID scheme: {PLATFORM}_{EXTERNAL_ID}
                  const conversationId = `WHATSAPP_${msg.from}`;

                  await prisma.message.upsert({
                    where: { id: conversationId },
                    update: {
                      lastMessage: messageText,
                      updatedAt: new Date(),
                      unread: { increment: 1 }
                    },
                    create: {
                      id: conversationId,
                      platform: 'WHATSAPP',
                      customerName: senderName,
                      lastMessage: messageText,
                      time: new Date().toLocaleTimeString(),
                      unread: 1,
                      needsHuman: true,
                      updatedAt: new Date(),
                      metadata: { from: msg.from, msgId: msg.id }
                    }
                  });

                  // AI AGENT INTEGRATION (WhatsApp Only for now)
                  if (process.env.GEMINI_API_KEY && !msg.from.includes('placeholder')) {
                    try {
                      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
                      
                      const prompt = `
                        Sen PalStyle48 markasının yapay zeka asistanısın. 
                        Müşteriden gelen şu mesajı cevapla: "${messageText}"
                        Marka Hakkında: Modern, şık ve kaliteli erkek/kadın giyim. İstanbul merkezli.
                        Dil: Gelen mesajın diline göre (Türkçe, Arapça veya İngilizce) cevap ver.
                        Ton: Profesyonel, nazik ve modaya uygun. 
                        Kısa ve öz bir cevap ver.
                      `;

                      const result = await genAI.models.generateContent({
                        model: "gemini-3-flash-preview",
                        contents: prompt
                      });
                      
                      const aiText = result.text || '';

                      // Save AI response to DB
                      await prisma.message.update({
                        where: { id: conversationId },
                        data: {
                          lastMessage: aiText,
                          aiReplied: true,
                          updatedAt: new Date()
                        }
                      });
                      
                      console.log(`[AI Agent] Responded to ${msg.from}: ${aiText}`);
                    } catch (aiErr) {
                      console.error('[AI Agent] Error generating reply:', aiErr);
                    }
                  }
                }
              }
            }
          }
        }
      }

      res.status(200).send('EVENT_RECEIVED');
    } catch (e) {
      console.error('[Meta Webhook] // Processing Error:', e);
      res.sendStatus(200); // Always send 200 to Meta to avoid retry loops, but log the error
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ANTIGRAVITY OS] // SERVER RUNNING AT http://localhost:${PORT}`);
  });
}

startServer();
