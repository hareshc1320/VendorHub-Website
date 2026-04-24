import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", to: "/features" },
  { label: "Pricing",  to: "/pricing"  },
  { label: "Blog",     to: "/blog"     },
  { label: "About",    to: "/about"    },
  { label: "Contact",  to: "/contact"  },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout }            = useAuth();
  const { pathname }                = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled
        ? "bg-[#050508]/90 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/40"
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Vendor<span className="gradient-text">Hub</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} className={cn(
                "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                pathname === l.to
                  ? "text-blue-400 bg-blue-500/10"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
              )}>
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-slate-400">Hi, {user.full_name?.split(" ")[0]}</span>
                <a href={import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app"} className="px-4 py-2 text-sm font-semibold text-white rounded-xl btn-primary">
                  Dashboard →
                </a>
                <button onClick={logout} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <>
                <a
                  href={import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors px-3 py-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Demo
                </a>
                <Link to="/login" className="text-sm font-medium text-slate-400 hover:text-white transition-colors px-3 py-2">
                  Sign in
                </Link>
                <Link to="/register" className="px-5 py-2.5 text-sm font-semibold text-white rounded-xl btn-primary">
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/[0.06] bg-[#050508]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(l => (
                <Link key={l.to} to={l.to} className="block px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors">
                  {l.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/[0.06] space-y-2">
                {user ? (
                  <a href={import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app"} className="block px-4 py-3 text-center text-sm font-semibold text-white rounded-xl btn-primary">
                    Go to Dashboard
                  </a>
                ) : (
                  <>
                    <a
                      href={import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-400 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/10 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Demo
                    </a>
                    <Link to="/login" className="block px-4 py-2.5 text-center text-sm font-medium text-slate-400 border border-white/[0.08] rounded-xl hover:bg-white/[0.04] transition-colors">
                      Sign in
                    </Link>
                    <Link to="/register" className="block px-4 py-3 text-center text-sm font-semibold text-white rounded-xl btn-primary">
                      Get Started Free
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
