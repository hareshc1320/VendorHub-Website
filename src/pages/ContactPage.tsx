import { useState, type FormEvent } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimateIn from "@/components/ui/AnimateIn";
import { Mail, MessageSquare, Clock, MapPin, Send, CheckCircle2, AlertCircle, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    title: "Email Us",
    value: "support@yourdomain.com",
    sub: "We reply within 24 hours",
  },
  {
    icon: MessageSquare,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
    title: "Live Chat",
    value: "Available in dashboard",
    sub: "Mon–Fri, 9am–6pm IST",
  },
  {
    icon: Phone,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
    title: "Phone Support",
    value: "+91 1234567890",
    sub: "Pro & Enterprise plans only",
  },
  {
    icon: MapPin,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    title: "Office",
    value: "Ahmedabad, Gujarat",
    sub: "India — 380015",
  },
];

const faqs = [
  { q: "How quickly do you respond?",    a: "We respond to all emails within 24 hours. Pro users get priority support with 4-hour response times." },
  { q: "Do you offer phone support?",    a: "Phone support is available for Pro and Enterprise plan users during business hours (9am–6pm IST)." },
  { q: "Can I request a demo?",          a: "Yes! Fill out the contact form and select 'Request a Demo'. We'll schedule a call at your convenience." },
  { q: "How do I report a bug?",         a: "Use the contact form below or email bugs@vendorhub.io with steps to reproduce. We take bugs seriously." },
];

const subjects = [
  "General Inquiry",
  "Technical Support",
  "Billing & Payments",
  "Request a Demo",
  "Partnership",
  "Report a Bug",
  "Feature Request",
  "Other",
];

type Status = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call — replace with real endpoint
    await new Promise(r => setTimeout(r, 1500));
    setStatus("success");
  }

  const inputCls = "w-full px-4 py-3.5 rounded-xl bg-[#0f1117] border border-white/[0.08] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-white placeholder:text-slate-600 text-sm";

  return (
    <div className="min-h-screen bg-[#050508]">
      <Navbar />
      <main className="pt-16">

        {/* Hero */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 dot-grid opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-blue-600/8 rounded-full blur-3xl" />
          <div className="relative max-w-3xl mx-auto px-4 text-center">
            <AnimateIn>
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-semibold text-blue-400 mb-6">
                Get in touch
              </span>
              <h1 className="text-5xl lg:text-6xl font-black text-white mb-5 tracking-tight">
                We'd love to
                <span className="block gradient-text">hear from you</span>
              </h1>
              <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
                Have a question, need help, or just want to say hi? Our team is here and ready to help you succeed with VendorHub.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Contact info cards */}
        <section className="pb-16 bg-[#050508]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((c, i) => (
                <AnimateIn key={c.title} delay={i * 0.07}>
                  <div className="card-border-hover rounded-2xl p-5 text-center">
                    <div className={`w-11 h-11 rounded-xl ${c.bg} border flex items-center justify-center mx-auto mb-4`}>
                      <c.icon className={`w-5 h-5 ${c.color}`} />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1">{c.title}</h3>
                    <p className="text-sm text-slate-300 font-medium mb-1">{c.value}</p>
                    <p className="text-xs text-slate-600">{c.sub}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* Main — Form + FAQ */}
        <section className="py-16 bg-[#080a10] border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-10">

              {/* Contact Form */}
              <AnimateIn className="lg:col-span-3">
                <div className="card-border rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-7">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <Send className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Send a Message</h2>
                      <p className="text-xs text-slate-500">We'll get back to you within 24 hours</p>
                    </div>
                  </div>

                  {status === "success" ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-slate-400 text-sm max-w-xs">
                        Thanks for reaching out. We'll get back to you at <span className="text-white">{form.email}</span> within 24 hours.
                      </p>
                      <button
                        onClick={() => { setForm({ name: "", email: "", subject: "", message: "" }); setStatus("idle"); }}
                        className="mt-6 px-5 py-2.5 text-sm font-medium text-blue-400 border border-blue-500/25 rounded-xl hover:bg-blue-500/10 transition-colors"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-2">Full Name *</label>
                          <input type="text" value={form.name} onChange={set("name")} required
                            placeholder="John Smith" className={inputCls} />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-2">Email Address *</label>
                          <input type="email" value={form.email} onChange={set("email")} required
                            placeholder="you@example.com" className={inputCls} />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-2">Subject *</label>
                        <select value={form.subject} onChange={set("subject")} required
                          className={`${inputCls} appearance-none cursor-pointer`}
                        >
                          <option value="" disabled>Select a subject...</option>
                          {subjects.map(s => <option key={s} value={s} className="bg-[#0f1117]">{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-2">Message *</label>
                        <textarea
                          value={form.message} onChange={set("message")} required rows={5}
                          placeholder="Tell us how we can help you..."
                          className={`${inputCls} resize-none`}
                        />
                      </div>

                      {status === "error" && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          Something went wrong. Please try again.
                        </div>
                      )}

                      <button type="submit" disabled={status === "sending"}
                        className="w-full py-3.5 rounded-xl font-semibold text-white btn-primary disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                      >
                        {status === "sending" ? (
                          <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                        ) : (
                          <><Send className="w-4 h-4" /> Send Message</>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </AnimateIn>

              {/* FAQ */}
              <AnimateIn className="lg:col-span-2" delay={0.15}>
                <div className="mb-7">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">Quick Answers</h2>
                      <p className="text-xs text-slate-500">Common questions answered</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {faqs.map((faq, i) => (
                      <div key={i} className="card-border rounded-xl p-4">
                        <h4 className="text-sm font-semibold text-white mb-2">{faq.q}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Response time badge */}
                <div className="card-border rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-white">Response Times</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { plan: "Free",       time: "Within 24 hours", color: "text-slate-400" },
                      { plan: "Pro",        time: "Within 4 hours",  color: "text-blue-400"  },
                      { plan: "Enterprise", time: "Within 1 hour",   color: "text-cyan-400"  },
                    ].map(r => (
                      <div key={r.plan} className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">{r.plan} Plan</span>
                        <span className={`text-xs font-semibold ${r.color}`}>{r.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
