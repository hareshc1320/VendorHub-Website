import { useState } from "react";
import { Package, ShoppingCart, Users, TrendingUp, Bell, Shield, BarChart3, Settings2 } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const features = [
  {
    icon: Package,
    color: "text-blue-400",
    glow: "bg-blue-500/10 border-blue-500/20",
    title: "Product Management",
    desc: "Add, edit, and track your products with stock levels, categories, and detailed descriptions. Get low-stock alerts automatically.",
  },
  {
    icon: ShoppingCart,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10 border-cyan-500/20",
    title: "Order Tracking",
    desc: "Manage every order in real-time. Update statuses from Processing → Shipped → Delivered and keep customers informed.",
  },
  {
    icon: Users,
    color: "text-violet-400",
    glow: "bg-violet-500/10 border-violet-500/20",
    title: "Customer CRM",
    desc: "Track purchase history, spending patterns, and customer lifetime value. Know your best customers by name.",
  },
  {
    icon: TrendingUp,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10 border-emerald-500/20",
    title: "Revenue Analytics",
    desc: "Beautiful real-time charts showing daily, weekly, and monthly revenue. Spot trends and make smart decisions.",
  },
  {
    icon: BarChart3,
    color: "text-orange-400",
    glow: "bg-orange-500/10 border-orange-500/20",
    title: "Business Reports",
    desc: "Deep-dive reports on KPIs, conversion rates, avg order value, and retention metrics. Export to PDF or CSV.",
  },
  {
    icon: Bell,
    color: "text-pink-400",
    glow: "bg-pink-500/10 border-pink-500/20",
    title: "Smart Notifications",
    desc: "Instant alerts for new orders, low stock, and important events. Never miss what matters to your business.",
  },
  {
    icon: Shield,
    color: "text-teal-400",
    glow: "bg-teal-500/10 border-teal-500/20",
    title: "Secure & Reliable",
    desc: "Enterprise-grade JWT auth, encrypted data storage, and 99.9% uptime guarantee. Your data is always safe.",
  },
  {
    icon: Settings2,
    color: "text-amber-400",
    glow: "bg-amber-500/10 border-amber-500/20",
    title: "Store Customization",
    desc: "Personalize your store profile, business info, and branding. Create the perfect vendor identity.",
  },
];

function TiltCard({ f, index }: { f: (typeof features)[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (py - 0.5) * 12, y: -(px - 0.5) * 12 });
    setGlowPos({ x: px * 100, y: py * 100 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
  }

  return (
    <AnimateIn delay={index * 0.06}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.x === 0 ? "transform 0.5s ease" : "transform 0.1s ease",
        }}
        className="relative card-border-hover rounded-2xl p-5 h-full overflow-hidden cursor-default"
      >
        {/* Mouse-follow glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(99,102,241,0.08) 0%, transparent 60%)`,
          }}
        />
        <div className={`w-10 h-10 rounded-xl ${f.glow} border flex items-center justify-center mb-4`}>
          <f.icon className={`w-5 h-5 ${f.color}`} />
        </div>
        <h3 className="text-sm font-bold text-white mb-2">{f.title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
      </div>
    </AnimateIn>
  );
}

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-[#050508] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-4">
            Everything you need
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Powerful features for{" "}
            <span className="gradient-text">every vendor</span>
          </h2>
          <p className="text-base text-slate-500 max-w-xl mx-auto">
            Whether you sell 10 products or 10,000 — VendorHub scales with your business.
          </p>
        </AnimateIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <TiltCard key={f.title} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
