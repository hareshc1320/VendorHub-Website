import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Zap, ExternalLink } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#050508]">
      {/* Glows */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/12 rounded-full blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-cyan-600/8 rounded-full blur-3xl"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
      />

      {/* Border box */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-white/[0.08] bg-[#080a10] p-12 lg:p-16 text-center overflow-hidden">
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/[0.06] via-transparent to-transparent pointer-events-none" />

          <AnimateIn className="relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-medium text-blue-400 mb-7">
              <Zap className="w-3.5 h-3.5" />
              Start free — no credit card required
            </div>

            <h2 className="text-5xl lg:text-6xl font-black text-white mb-5 leading-tight tracking-tight">
              Ready to grow your
              <span className="block gradient-text">vendor business?</span>
            </h2>

            <p className="text-base text-slate-500 mb-10 max-w-xl mx-auto leading-relaxed">
              Join 10,000+ vendors who use VendorHub's powerful dark-mode dashboard to manage products, track orders, and drive revenue.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-semibold text-white rounded-xl btn-primary group"
              >
                Create Free Account
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-slate-300 border border-white/[0.1] rounded-xl hover:bg-white/[0.04] hover:text-white transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                View Live Demo
              </a>
            </div>

            <p className="text-xs text-slate-700 mt-8">
              Free plan · No time limit · Upgrade anytime
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
