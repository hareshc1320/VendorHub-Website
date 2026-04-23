import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturesSection from "@/components/sections/FeaturesSection";
import CTASection from "@/components/sections/CTASection";
import AnimateIn from "@/components/ui/AnimateIn";
import { Package, ShoppingCart, Users, TrendingUp, BarChart3, Bell, Shield, Zap, RefreshCw, Globe } from "lucide-react";

const deepFeatures = [
  {
    icon: Package,
    color: "bg-indigo-100 text-indigo-600",
    title: "Smart Inventory",
    points: ["Real-time stock levels", "Low stock alerts", "Category management", "Bulk product import"],
  },
  {
    icon: ShoppingCart,
    color: "bg-emerald-100 text-emerald-600",
    title: "Order Lifecycle",
    points: ["Order status tracking", "Customer notifications", "Order history", "Bulk status update"],
  },
  {
    icon: Users,
    color: "bg-pink-100 text-pink-600",
    title: "Customer Insights",
    points: ["Purchase history", "Lifetime value tracking", "Customer segments", "Contact management"],
  },
  {
    icon: TrendingUp,
    color: "bg-orange-100 text-orange-600",
    title: "Revenue Reports",
    points: ["Daily/weekly/monthly charts", "Revenue by category", "Growth tracking", "Export as PDF/CSV"],
  },
  {
    icon: BarChart3,
    color: "bg-cyan-100 text-cyan-600",
    title: "Business Analytics",
    points: ["KPI dashboard", "Conversion rates", "Average order value", "Retention metrics"],
  },
  {
    icon: Bell,
    color: "bg-violet-100 text-violet-600",
    title: "Notifications",
    points: ["New order alerts", "Stock warnings", "Payment updates", "Custom notification rules"],
  },
  {
    icon: Shield,
    color: "bg-slate-100 text-slate-500",
    title: "Security",
    points: ["JWT authentication", "Encrypted storage", "Session management", "Role-based access"],
  },
  {
    icon: RefreshCw,
    color: "bg-amber-100 text-amber-600",
    title: "Real-time Sync",
    points: ["Live dashboard updates", "Instant order sync", "Auto-refresh data", "WebSocket support"],
  },
  {
    icon: Globe,
    color: "bg-teal-100 text-teal-600",
    title: "API Access",
    points: ["REST API", "Full documentation", "Webhook support", "Third-party integrations"],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 bg-[#050508] relative overflow-hidden">
          <div className="absolute inset-0 line-grid opacity-50" />
          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <AnimateIn>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-6">
                <Zap className="w-4 h-4" />
                All Features
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
                Everything to run{" "}
                <span className="gradient-text">your business</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                VendorHub packs a complete business management suite into one fast, beautiful platform.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Main features overview */}
        <FeaturesSection />

        {/* Deep features */}
        <section className="py-24 bg-[#080a10]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
                Deep dive into every feature
              </h2>
              <p className="text-lg text-slate-500 max-w-xl mx-auto">
                Each feature is built to solve real vendor problems.
              </p>
            </AnimateIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {deepFeatures.map((f, i) => (
                <AnimateIn key={f.title} delay={i * 0.07}>
                  <div className="card-border rounded-2xl p-6 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/60 transition-all hover:-translate-y-1 h-full">
                    <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                      <f.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-3">{f.title}</h3>
                    <ul className="space-y-2">
                      {f.points.map(p => (
                        <li key={p} className="flex items-center gap-2 text-sm text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

