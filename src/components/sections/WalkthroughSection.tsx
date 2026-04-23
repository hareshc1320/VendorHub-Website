import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import { LayoutDashboard, ShoppingBag, BarChart3, Bell, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    icon: LayoutDashboard,
    title: "Real-time Dashboard",
    desc: "Get a bird's-eye view of revenue, orders, customers and stock levels the moment you log in.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    preview: {
      label: "Dashboard Overview",
      stats: [
        { label: "Revenue",   value: "$24.5K", change: "+18%", color: "text-emerald-400" },
        { label: "Orders",    value: "1,284",  change: "+12%", color: "text-blue-400"    },
        { label: "Customers", value: "890",    change: "+8%",  color: "text-violet-400"  },
        { label: "Products",  value: "47",     change: "+3",   color: "text-amber-400"   },
      ],
    },
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Manage Products & Orders",
    desc: "Add products, track inventory, update order statuses and search across all records in seconds.",
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    preview: {
      label: "Orders List",
      orders: [
        { id: "ORD-1024", customer: "Aarav Shah",   status: "delivered",  total: "$299.99" },
        { id: "ORD-1023", customer: "Priya Mehta",  status: "shipped",    total: "$149.99" },
        { id: "ORD-1022", customer: "Rohan Verma",  status: "processing", total: "$79.99"  },
      ],
    },
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Analytics & Reports",
    desc: "Monthly revenue charts, sales by category, performance metrics — export everything to CSV.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    preview: {
      label: "Revenue Chart",
      bars: [40, 65, 50, 80, 60, 90, 75, 95, 70, 88, 72, 100],
    },
  },
  {
    number: "04",
    icon: Bell,
    title: "Smart Notifications",
    desc: "Get instant alerts for new orders, low stock, revenue milestones and customer activity.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    preview: {
      label: "Notifications",
      items: [
        { type: "order",   title: "New order received",     desc: "ORD-1024 · $299.99" },
        { type: "review",  title: "5-star review posted",   desc: "Smart Fitness Tracker" },
        { type: "revenue", title: "Revenue milestone hit!", desc: "Monthly revenue $10K" },
      ],
    },
  },
];

const statusColors: Record<string, string> = {
  delivered:  "bg-emerald-500/15 text-emerald-400",
  shipped:    "bg-amber-500/15 text-amber-400",
  processing: "bg-blue-500/15 text-blue-400",
};

const notifColors: Record<string, string> = {
  order:   "bg-blue-500/10 text-blue-400",
  review:  "bg-amber-500/10 text-amber-400",
  revenue: "bg-emerald-500/10 text-emerald-400",
};

export default function WalkthroughSection() {
  return (
    <section className="py-24 bg-[#050508] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-4">
            See It In Action
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Everything you need,{" "}
            <span className="gradient-text">nothing you don't</span>
          </h2>
          <p className="text-base text-slate-500 max-w-lg mx-auto">
            VendorHub is designed for speed. Here's what you get the moment you log in.
          </p>
        </AnimateIn>

        <div className="space-y-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;

            return (
              <AnimateIn key={step.number} delay={i * 0.1}>
                <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-12 items-center`}>
                  {/* Text side */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-5xl font-black text-white/[0.06] leading-none">{step.number}</span>
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${step.bg}`}>
                        <Icon className={`w-5 h-5 ${step.color}`} />
                      </div>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-3">{step.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-base">{step.desc}</p>
                  </div>

                  {/* Preview card side */}
                  <div className="flex-1 w-full">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="rounded-2xl border border-white/[0.06] bg-[#080a10] overflow-hidden shadow-2xl shadow-black/40"
                    >
                      {/* Fake window chrome */}
                      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.05] bg-white/[0.02]">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                        <span className="ml-3 text-[11px] text-slate-600">{step.preview.label}</span>
                      </div>

                      <div className="p-5">
                        {/* Dashboard stats preview */}
                        {step.preview.stats && (
                          <div className="grid grid-cols-2 gap-3">
                            {step.preview.stats.map(s => (
                              <div key={s.label} className="rounded-xl bg-white/[0.03] border border-white/[0.05] p-3.5">
                                <p className="text-xs text-slate-600 mb-1">{s.label}</p>
                                <p className="text-xl font-bold text-white">{s.value}</p>
                                <p className={`text-xs font-semibold mt-0.5 ${s.color}`}>{s.change}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Orders preview */}
                        {step.preview.orders && (
                          <div className="space-y-2">
                            {step.preview.orders.map(o => (
                              <div key={o.id} className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/[0.04] px-3.5 py-2.5">
                                <div>
                                  <p className="text-xs font-semibold text-white">{o.id}</p>
                                  <p className="text-[11px] text-slate-600">{o.customer}</p>
                                </div>
                                <div className="flex items-center gap-2.5">
                                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${statusColors[o.status]}`}>
                                    {o.status}
                                  </span>
                                  <span className="text-xs font-semibold text-white">{o.total}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Revenue chart preview */}
                        {step.preview.bars && (
                          <div className="flex items-end gap-1.5 h-28">
                            {step.preview.bars.map((h, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.04 }}
                                className="flex-1 rounded-t-sm bg-blue-500/40 hover:bg-blue-500/70 transition-colors"
                              />
                            ))}
                          </div>
                        )}

                        {/* Notifications preview */}
                        {step.preview.items && (
                          <div className="space-y-2">
                            {step.preview.items.map((n, ni) => (
                              <div key={ni} className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/[0.04] px-3.5 py-2.5">
                                <div className={`w-7 h-7 shrink-0 rounded-lg flex items-center justify-center text-[10px] font-bold ${notifColors[n.type]}`}>
                                  {n.type[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-white leading-tight">{n.title}</p>
                                  <p className="text-[11px] text-slate-600">{n.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn className="text-center mt-16">
          <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white btn-primary text-sm">
            Start for free — no card needed <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}
