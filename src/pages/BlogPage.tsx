import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimateIn from "@/components/ui/AnimateIn";
import { Link } from "react-router-dom";
import { BookOpen, Clock, ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "#",
    category: "Product Update",
    categoryColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    title: "Introducing VendorHub 2.0 — Dark Mode, Reports & More",
    excerpt: "We've completely redesigned the dashboard with a stunning dark mode, added advanced analytics reports, CSV exports, and a new pricing management panel.",
    author: "Arjun Mehta",
    role: "CEO",
    date: "Apr 18, 2026",
    readTime: "4 min read",
    featured: true,
  },
  {
    slug: "#",
    category: "Tips & Tricks",
    categoryColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "5 Ways to Boost Your Store Revenue with VendorHub Analytics",
    excerpt: "Learn how top vendors use the Reports page to identify best-selling products, peak order times, and customer retention patterns to grow revenue by 30%.",
    author: "Priya Sharma",
    role: "Head of Product",
    date: "Apr 12, 2026",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "#",
    category: "Guide",
    categoryColor: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    title: "Complete Setup Guide: From Zero to Your First Sale in 10 Minutes",
    excerpt: "A step-by-step walkthrough of setting up your VendorHub store — adding products, configuring pricing, and receiving your first order.",
    author: "Rohan Verma",
    role: "Lead Engineer",
    date: "Apr 5, 2026",
    readTime: "10 min read",
    featured: false,
  },
  {
    slug: "#",
    category: "Integrations",
    categoryColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    title: "REST API Deep Dive: Building Custom Integrations with VendorHub",
    excerpt: "Our Enterprise plan includes full REST API access. This guide covers authentication, endpoints, rate limits, and real-world integration examples.",
    author: "Divya Nair",
    role: "API Engineer",
    date: "Mar 28, 2026",
    readTime: "8 min read",
    featured: false,
  },
  {
    slug: "#",
    category: "Case Study",
    categoryColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    title: "How Sneha's Boutique Grew 3x Using VendorHub in 6 Months",
    excerpt: "Sneha Patel went from managing orders in spreadsheets to running a fully automated store. Here's how VendorHub transformed her business operations.",
    author: "Content Team",
    role: "VendorHub",
    date: "Mar 20, 2026",
    readTime: "5 min read",
    featured: false,
  },
  {
    slug: "#",
    category: "Security",
    categoryColor: "text-red-400 bg-red-500/10 border-red-500/20",
    title: "How VendorHub Keeps Your Store Data Safe",
    excerpt: "We take security seriously. From JWT authentication and bcrypt password hashing to SQLite encryption — here's everything we do to protect your data.",
    author: "Vikram Singh",
    role: "Security Lead",
    date: "Mar 10, 2026",
    readTime: "7 min read",
    featured: false,
  },
];

function AuthorAvatar({ name }: { name: string }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-[10px] font-bold text-blue-400">
      {initials}
    </div>
  );
}

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-[#050508]">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-40" />
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <AnimateIn>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-6">
                <BookOpen className="w-3.5 h-3.5" />
                Blog & Updates
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-5 tracking-tight">
                Stories, guides &{" "}
                <span className="gradient-text">updates</span>
              </h1>
              <p className="text-xl text-slate-500">
                Product news, vendor tips, and deep dives from the VendorHub team.
              </p>
            </AnimateIn>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          {/* Featured post */}
          <AnimateIn className="mb-10">
            <Link to={featured.slug} className="group block rounded-2xl border border-white/[0.06] bg-[#080a10] overflow-hidden hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-5">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${featured.categoryColor}`}>
                    {featured.category}
                  </span>
                  <span className="text-xs text-slate-600">Featured</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3 group-hover:text-blue-400 transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-slate-500 leading-relaxed mb-6 max-w-2xl">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <AuthorAvatar name={featured.author} />
                    <div>
                      <p className="text-xs font-semibold text-slate-300">{featured.author}</p>
                      <p className="text-[11px] text-slate-600">{featured.role}</p>
                    </div>
                    <span className="text-slate-700 text-xs mx-1">·</span>
                    <span className="text-xs text-slate-600">{featured.date}</span>
                    <span className="text-slate-700 text-xs mx-1">·</span>
                    <span className="flex items-center gap-1 text-xs text-slate-600">
                      <Clock className="w-3 h-3" /> {featured.readTime}
                    </span>
                  </div>
                  <span className="hidden sm:flex items-center gap-1 text-xs font-semibold text-blue-400 group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </AnimateIn>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post, i) => (
              <AnimateIn key={post.title} delay={i * 0.07}>
                <Link to={post.slug} className="group flex flex-col h-full rounded-2xl border border-white/[0.06] bg-[#080a10] p-6 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
                  <span className={`inline-flex items-center self-start px-2.5 py-1 rounded-full text-xs font-semibold border mb-4 ${post.categoryColor}`}>
                    {post.category}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-blue-400 transition-colors leading-snug flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-2 pt-4 border-t border-white/[0.04]">
                    <AuthorAvatar name={post.author} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-400">{post.author}</p>
                    </div>
                    <span className="flex items-center gap-1 text-[11px] text-slate-600">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
