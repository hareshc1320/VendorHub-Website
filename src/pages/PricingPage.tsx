import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PricingSection from "@/components/sections/PricingSection";
import CTASection from "@/components/sections/CTASection";
import AnimateIn from "@/components/ui/AnimateIn";
import { Zap, HelpCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Is the free plan really free forever?",
    a: "Yes! Our Starter plan is free forever with no credit card required. You get up to 50 products, 100 orders/month, and 50 customers — perfect for getting started.",
  },
  {
    q: "Can I upgrade or downgrade at any time?",
    a: "Absolutely. You can upgrade to Pro or Enterprise at any time, and downgrade whenever you want. There are no lock-in contracts.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, MasterCard, AmEx), PayPal, and UPI for Indian customers.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. All data is encrypted at rest and in transit. We use JWT authentication and follow industry-standard security practices.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, we offer a 30-day money-back guarantee on all paid plans. No questions asked.",
  },
  {
    q: "Can I use VendorHub for multiple stores?",
    a: "Each account manages one store. For multiple stores, you'll need separate accounts — or contact us for Enterprise multi-store plans.",
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 bg-[#050508] relative overflow-hidden">
          <div className="absolute inset-0 line-grid opacity-50" />
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <AnimateIn>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-6">
                <Zap className="w-4 h-4" />
                Transparent Pricing
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-slate-900 mb-5 tracking-tight">
                Simple, honest{" "}
                <span className="gradient-text">pricing</span>
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed">
                Start free. No hidden fees. Upgrade when your business grows.
              </p>
            </AnimateIn>
          </div>
        </section>

        <PricingSection />

        {/* FAQ */}
        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <AnimateIn className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] text-slate-400 text-sm font-semibold mb-4">
                <HelpCircle className="w-4 h-4" />
                FAQ
              </div>
              <h2 className="text-4xl font-black text-white tracking-tight">
                Frequently asked questions
              </h2>
            </AnimateIn>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <AnimateIn key={i} delay={i * 0.05}>
                  <div className="border border-white/[0.08] rounded-2xl overflow-hidden bg-[#0f1117]">
                    <button
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.04] transition-colors"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    >
                      <span className="font-semibold text-white pr-8">{faq.q}</span>
                      <span className={`text-slate-400 shrink-0 text-xl font-light transition-transform ${openFaq === i ? "rotate-45" : ""}`}>
                        +
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-5">
                        <p className="text-slate-400 leading-relaxed">{faq.a}</p>
                      </div>
                    )}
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

