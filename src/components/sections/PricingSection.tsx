import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, Zap } from "lucide-react";
import AnimateIn from "@/components/ui/AnimateIn";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/api-client";

interface Plan {
  id: string;
  name: string;
  price: number;
  yearly_price: number;
  period: string;
  description: string;
  badge: string | null;
  highlight: boolean;
  features: string[];
}

const fallbackPlans: Plan[] = [
  {
    id: "free",
    name: "Starter",
    price: 0, yearly_price: 0, period: "forever",
    description: "Perfect to get started",
    badge: null, highlight: false,
    features: ["Up to 50 products","100 orders/month","50 customers","Basic analytics","Email notifications","Community support"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 29, yearly_price: 24, period: "month",
    description: "For growing businesses",
    badge: "Most Popular", highlight: true,
    features: ["Unlimited products","Unlimited orders","Unlimited customers","Advanced analytics","Revenue reports","Priority support","Data export","Custom notifications"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 79, yearly_price: 65, period: "month",
    description: "For large-scale vendors",
    badge: null, highlight: false,
    features: ["Everything in Pro","Multi-user access","REST API access","Custom integrations","Dedicated account manager","SLA guarantee","White-label option","Onboarding call"],
  },
];

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const [plans, setPlans]   = useState<Plan[]>(fallbackPlans);

  useEffect(() => {
    apiFetch<Plan[]>("/pricing")
      .then(data => { if (data?.length) setPlans(data); })
      .catch(() => {});
  }, []);

  return (
    <section className="py-24 bg-[#080a10] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn className="text-center mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-4">
            Simple pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Plans that grow{" "}
            <span className="gradient-text">with you</span>
          </h2>
          <p className="text-base text-slate-500 max-w-lg mx-auto mb-8">
            Start free. No hidden fees. Upgrade when your business is ready.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-1 bg-[#0f1117] rounded-xl p-1 border border-white/[0.08]">
            <button
              onClick={() => setYearly(false)}
              className={cn("px-5 py-2 text-sm font-medium rounded-lg transition-all",
                !yearly ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" : "text-slate-500 hover:text-slate-300"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn("px-5 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-2",
                yearly ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" : "text-slate-500 hover:text-slate-300"
              )}
            >
              Yearly
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/20">
                -20%
              </span>
            </button>
          </div>
        </AnimateIn>

        <div className="grid lg:grid-cols-3 gap-4">
          {plans.map((plan, i) => {
            const displayPrice = yearly && plan.yearly_price > 0 ? plan.yearly_price : plan.price;
            const ctaClass = plan.highlight
              ? "btn-primary text-white"
              : "border border-white/[0.12] text-slate-300 hover:bg-white/[0.05] hover:text-white";
            const ctaLabel = plan.price === 0 ? "Get Started Free" : plan.id === "enterprise" ? "Contact Sales" : `Start ${plan.name} Trial`;

            return (
              <AnimateIn key={plan.id} delay={i * 0.1}>
                <div className={cn(
                  "relative rounded-2xl p-7 h-full flex flex-col transition-all duration-300",
                  plan.highlight
                    ? "bg-[#0f1423] border-2 border-blue-500/50 shadow-xl shadow-blue-500/10"
                    : "card-border"
                )}>
                  {plan.highlight && plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold shadow-lg shadow-blue-500/30">
                        <Zap className="w-3 h-3" />
                        {plan.badge}
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-base font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mb-4">{plan.description}</p>
                    <div className="flex items-end gap-1.5">
                      <span className="text-5xl font-black text-white">
                        {displayPrice === 0 ? "Free" : `$${displayPrice}`}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-slate-500 text-sm mb-2">/mo</span>
                      )}
                    </div>
                    {yearly && plan.price > 0 && plan.yearly_price > 0 && (
                      <p className="text-xs text-emerald-400 font-medium mt-1">
                        Billed ${plan.yearly_price * 12}/year · Save ${(plan.price - plan.yearly_price) * 12}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5 mb-7 flex-1">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className={cn("w-3.5 h-3.5 shrink-0", plan.highlight ? "text-blue-400" : "text-emerald-500")} />
                        <span className="text-xs text-slate-400">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={plan.id === "enterprise" ? "#" : "/register"}
                    className={cn("block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5", ctaClass)}
                  >
                    {ctaLabel}
                  </Link>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn className="text-center mt-8">
          <p className="text-xs text-slate-600">
            All plans include 14-day free trial · No credit card required
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
