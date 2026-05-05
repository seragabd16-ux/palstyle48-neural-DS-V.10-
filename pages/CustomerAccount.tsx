import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Package, 
  Settings, 
  LogOut, 
  CreditCard, 
  MapPin,
  ChevronRight,
  Clock,
  CheckCircle2,
  Truck
} from 'lucide-react';
import { useStore } from '../store/useStore';

export const CustomerAccount: React.FC = () => {
  const { orders } = useStore();
  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'payments' | 'address'>('orders');

  // Mock user data for now
  const user = {
    name: 'Serag Abd',
    email: 'serag.abd16@gmail.com',
    memberSince: 'March 2024',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Serag'
  };

  const customerOrders = orders.filter(o => o.customerEmail === 'ahmed@example.com'); // Mocking current user orders

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-center">
            <div className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-brand-red p-1">
              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover bg-white/10" />
            </div>
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <p className="text-white/40 text-sm mb-4">{user.email}</p>
            <div className="inline-block px-3 py-1 rounded-full bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-widest">
              VIP Member
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { id: 'orders', icon: Package, label: 'My Orders' },
              { id: 'profile', icon: User, label: 'Profile Settings' },
              { id: 'payments', icon: CreditCard, label: 'Payment Methods' },
              { id: 'address', icon: MapPin, label: 'Shipping Addresses' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === item.id ? 'rotate-90' : ''}`} />
              </button>
            ))}
            <button className="w-full flex items-center gap-3 p-4 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all mt-8">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 min-h-[600px]"
          >
            {activeTab === 'orders' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-white">Order History</h3>
                  <div className="text-sm text-white/40">Showing {customerOrders.length} orders</div>
                </div>

                <div className="space-y-4">
                  {customerOrders.map((order) => (
                    <div 
                      key={order.id}
                      className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
                    >
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                        <div>
                          <div className="text-sm text-white/40 mb-1 uppercase tracking-widest">Order Number</div>
                          <div className="text-lg font-bold text-white">{order.orderNumber}</div>
                        </div>
                        <div>
                          <div className="text-sm text-white/40 mb-1 uppercase tracking-widest">Date Placed</div>
                          <div className="text-lg font-bold text-white">{order.date}</div>
                        </div>
                        <div>
                          <div className="text-sm text-white/40 mb-1 uppercase tracking-widest">Total Amount</div>
                          <div className="text-lg font-bold text-brand-red">${order.total.toFixed(2)}</div>
                        </div>
                        <div className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest ${
                          order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                          order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500' :
                          'bg-yellow-500/10 text-yellow-500'
                        }`}>
                          {order.status}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/20">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/10">
                          <img src="https://cdn.shopify.com/s/files/1/0744/9110/1383/files/76.png?v=1767779800" alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-bold">{order.items[0].name}</div>
                          <div className="text-white/40 text-sm">Size: {order.items[0].variant || 'M'} • Qty: {order.items[0].quantity}</div>
                        </div>
                        <button className="px-6 py-2 rounded-xl bg-white text-black font-bold text-sm hover:bg-brand-red hover:text-white transition-all">
                          Track Order
                        </button>
                      </div>

                      {/* Timeline Preview */}
                      <div className="mt-6 flex items-center gap-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-green-500">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Confirmed</span>
                        </div>
                        <div className="h-px flex-1 bg-white/10" />
                        <div className="flex items-center gap-2 text-xs font-bold text-white/40">
                          <Truck className="w-4 h-4" />
                          <span>Processing</span>
                        </div>
                        <div className="h-px flex-1 bg-white/10" />
                        <div className="flex items-center gap-2 text-xs font-bold text-white/40">
                          <Clock className="w-4 h-4" />
                          <span>Estimated Delivery: May 22</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="max-w-2xl space-y-8">
                <h3 className="text-2xl font-bold text-white">Profile Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-white/40 uppercase tracking-widest">Full Name</label>
                    <input type="text" defaultValue={user.name} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-red outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/40 uppercase tracking-widest">Email Address</label>
                    <input type="email" defaultValue={user.email} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-red outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/40 uppercase tracking-widest">Phone Number</label>
                    <input type="tel" placeholder="+90 5XX XXX XX XX" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-red outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/40 uppercase tracking-widest">Birth Date</label>
                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-brand-red outline-none transition-all" />
                  </div>
                </div>
                <button className="px-8 py-4 bg-brand-red text-white rounded-xl font-bold hover:bg-brand-red/80 transition-all">
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-white">Payment Methods</h3>
                  <button className="text-sm text-brand-red font-bold uppercase tracking-widest">+ Add New Card</button>
                </div>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-red to-brand-red/60 text-white relative overflow-hidden group max-w-md">
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-12">
                      <CreditCard className="w-10 h-10" />
                      <div className="font-mono text-xl">VISA</div>
                    </div>
                    <div className="text-2xl font-mono mb-8 tracking-widest">**** **** **** 4848</div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-[10px] uppercase opacity-60 mb-1">Card Holder</div>
                        <div className="font-bold uppercase">{user.name}</div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase opacity-60 mb-1">Expires</div>
                        <div className="font-bold">12/28</div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
