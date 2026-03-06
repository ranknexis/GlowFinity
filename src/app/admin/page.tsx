"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  BarChart3,
  Clock,
  DollarSign,
  Eye,
  EyeOff,
  Filter,
  Menu,
  Package,
  Search,
  TrendingUp,
  X
} from "lucide-react";
import { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import OrderRow from "./OrderRow";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth === "true") setIsAuthenticated(true);
    fetchOrders();
  }, [isAuthenticated]); 

  const fetchOrders = async () => {
    if (!isAuthenticated) return; 
    setLoading(true);
    try {
      const response = await fetch('/api/admin/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
       console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") { 
      setIsAuthenticated(true);
      localStorage.setItem("admin_auth", "true");
    } else {
      alert("Incorrect password");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    // Keep login UI similar but refined
    return (
      <div className="min-h-screen bg-[#fff1f2]/30 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[3rem] shadow-2xl border border-pink-100 w-full max-w-md text-center"
        >
          <div className="w-20 h-20 bg-pink-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-pink-600/20">
            <span className="text-white font-serif text-3xl font-bold">G</span>
          </div>
          <h1 className="text-3xl font-black mb-3 text-gray-900">Admin Portal</h1>
          <p className="text-gray-500 mb-10 font-medium">Authenticating management access...</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative group">
              <input 
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Manager Password"
                className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[1.5rem] focus:ring-4 focus:ring-pink-600/10 focus:border-pink-600 outline-none font-bold text-center transition-all pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-600 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <button className="w-full py-5 bg-pink-600 text-white rounded-[1.5rem] font-black text-xl shadow-2xl shadow-pink-600/30 hover:bg-pink-700 hover:scale-[1.02] active:scale-95 transition-all">
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // Filtered Orders
  const filteredOrders = orders.filter((o: any) => {
    const matchesSearch = 
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerPhone.includes(searchQuery);
    
    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Advanced Stats
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o: any) => o.status === "PENDING").length;
  const totalRevenue = orders.reduce((acc: number, o: any) => acc + o.totalPrice, 0);
  
  const today = new Date().toLocaleDateString();
  const revenueToday = orders
    .filter((o: any) => new Date(o.createdAt).toLocaleDateString() === today)
    .reduce((acc: number, o: any) => acc + o.totalPrice, 0);
    
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const stats = [
    { label: "Total Revenue", value: `${totalRevenue} BDT`, icon: DollarSign, color: "pink", sub: "Lifetime earnings" },
    { label: "Revenue Today", value: `${revenueToday} BDT`, icon: TrendingUp, color: "blue", sub: "Sales in last 24h" },
    { label: "Pending Orders", value: pendingOrders, icon: Clock, color: "orange", sub: "Requiring action" },
    { label: "Avg. Order", value: `${avgOrderValue} BDT`, icon: BarChart3, color: "green", sub: "Revenue per order" },
  ];

  const statuses = ["ALL", "PENDING", "CONFIRMED", "SHIPPED", "COMPLETED", "CANCELLED"];

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Now handle visibility via prop/class */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-[70] transition-transform duration-300 transform lg:translate-x-0 lg:static",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <AdminSidebar onLogout={handleLogout} />
      </div>
      
      <main className="flex-1 w-full min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 px-6 py-4 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-pink-600 rounded-xl flex items-center justify-center font-bold text-white font-serif">G</div>
             <span className="font-serif font-black tracking-tighter text-gray-900">GlowFinity</span>
           </div>
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="p-2 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition-colors"
           >
             {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
           </button>
        </header>

        <div className="p-6 md:p-12 max-w-7xl mx-auto">
          {/* Header - Desktop View */}
          <div className="hidden lg:flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-black text-gray-900 mb-2 font-serif tracking-tight text-center lg:text-left">Orders Management</h1>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Real-time Order Stream</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
               <button 
                 onClick={fetchOrders}
                 className="px-6 py-3 bg-white border border-gray-200 rounded-2xl font-bold text-sm text-gray-600 hover:bg-rose-50 hover:text-pink-600 transition-all shadow-sm"
               >
                 Refresh Data
               </button>
            </div>
          </div>

          {/* Page Title for Mobile (since desktop header is hidden) */}
          <div className="lg:hidden mb-10 text-center">
            <h1 className="text-3xl font-black text-gray-900 mb-1 font-serif">Orders</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-pink-500">Real-time Stream</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl hover:shadow-pink-900/5 transition-all"
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110",
                  stat.color === "pink" ? "bg-pink-50 text-pink-600" :
                  stat.color === "blue" ? "bg-blue-50 text-blue-600" :
                  stat.color === "orange" ? "bg-orange-50 text-orange-600" :
                  "bg-green-50 text-green-600"
                )}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900 mb-1">{stat.value}</p>
                <p className="text-[10px] text-gray-400 font-medium">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Main Controls Section */}
          <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <h2 className="text-2xl font-black text-gray-900 font-serif">Order Log</h2>
                
                {/* Search Bar */}
                <div className="relative group w-full md:max-w-md">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-pink-600 transition-colors" />
                  <input 
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-pink-600/5 focus:border-pink-300 outline-none font-bold text-sm transition-all"
                  />
                </div>
              </div>

              {/* Filtering Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
                <div className="flex items-center gap-2 pr-4 border-r border-gray-100 mr-2 shrink-0">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Filter:</span>
                </div>
                {statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={cn(
                      "px-5 py-2.5 rounded-xl font-bold text-xs transition-all whitespace-nowrap",
                      statusFilter === status 
                        ? "bg-pink-600 text-white shadow-lg shadow-pink-600/20" 
                        : "bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-pink-600"
                    )}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Table View - Hidden on Mobile */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Customer</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Inventory</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Timeline</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">State</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Revenue</th>
                    <th className="px-8 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    [1,2,3,4,5].map(i => (
                      <tr key={i} className="animate-pulse">
                        <td colSpan={6} className="px-8 py-8"><div className="h-10 bg-gray-50 rounded-xl" /></td>
                      </tr>
                    ))
                  ) : filteredOrders.map((order: any) => (
                    <OrderRow key={order.id} order={order} variant="table" />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card List View - Only on Small Screens */}
            <div className="md:hidden divide-y divide-gray-50">
              {loading ? (
                [1,2,3].map(i => (
                  <div key={i} className="p-6 animate-pulse space-y-4">
                    <div className="h-6 w-3/4 bg-gray-50 rounded-lg" />
                    <div className="h-4 w-1/2 bg-gray-50 rounded-lg" />
                  </div>
                ))
              ) : filteredOrders.map((order: any) => (
                <OrderRow key={order.id} order={order} variant="card" />
              ))}
            </div>
            
            {!loading && filteredOrders.length === 0 && (
              <div className="px-8 py-24 text-center">
                <div className="max-w-xs mx-auto text-gray-400">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-bold text-lg mb-1">No orders found</p>
                  <p className="text-sm">Try adjusting your search or filters.</p>
                </div>
              </div>
            )}
            
            <div className="p-6 md:p-8 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center">
              <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">
                {filteredOrders.length} {filteredOrders.length === 1 ? 'Order' : 'Orders'} 
              </p>
              <p className="text-[10px] md:text-xs font-bold text-pink-600 uppercase tracking-widest">Live Stream</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
