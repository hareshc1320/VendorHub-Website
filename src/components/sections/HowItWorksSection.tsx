import { UserPlus, LayoutDashboard, TrendingUp } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

const steps = [
  {
    num: "01",
    icon: UserPlus,
    color: "text-blue-400",
    glow: "bg-blue-500/10 border-blue-500/20",
    numColor: "text-blue-400",
    title: "Create Your Account",
    desc: "Sign up in 30 seconds with just your email and store name. No credit card. No setup fees. Your dashboard is ready instantly.",
  },
  {
    num: "02",
    icon: LayoutDashboard,
    color: "text-cyan-400",
    glow: "bg-cyan-500/10 border-cyan-500/20",
    numColor: "text-cyan-400",
    title: "Set Up Your Store",
    desc: "Add your products, set prices, configure stock, and organize with categories. The dark-mode dashboard is intuitive and fast.",
  },
  {
    num: "03",
    icon: TrendingUp,
    color: "text-emerald-400",
    glow: "bg-emerald-500/10 border-emerald-500/20",
    numColor: "text-emerald-400",
    title: "Watch Business Grow",
    desc: "Track orders in real-time, monitor revenue charts, understand customers, and use insights to scale your vendor business.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-[#080a10] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-semibold text-cyan-400 mb-4">
            Simple as 1-2-3
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Get started in{" "}
            <span className="gradient-text">minutes</span>
          </h2>
          <p className="text-base text-slate-500 max-w-lg mx-auto">
            No complex onboarding. No training. Just create your account and start managing.
          </p>
        </AnimateIn>

        <div className="grid lg:grid-cols-3 gap-5 relative">
          {/* Connector */}
          <div className="hidden lg:block absolute top-14 left-[calc(33.33%+24px)] right-[calc(33.33%+24px)] h-px bg-gradient-to-r from-blue-500/30 via-cyan-500/40 to-emerald-500/30" />

          {steps.map((s, i) => (
            <AnimateIn key={s.num} delay={i * 0.15}>
              <div className="card-border-hover rounded-2xl p-7 relative">
                {/* Step number */}
                <div className={`absolute top-5 right-5 text-4xl font-black ${s.numColor} opacity-15`}>{s.num}</div>

                <div className={`w-12 h-12 rounded-2xl ${s.glow} border flex items-center justify-center mb-6`}>
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
