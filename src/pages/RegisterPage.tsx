import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const perks = [
  "Free forever plan — no credit card needed",
  "Beautiful dark-mode dashboard ready instantly",
  "Set up products and orders in 5 minutes",
  "Real-time revenue analytics & reports",
  "Smart notifications & low-stock alerts",
];

export default function RegisterPage() {
  const [form, setForm] = useState({ full_name: "", store_name: "", email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);
  const { register } = useAuth();

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (form.password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true); setError(null);
    try {
      await register(form);
      window.location.href = import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app";
    }
    catch (err) { setError(err instanceof Error ? err.message : "Registration failed"); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen flex bg-[#050508]">
      {/* Left */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#080a10] border-r border-white/[0.06] items-center justify-center p-12">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-sm"
        >
          <Link to="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="text-xl font-bold text-white">Vendor<span className="gradient-text">Hub</span></span>
          </Link>

          <h2 className="text-3xl font-black text-white mb-2 leading-tight">
            Start managing your
            <br />business today
          </h2>
          <p className="text-slate-500 mb-8">
            Join thousands of vendors who use VendorHub's powerful dashboard.
          </p>

          <ul className="space-y-3">
            {perks.map(p => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">{p}</span>
              </li>
            ))}
          </ul>

          {/* Mini mockup badge */}
          <div className="mt-10 p-4 rounded-2xl border border-white/[0.07] bg-[#0a0c14]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <span className="text-xs text-white font-semibold">VendorHub Dashboard</span>
              <span className="ml-auto flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] text-emerald-400">Live</span>
              </span>
            </div>
            <div className="flex gap-2">
              {["Products","Orders","Revenue","Customers"].map(t => (
                <span key={t} className="text-[9px] px-2 py-1 rounded-lg bg-white/[0.04] text-slate-500 border border-white/[0.06]">{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md py-8"
        >
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="text-xl font-bold text-white">Vendor<span className="gradient-text">Hub</span></span>
          </Link>

          <h1 className="text-3xl font-black text-white mb-2">Create your account</h1>
          <p className="text-slate-500 mb-8">
            Already have one?{" "}
            <Link to="/login" className="text-blue-400 font-semibold hover:text-blue-300">Sign in →</Link>
          </p>

          {error && (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
              <AlertCircle className="w-4 h-4 shrink-0" />{error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                <input type="text" value={form.full_name} onChange={set("full_name")} required
                  placeholder="John Smith"
                  className="w-full px-4 py-3 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Store Name</label>
                <input type="text" value={form.store_name} onChange={set("store_name")} required
                  placeholder="My Store"
                  className="w-full px-4 py-3 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email address</label>
              <input type="email" value={form.email} onChange={set("email")} required
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Password <span className="text-slate-600 font-normal">(min. 8 characters)</span>
              </label>
              <div className="relative">
                <input type={showPwd ? "text" : "password"} value={form.password} onChange={set("password")} required minLength={8}
                  placeholder="Create a strong password"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 pr-12 text-sm"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-xl font-semibold text-white btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account...</>
              ) : (
                <>Create Free Account <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-xs text-slate-700 text-center mt-6">
            By creating an account, you agree to our{" "}
            <a href="#" className="hover:text-slate-500 underline">Terms</a> and{" "}
            <a href="#" className="hover:text-slate-500 underline">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
