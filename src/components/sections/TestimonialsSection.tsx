import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";

const testimonials = [
  {
    name: "Sarah Johnson", role: "Boutique Owner", avatar: "SJ", color: "bg-pink-500",
    text: "VendorHub completely transformed how I run my boutique. The dark dashboard is gorgeous. Revenue up 40% since switching!",
  },
  {
    name: "Marcus Chen", role: "Electronics Vendor", avatar: "MC", color: "bg-blue-500",
    text: "The order management is unreal. Real-time notifications, clean UI, fast as hell. Best investment for my business this year.",
  },
  {
    name: "Priya Patel", role: "Handmade Crafts", avatar: "PP", color: "bg-violet-500",
    text: "I needed something affordable AND powerful. VendorHub delivers enterprise-level tools for a small vendor budget. Incredible value.",
  },
  {
    name: "David Williams", role: "Food Vendor", avatar: "DW", color: "bg-orange-500",
    text: "Low stock alerts changed everything. I've cut waste by 30% and customers are always satisfied. The analytics are top-notch.",
  },
  {
    name: "Amira Hassan", role: "Fashion Retailer", avatar: "AH", color: "bg-emerald-500",
    text: "The customer CRM helped me understand my buyers. I know who my best customers are and my sales are up 25% because of it.",
  },
  {
    name: "James Park", role: "Tech Accessories", avatar: "JP", color: "bg-cyan-500",
    text: "Tried 4 platforms before VendorHub. Nothing comes close. The dark UI, speed, and feature set is just leagues ahead of everything else.",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="w-80 shrink-0 card-border-hover rounded-2xl p-6 flex flex-col mx-2">
      <div className="flex gap-0.5 text-yellow-400 text-sm mb-4">{"★★★★★"}</div>
      <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-5">"{t.text}"</p>
      <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
        <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-slate-600">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: typeof testimonials; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} />
        ))}
      </motion.div>
    </div>
  );
}

export default function TestimonialsSection() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section className="py-24 bg-[#050508] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <AnimateIn className="text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-semibold text-emerald-400 mb-4">
            Vendor stories
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Loved by{" "}
            <span className="gradient-text">10,000+ vendors</span>
          </h2>
          <p className="text-base text-slate-500 max-w-lg mx-auto">
            Real vendors, real results. Here's what they say.
          </p>
        </AnimateIn>
      </div>

      <div className="space-y-4">
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
      </div>
    </section>
  );
}
