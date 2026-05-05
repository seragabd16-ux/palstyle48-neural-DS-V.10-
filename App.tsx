
import React, { useEffect, useState, Suspense, Component, ErrorInfo } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { KufiyaOverlay } from './components/KufiyaOverlay';
import { MenuOverlay } from './components/MenuOverlay';
import { CartDrawer } from './components/CartDrawer';
import { MobileHUD } from './components/MobileHUD';
import { AIChatAssistant } from './components/AIChatAssistant';
import { SpotlightCursor } from './components/SpotlightCursor';
import { SearchOverlay } from './components/SearchOverlay';
import { QuickViewModal } from './components/QuickViewModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Footer } from './components/Footer';
import { useStore } from './store/useStore';

// 🚀 TURBO MODE: Lazy Load Routes for "Rocket Speed"
const Home = React.lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const ProductDetails = React.lazy(() => import('./pages/ProductDetails').then(module => ({ default: module.ProductDetails })));
const CategoryPage = React.lazy(() => import('./pages/CategoryPage').then(module => ({ default: module.CategoryPage })));
const CustomPrintPage = React.lazy(() => import('./pages/CustomPrintPage').then(module => ({ default: module.CustomPrintPage })));
const SpecialDesignsPage = React.lazy(() => import('./pages/SpecialDesignsPage').then(module => ({ default: module.SpecialDesignsPage })));
const AboutPage = React.lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })));
const ShippingPage = React.lazy(() => import('./pages/ShippingPage').then(module => ({ default: module.ShippingPage })));
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage').then(module => ({ default: module.CheckoutPage })));
const HandmadePage = React.lazy(() => import('./pages/HandmadePage').then(module => ({ default: module.HandmadePage })));
const CustomerAccount = React.lazy(() => import('./pages/CustomerAccount').then(module => ({ default: module.CustomerAccount })));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard').then(module => ({ default: module.AdminDashboard })));
const Login = React.lazy(() => import('./pages/admin/Login').then(module => ({ default: module.Login })));
const SetupWizard = React.lazy(() => import('./pages/admin/SetupWizard').then(module => ({ default: module.SetupWizard })));

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [setupComplete, setSetupComplete] = useState<boolean | null>(null);
  const isAuthenticated = !!localStorage.getItem('antigravity_token');

  useEffect(() => {
    fetch('/api/setup/status')
      .then(res => res.json())
      .then(data => setSetupComplete(data.isSetupComplete))
      .catch(() => setSetupComplete(false));
  }, []);

  if (setupComplete === null) return <LoadingScreen />;

  if (!setupComplete) {
    return <Navigate to="/admin/setup" replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { isMenuOpen, theme, fetchShopifyData } = useStore();
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  // Instant Theme Application
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  // Lock Body Scroll when Menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  // Fetch real data from Shopify on mount
  useEffect(() => {
    fetchShopifyData();
    
    // Polling Strategy: Refresh Meta Ads and Messages every 60 seconds
    const pollInterval = setInterval(() => {
      const { fetchMessages, fetchCampaigns } = useStore.getState();
      console.log("[Neural Bridge] Polling for updates...");
      fetchMessages();
      fetchCampaigns();
    }, 60000);

    return () => clearInterval(pollInterval);
  }, [fetchShopifyData]);

  return (
    <div className="min-h-screen bg-brand-dark text-[var(--text-color)] scroll-smooth antialiased selection:bg-brand-red selection:text-white">
      <SpotlightCursor />
      
      <div className="min-h-screen relative animate-[fadeIn_0.5s_ease-out]">
        
        {/* Layer 0: Atmosphere */}
        {!isAdminPage && <KufiyaOverlay />}
        
        {/* Layer 1: Interface */}
        {!isAdminPage && <Navbar />}
        {!isAdminPage && <MenuOverlay />}
        {!isAdminPage && <CartDrawer />}
        {!isAdminPage && <SearchOverlay />}
        <QuickViewModal />
        {!isAdminPage && <MobileHUD />}
        {!isAdminPage && <AIChatAssistant />}
        
        {/* Layer 2: Content with Suspense */}
        <main className="relative z-10 w-full overflow-hidden min-h-screen">
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/category/:category" element={<CategoryPage />} />
              <Route path="/custom-print" element={<CustomPrintPage />} />
              <Route path="/special-designs" element={<SpecialDesignsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/handmade" element={<HandmadePage />} />
              <Route path="/shipping" element={<ShippingPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/account" element={<CustomerAccount />} />
              <Route path="/admin/setup" element={<SetupWizard />} />
              <Route path="/admin/login" element={<Login />} />
              <Route path="/admin/*" element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } />
            </Routes>
          </Suspense>
        </main>
        
        {!isAdminPage && <Footer />}
      </div>
    </div>
  );
};

class GlobalErrorBoundary extends Component<{children: React.ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) { console.error("Global crash:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-red-500 font-mono p-10 flex flex-col items-start justify-center">
          <h1 className="text-4xl font-black mb-4">CRITICAL SYSTEM FAILURE</h1>
          <p className="text-xl mb-4 text-neutral-400">The Neural UI Thread encountered a fatal error.</p>
          <pre className="bg-red-500/10 p-4 border border-red-500/30 rounded-xl overflow-x-auto max-w-full">
            {this.state.error?.toString()}
          </pre>
          <button onClick={() => window.location.reload()} className="mt-8 px-6 py-2 bg-red-600 text-white rounded font-bold uppercase tracking-widest hover:bg-red-700">Reboot System</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  return (
    <GlobalErrorBoundary>
      <Router>
        <AppContent />
      </Router>
    </GlobalErrorBoundary>
  );
};

export default App;
