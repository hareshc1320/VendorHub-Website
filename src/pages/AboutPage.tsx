import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimateIn from "@/components/ui/AnimateIn";
import CTASection from "@/components/sections/CTASection";
import { Target, Zap, Heart, Globe, TrendingUp, ShieldCheck, Users, Package } from "lucide-react";

const team = [
  { name: "Alex Rivera",    role: "CEO & Co-Founder",        avatar: "AR", color: "bg-blue-500",    bio: "10+ years in e-commerce & SaaS. Former VP at Shopify." },
  { name: "Priya Sharma",   role: "CTO & Co-Founder",        avatar: "PS", color: "bg-violet-500",  bio: "Ex-Google engineer. Loves building fast, beautiful products." },
  { name: "Marcus Lee",     role: "Head of Product",         avatar: "ML", color: "bg-cyan-500",    bio: "Obsessed with vendor workflows and zero-friction UX." },
  { name: "Sofia Nguyen",   role: "Head of Design",          avatar: "SN", color: "bg-pink-500",    bio: "Crafts the dark-mode UI that vendors fall in love with." },
  { name: "James Okafor",   role: "Lead Engineer",           avatar: "JO", color: "bg-emerald-500", bio: "Built the real-time dashboard engine from scratch." },
  { name: "Aisha Malik",    role: "Customer Success",        avatar: "AM", color: "bg-orange-500",  bio: "Helps 10,000+ vendors get the most out of VendorHub." },
];

const values = [
  { icon: Zap,        color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20",    title: "Speed First",       desc: "Every feature is built for speed. Your dashboard loads in milliseconds." },
  { icon: Heart,      color: "text-pink-400",    bg: "bg-pink-500/10 border-pink-500/20",    title: "Vendor Obsessed",   desc: "We talk to vendors every day. Every feature solves a real problem." },
  { icon: ShieldCheck,color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", title: "Security First", desc: "Your business data is encrypted and protected at all times." },
  { icon: Globe,      color: "text-cyan-400",    bg: "bg-cyan-500/10 border-cyan-500/20",    title: "Built to Scale",    desc: "From 10 products to 100,000 — VendorHub grows with you." },
];

const milestones = [
  { year: "2021", title: "VendorHub Founded",        desc: "Started with a simple idea: vendors deserve better tools." },
  { year: "2022", title: "1,000 Vendors",             desc: "Reached our first thousand vendors in under 12 months." },
  { year: "2023", title: "Launched Pro Plan",         desc: "Introduced advanced analytics and unlimited orders." },
  { year: "2024", title: "$1M Revenue Processed",     desc: "Our vendors collectively crossed $1M in monthly revenue." },
  { year: "2025", title: "10,000+ Active Vendors",    desc: "Expanded to 50+ countries with enterprise-grade features." },
  { year: "2026", title: "Next Chapter",              desc: "AI-powered insights, API marketplace, and much more." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050508]">
      <Navbar />
      <main className="pt-16">

        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimateIn>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-6">
                Our Story
              </span>
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                Built by vendors,
                <span className="block gradient-text">for vendors</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                We were frustrated by clunky vendor tools. So we built VendorHub — the dashboard we always wished existed. Today, 10,000+ vendors run their business on it.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Stats bar */}
        <section className="border-y border-white/[0.06] bg-[#080a10]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden my-0">
              {[
                { icon: Users,      value: "10,000+", label: "Active Vendors" },
                { icon: Package,    value: "500K+",   label: "Orders Managed" },
                { icon: TrendingUp, value: "$2.4M",   label: "Monthly Revenue" },
                { icon: Globe,      value: "50+",     label: "Countries" },
              ].map((s, i) => (
                <AnimateIn key={s.label} delay={i * 0.07}>
                  <div className="bg-[#080a10] px-8 py-6 text-center hover:bg-blue-500/5 transition-colors">
                    <s.icon className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                    <p className="text-3xl font-black gradient-text mb-1">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 bg-[#050508]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <AnimateIn>
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-semibold text-cyan-400 mb-5">
                  Our Mission
                </span>
                <h2 className="text-4xl font-black text-white mb-5 tracking-tight leading-tight">
                  Empower every vendor
                  <span className="block gradient-text">to run a great business</span>
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  We believe every vendor — no matter how small — deserves enterprise-grade tools. VendorHub democratizes the software that was previously only available to large enterprises.
                </p>
                <p className="text-slate-500 leading-relaxed">
                  Our dark-mode dashboard, real-time analytics, and smart notifications give you the same power as the biggest vendors in the world — at a price that makes sense for your business.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.15} direction="left">
                <div className="grid grid-cols-2 gap-4">
                  {values.map((v) => (
                    <div key={v.title} className="card-border-hover rounded-2xl p-5">
                      <div className={`w-10 h-10 rounded-xl ${v.bg} border flex items-center justify-center mb-4`}>
                        <v.icon className={`w-5 h-5 ${v.color}`} />
                      </div>
                      <h3 className="text-sm font-bold text-white mb-1.5">{v.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 bg-[#080a10]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn className="text-center mb-14">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-xs font-semibold text-violet-400 mb-4">
                Our Journey
              </span>
              <h2 className="text-4xl font-black text-white tracking-tight">
                From idea to <span className="gradient-text">10,000+ vendors</span>
              </h2>
            </AnimateIn>

            <div className="relative">
              {/* Line */}
              <div className="absolute left-[72px] top-0 bottom-0 w-px bg-white/[0.07] hidden sm:block" />

              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <AnimateIn key={m.year} delay={i * 0.08}>
                    <div className="flex gap-6 items-start">
                      <div className="hidden sm:flex w-[72px] shrink-0 justify-end">
                        <span className="text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-lg mt-1">
                          {m.year}
                        </span>
                      </div>
                      <div className="hidden sm:block w-3 h-3 rounded-full bg-blue-500 border-2 border-[#080a10] mt-2 shrink-0 relative z-10" />
                      <div className="flex-1 card-border-hover rounded-2xl p-5">
                        <span className="sm:hidden text-xs font-bold text-blue-400 mb-2 block">{m.year}</span>
                        <h3 className="text-sm font-bold text-white mb-1">{m.title}</h3>
                        <p className="text-xs text-slate-500">{m.desc}</p>
                      </div>
                    </div>
                  </AnimateIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 bg-[#050508]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateIn className="text-center mb-14">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-400 mb-4">
                The Team
              </span>
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight">
                The people behind <span className="gradient-text">VendorHub</span>
              </h2>
              <p className="text-base text-slate-500 max-w-lg mx-auto">
                A small, passionate team obsessed with making vendors successful.
              </p>
            </AnimateIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {team.map((member, i) => (
                <AnimateIn key={member.name} delay={i * 0.07}>
                  <div className="card-border-hover rounded-2xl p-6 flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${member.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{member.name}</h3>
                      <p className="text-xs text-blue-400 font-medium mb-2">{member.role}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* Target */}
        <section className="py-16 bg-[#080a10] border-y border-white/[0.06]">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <AnimateIn>
              <Target className="w-10 h-10 text-blue-400 mx-auto mb-5" />
              <h2 className="text-3xl font-black text-white mb-4 tracking-tight">
                Our goal for 2026
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Help <span className="text-white font-semibold">50,000 vendors</span> process over <span className="text-white font-semibold">$10M in monthly revenue</span> — all through VendorHub's powerful dashboard. We're just getting started.
              </p>
            </AnimateIn>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
