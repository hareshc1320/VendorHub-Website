import AnimateIn from "@/components/ui/AnimateIn";

const stats = [
  { value: "10K+",  label: "Active Vendors",    sub: "Across 50+ countries" },
  { value: "$2.4M", label: "Revenue Processed", sub: "Monthly avg" },
  { value: "500K+", label: "Orders Managed",     sub: "Every month" },
  { value: "99.9%", label: "Uptime Guarantee",   sub: "SLA backed" },
];

export default function StatsSection() {
  return (
    <section className="relative py-6 border-y border-white/[0.06] bg-[#080a10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <AnimateIn key={s.label} delay={i * 0.08}>
              <div className="bg-[#080a10] px-8 py-6 text-center hover:bg-blue-500/5 transition-colors">
                <p className="text-3xl lg:text-4xl font-black gradient-text mb-1">{s.value}</p>
                <p className="text-sm font-semibold text-white mb-0.5">{s.label}</p>
                <p className="text-xs text-slate-600">{s.sub}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
