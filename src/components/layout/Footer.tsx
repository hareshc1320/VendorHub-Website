import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin } from "lucide-react";

const links = {
  Product: [
    { label: "Features",  to: "/features" },
    { label: "Pricing",   to: "/pricing" },
    { label: "Dashboard", to: import.meta.env.VITE_ADMIN_URL ?? "https://vendor-hub-admin.vercel.app" },
  ],
  Company: [
    { label: "About",   to: "/about"   },
    { label: "Blog",    to: "/blog"    },
    { label: "Careers", to: "#"        },
  ],
  Support: [
    { label: "Help Center", to: "#"        },
    { label: "Docs",        to: "#"        },
    { label: "Contact",     to: "/contact" },
  ],
  Legal: [
    { label: "Privacy", to: "#" },
    { label: "Terms",   to: "#" },
    { label: "Cookies", to: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#080a10] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <span className="text-lg font-bold text-white">
                Vendor<span className="gradient-text">Hub</span>
              </span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-[220px]">
              The all-in-one dark-mode dashboard for modern vendors.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-600 hover:text-white hover:border-white/20 transition-colors">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    {item.to.startsWith("http") ? (
                      <a href={item.to} className="text-sm text-slate-600 hover:text-slate-300 transition-colors">{item.label}</a>
                    ) : (
                      <Link to={item.to} className="text-sm text-slate-600 hover:text-slate-300 transition-colors">{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="pt-8 pb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/[0.06]">
          {[
            { icon: "🔒", label: "SSL Secured"        },
            { icon: "⚡", label: "99.9% Uptime"       },
            { icon: "💰", label: "30-Day Money Back"  },
            { icon: "🛟", label: "24/7 Support"       },
            { icon: "🔄", label: "Free Updates"       },
          ].map(b => (
            <div key={b.label} className="flex items-center gap-1.5">
              <span className="text-sm">{b.icon}</span>
              <span className="text-xs text-slate-600 font-medium">{b.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-700">© {new Date().getFullYear()} VendorHub. All rights reserved.</p>
          <p className="text-xs text-slate-700">Built for modern vendors</p>
        </div>
      </div>
    </footer>
  );
}
