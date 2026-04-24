import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, TrendingUp, Package, ShoppingCart, Users,
  Settings, Search, Bell, LogOut, LayoutDashboard, ChevronLeft, ExternalLink,
} from "lucide-react";

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app";

/* ─── Mockup tab view components ───────────────────────────────── */
function DashboardView() {
  return (
    <div className="flex-1 p-3 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-bold text-white">Good morning, Admin 👋</p>
          <p className="text-[10px] text-slate-500">Saturday, April 25, 2026</p>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[9px] text-emerald-400 font-medium">All systems operational</span>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 mb-3">
        {[
          { label: "Total Revenue", value: "$24.5k", icon: "💰", trend: "+12.5%" },
          { label: "Total Orders",  value: "1,284",  icon: "🛒", trend: "+8.2%"  },
          { label: "Customers",     value: "890",    icon: "👥", trend: "+4.7%"  },
          { label: "Products",      value: "348",    icon: "📦", trend: "+3.1%"  },
        ].map(card => (
          <div key={card.label} className="bg-[#0f1117] border border-white/[0.06] rounded-xl p-2.5">
            <div className="flex items-start justify-between mb-1">
              <span className="text-[9px] text-slate-500 leading-none">{card.label}</span>
              <span className="text-[11px]">{card.icon}</span>
            </div>
            <p className="text-sm font-bold text-white leading-none mb-1">{card.value}</p>
            <span className="text-[9px] text-emerald-400 font-medium">{card.trend}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-3 bg-[#0f1117] border border-white/[0.06] rounded-xl p-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-white font-semibold">Revenue Overview</span>
            <div className="flex gap-1">
              {["7D", "1M", "1Y"].map((t, i) => (
                <span key={t} className={`text-[8px] px-1.5 py-0.5 rounded font-medium ${i === 2 ? "bg-blue-600 text-white" : "text-slate-500"}`}>{t}</span>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-0.5 h-12">
            {[20, 45, 30, 60, 40, 75, 55, 80, 65, 85, 70, 92].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm"
                style={{ height: `${h}%`, background: i === 11 ? "#3b82f6" : `rgba(59,130,246,${0.2 + h / 200})` }} />
            ))}
          </div>
        </div>
        <div className="col-span-2 bg-[#0f1117] border border-white/[0.06] rounded-xl p-2.5">
          <p className="text-[10px] text-white font-semibold mb-2">Recent Orders</p>
          <div className="space-y-1.5">
            {[
              { id: "ORD-1024", name: "Aarav Shah",  status: "delivered"  },
              { id: "ORD-1023", name: "Priya Mehta", status: "shipped"    },
              { id: "ORD-1022", name: "Rohan Verma", status: "processing" },
            ].map(o => (
              <div key={o.id} className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-white font-medium">{o.id}</p>
                  <p className="text-[8px] text-slate-500">{o.name}</p>
                </div>
                <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-medium ${
                  o.status === "delivered"  ? "badge-delivered"  :
                  o.status === "shipped"    ? "badge-shipped"    : "badge-processing"
                }`}>{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsView() {
  return (
    <div className="flex-1 p-3 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-white">Products</p>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[9px] font-semibold">
          + Add Product
        </div>
      </div>
      <div className="bg-[#0f1117] border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="grid grid-cols-4 px-3 py-2 border-b border-white/[0.04]">
          {["Product", "Price", "Stock", "Status"].map(h => (
            <span key={h} className="text-[9px] font-semibold text-slate-500">{h}</span>
          ))}
        </div>
        {[
          { name: "Noise-Cancelling Headphones", price: "$299.99", stock: "42 units", status: "active",   emoji: "🎧" },
          { name: "Smart Fitness Tracker Pro",   price: "$149.99", stock: "8 units",  status: "low",      emoji: "⌚" },
          { name: "USB-C Hub 10-in-1",           price: "$79.99",  stock: "Out",      status: "outstock", emoji: "🔌" },
          { name: "Mechanical Keyboard RGB",     price: "$189.99", stock: "23 units", status: "active",   emoji: "⌨" },
        ].map((p, i, arr) => (
          <div key={i} className={`grid grid-cols-4 items-center px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-white/[0.04]" : ""}`}>
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-base shrink-0">{p.emoji}</span>
              <span className="text-[9px] text-white font-medium leading-tight truncate">{p.name}</span>
            </div>
            <span className="text-[9px] text-white font-semibold">{p.price}</span>
            <span className="text-[9px] text-slate-400">{p.stock}</span>
            <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-medium w-fit ${
              p.status === "active"   ? "bg-emerald-500/15 text-emerald-400" :
              p.status === "low"      ? "bg-amber-500/15 text-amber-400"     :
                                        "bg-red-500/15 text-red-400"
            }`}>
              {p.status === "active" ? "active" : p.status === "low" ? "low stock" : "out"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersView() {
  return (
    <div className="flex-1 p-3 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-white">Orders</p>
        <span className="text-[9px] text-slate-500 bg-[#0f1117] border border-white/[0.08] px-2 py-1 rounded-lg">10 total</span>
      </div>
      <div className="bg-[#0f1117] border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="grid grid-cols-4 px-3 py-2 border-b border-white/[0.04]">
          {["Order", "Customer", "Total", "Status"].map(h => (
            <span key={h} className="text-[9px] font-semibold text-slate-500">{h}</span>
          ))}
        </div>
        {[
          { id: "ORD-1024", customer: "Aarav Shah",  total: "$299.99", status: "delivered"  },
          { id: "ORD-1023", customer: "Priya Mehta", total: "$149.99", status: "shipped"    },
          { id: "ORD-1022", customer: "Rohan Verma", total: "$79.99",  status: "processing" },
          { id: "ORD-1021", customer: "Sneha Patel", total: "$589.98", status: "delivered"  },
        ].map((o, i, arr) => (
          <div key={i} className={`grid grid-cols-4 items-center px-3 py-2.5 ${i < arr.length - 1 ? "border-b border-white/[0.04]" : ""}`}>
            <span className="text-[9px] text-white font-semibold">{o.id}</span>
            <span className="text-[9px] text-slate-300">{o.customer}</span>
            <span className="text-[9px] text-white font-semibold">{o.total}</span>
            <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-medium w-fit ${
              o.status === "delivered"  ? "badge-delivered"  :
              o.status === "shipped"    ? "badge-shipped"    : "badge-processing"
            }`}>{o.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Animated Admin Dashboard Mockup ──────────────────────────── */
const sidebarNav = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Package,          label: "Products"  },
  { icon: ShoppingCart,     label: "Orders"    },
  { icon: Users,            label: "Customers" },
  { icon: Settings,         label: "Settings"  },
];

const tabUrls = [
  "vendor-hub-admin.vercel.app/dashboard",
  "vendor-hub-admin.vercel.app/products",
  "vendor-hub-admin.vercel.app/orders",
];

const AdminMockup = () => {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveTab(p => (p + 1) % 3), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative select-none">
      {/* Outer glow */}
      <div className="absolute -inset-4 bg-blue-500/10 rounded-3xl blur-3xl" />
      <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-transparent rounded-2xl blur-xl" />

      {/* Browser chrome */}
      <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/70">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0a0c14] border-b border-white/[0.06]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 mx-3">
            <div className="h-5 bg-[#151821] rounded-md flex items-center justify-center">
              <span className="text-[10px] text-slate-500 font-medium">{tabUrls[activeTab]}</span>
            </div>
          </div>
          {/* Tab indicator dots */}
          <div className="flex gap-1 shrink-0">
            {[0, 1, 2].map(i => (
              <button key={i} onClick={() => setActiveTab(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeTab === i ? "bg-blue-400 w-3.5" : "bg-white/20 w-1.5"
                }`}
              />
            ))}
          </div>
        </div>

        {/* App shell */}
        <div className="flex bg-[#080a10]" style={{ height: 380 }}>
          {/* Sidebar */}
          <div className="w-44 bg-[#080a10] border-r border-white/[0.05] flex flex-col py-3 shrink-0">
            {/* Logo */}
            <div className="flex items-center gap-2 px-4 mb-4">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <span className="text-white text-sm font-semibold">VendorHub</span>
            </div>
            {/* Nav */}
            <div className="px-2 space-y-0.5 flex-1">
              {sidebarNav.map((item, idx) => (
                <div key={item.label}
                  onClick={() => { if (idx < 3) setActiveTab(idx); }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                    activeTab === idx
                      ? "bg-blue-600/20 text-blue-400"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]"
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[11px] font-medium">{item.label}</span>
                </div>
              ))}
            </div>
            {/* Logout */}
            <div className="px-2 mt-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-slate-600 hover:text-slate-400">
                <LogOut className="w-3.5 h-3.5" />
                <span className="text-[11px] font-medium">Logout</span>
              </div>
              <div className="flex justify-center mt-2">
                <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
              </div>
            </div>
          </div>

          {/* Main */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top bar */}
            <div className="flex items-center gap-3 px-4 py-2.5 border-b border-white/[0.05] bg-[#080a10]">
              <div className="flex-1 flex items-center gap-2 bg-[#0f1117] border border-white/[0.06] rounded-lg px-3 py-1.5">
                <Search className="w-3 h-3 text-slate-600" />
                <span className="text-[10px] text-slate-600">Search anything...</span>
              </div>
              <Bell className="w-3.5 h-3.5 text-slate-500" />
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-[9px] font-bold">A</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] text-white font-medium leading-none">Admin User</p>
                <p className="text-[9px] text-slate-500 mt-0.5">admin@vendorhub.io</p>
              </div>
            </div>

            {/* Animated content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 overflow-hidden flex flex-col"
              >
                {activeTab === 0 && <DashboardView />}
                {activeTab === 1 && <ProductsView />}
                {activeTab === 2 && <OrdersView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Floating — Revenue */}
      <motion.div
        className="absolute -top-3 -right-3 bg-[#0f1117] border border-white/[0.1] rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-7 h-7 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-white">Revenue Up!</p>
          <p className="text-[10px] text-emerald-400 font-medium">+18% this month</p>
        </div>
      </motion.div>

      {/* Floating — New Order */}
      <motion.div
        className="absolute -bottom-3 -left-3 bg-[#0f1117] border border-white/[0.1] rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <div className="w-7 h-7 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
          <ShoppingCart className="w-3.5 h-3.5 text-blue-400" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-white">New Order</p>
          <p className="text-[10px] text-slate-400">ORD-1025 placed</p>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── Section ─────────────────────────────────────────────────── */
const stagger = {
  container: { animate: { transition: { staggerChildren: 0.1 } } },
  item: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-[#050508]" />
      <div className="absolute inset-0 dot-grid opacity-60" />
      <div className="absolute inset-0 hero-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">

          {/* Left */}
          <motion.div variants={stagger.container} initial="initial" animate="animate">
            {/* Badge */}
            <motion.div variants={stagger.item}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-medium text-blue-400 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 glow-pulse" />
              Trusted by 10,000+ vendors worldwide
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={stagger.item}
              className="text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.04] tracking-tight mb-6"
            >
              <span className="text-white">The Vendor</span>
              <span className="block gradient-text">Dashboard Built</span>
              <span className="text-white">for Growth</span>
            </motion.h1>

            {/* Sub */}
            <motion.p variants={stagger.item} className="text-base text-slate-400 leading-relaxed max-w-lg mb-8">
              VendorHub gives you a powerful dark-mode dashboard to manage products, track orders, analyze revenue, and grow your business — all in one place.
            </motion.p>

            {/* Feature pills */}
            <motion.div variants={stagger.item} className="flex flex-wrap gap-2 mb-10">
              {["Product Management", "Order Tracking", "Revenue Analytics", "Customer CRM", "Smart Notifications"].map(f => (
                <span key={f} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs text-slate-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400/70" />
                  {f}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={stagger.item} className="flex flex-col sm:flex-row gap-3 mb-12">
              <Link to="/register"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white rounded-xl btn-primary group"
              >
                Start for Free
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-slate-300 rounded-xl border border-white/[0.1] hover:bg-white/[0.04] hover:text-white transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                View Live Demo
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={stagger.item} className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
              <div className="flex -space-x-2">
                {["bg-blue-500", "bg-cyan-500", "bg-violet-500", "bg-emerald-500", "bg-orange-500"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-[#050508] flex items-center justify-center`}>
                    <span className="text-white text-[10px] font-bold">{String.fromCharCode(65 + i)}</span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-yellow-400 text-xs">{"★★★★★"}</div>
                <p className="text-xs text-slate-500 mt-0.5">Loved by <span className="text-white font-semibold">10,000+</span> vendors</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — animated mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <AdminMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
