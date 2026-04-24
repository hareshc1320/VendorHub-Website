import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, AlertCircle, TrendingUp, ShoppingCart, Users } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const previewStats = [
  { icon: TrendingUp, label: "Total Revenue",  value: "$24,500", change: "+18%", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: ShoppingCart, label: "Total Orders", value: "1,284",   change: "+12%", color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20" },
  { icon: Users,        label: "Customers",    value: "890",     change: "+8%",  color: "text-violet-400",  bg: "bg-violet-500/10 border-violet-500/20" },
];

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const { login } = useAuth();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      await login(email, password);
      window.location.href = import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app";
    }
    catch (err) { setError(err instanceof Error ? err.message : "Login failed"); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen flex bg-[#050508]">
      {/* Left — preview */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#080a10] border-r border-white/[0.06] items-center justify-center p-12">
        <div className="absolute inset-0 dot-grid opacity-50" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative w-full max-w-sm"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="text-xl font-bold text-white">Vendor<span className="gradient-text">Hub</span></span>
          </Link>

          <h2 className="text-3xl font-black text-white mb-2 leading-tight">
            Welcome back
          </h2>
          <p className="text-slate-500 mb-8">Your dashboard is waiting for you.</p>

          {/* Mini dashboard preview */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#0a0c14] p-4 mb-6">
            <p className="text-xs text-slate-500 mb-3 font-medium uppercase tracking-wider">Your Stats</p>
            <div className="space-y-2.5">
              {previewStats.map(s => (
                <div key={s.label} className={`flex items-center gap-3 p-3 rounded-xl border ${s.bg}`}>
                  <div className={`w-8 h-8 rounded-lg ${s.bg} border flex items-center justify-center shrink-0`}>
                    <s.icon className={`w-4 h-4 ${s.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500">{s.label}</p>
                    <p className="text-sm font-bold text-white">{s.value}</p>
                  </div>
                  <span className={`text-xs font-semibold ${s.color}`}>{s.change}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-700 text-center">Sign in to access your real-time data →</p>
        </motion.div>
      </div>

      {/* Right — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="text-xl font-bold text-white">Vendor<span className="gradient-text">Hub</span></span>
          </Link>

          <h1 className="text-3xl font-black text-white mb-2">Sign in</h1>
          <p className="text-slate-500 mb-8">
            No account?{" "}
            <Link to="/register" className="text-blue-400 font-semibold hover:text-blue-300">
              Create one free →
            </Link>
          </p>

          {error && (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-400">Password</label>
                <a href="#" className="text-xs text-blue-400 hover:text-blue-300">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white pr-12 text-sm"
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
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</>
              ) : (
                <>Sign in to Dashboard <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-xs text-slate-700 text-center mt-6">
            By signing in, you agree to our{" "}
            <a href="#" className="hover:text-slate-500 underline">Terms</a> and{" "}
            <a href="#" className="hover:text-slate-500 underline">Privacy Policy</a>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
