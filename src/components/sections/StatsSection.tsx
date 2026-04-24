import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";

const stats = [
  { number: 10,   prefix: "",  suffix: "K+",  label: "Active Vendors",    sub: "Across 50+ countries" },
  { number: 2.4,  prefix: "$", suffix: "M",   label: "Revenue Processed", sub: "Monthly avg" },
  { number: 500,  prefix: "",  suffix: "K+",  label: "Orders Managed",    sub: "Every month" },
  { number: 99.9, prefix: "",  suffix: "%",   label: "Uptime Guarantee",  sub: "SLA backed" },
];

function useCountUp(target: number, duration = 1600, inView: boolean) {
  const [value, setValue] = useState(0);
  const raf = useRef<number | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const start = performance.now();
    const animate = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) raf.current = requestAnimationFrame(animate);
      else setValue(target);
    };
    raf.current = requestAnimationFrame(animate);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [inView, target, duration]);

  return value;
}

function StatCard({ number, prefix, suffix, label, sub, delay }: (typeof stats)[0] & { delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const animated = useCountUp(number, 1600, inView);

  const formatted =
    Number.isInteger(number)
      ? Math.round(animated).toString()
      : animated.toFixed(1);

  return (
    <AnimateIn delay={delay}>
      <div ref={ref} className="bg-[#080a10] px-8 py-6 text-center hover:bg-blue-500/5 transition-colors">
        <p className="text-3xl lg:text-4xl font-black gradient-text mb-1">
          {prefix}{formatted}{suffix}
        </p>
        <p className="text-sm font-semibold text-white mb-0.5">{label}</p>
        <p className="text-xs text-slate-600">{sub}</p>
      </div>
    </AnimateIn>
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-6 border-y border-white/[0.06] bg-[#080a10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}
