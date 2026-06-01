import React from "react";
import { motion } from "motion/react";
import { ArrowUp, Heart, Sparkles, Send, Flame, Globe, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const scrollBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    "Community Growth Strategy",
    "Social Media Orchestration",
    "Viral Creative Content Writing",
    "Audience Retention Analytics",
  ];

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Inquiry received! Siham will reach out to analyze your social channels.");
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/5 font-sans overflow-hidden">
      {/* Visual background atmospheric lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/5 rounded-full filter blur-[100px]" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/5 rounded-full filter blur-[100px]" />
      </div>

      {/* Main Multi-Column Footer Grid */}
      <div className="container max-w-6xl mx-auto px-6 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Brand Presentation Column (4 Cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-violet-500"></span>
              </span>
              <span className="text-lg font-extrabold tracking-wider text-white">
                SIHAM.A <span className="text-pink-500">●</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              Results-driven Digital Marketing and Community Management specialist focused on scaling organic traffic, fostering genuine engagement, and crystallizing brand trust.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase">
                <Flame className="w-3 h-3 text-pink-500" />
                Growth Architect
              </span>
              <span className="flex items-center gap-1 text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 uppercase">
                <Globe className="w-3 h-3 text-cyan-400" />
                Morocco Based
              </span>
            </div>
          </div>

          {/* Site Navigation Map (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Site Architecture
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(link.href.replace("#", ""));
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="group text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 scale-0 group-hover:scale-100 transition-transform duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Marketing Expertise
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              {services.map((srv) => (
                <li key={srv} className="flex items-start gap-2 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0 mt-1.5 animate-pulse" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Fast Pitch Column (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Fast Track Consultation
            </h4>
            <form onSubmit={handleQuickInquiry} className="space-y-2.5">
              <p className="text-[11px] text-slate-400 font-light">
                Submit your email for a dynamic 15-minute branding review.
              </p>
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="partner@agency.com"
                  required
                  className="w-full px-4 py-2.5 bg-slate-900 border border-white/5 rounded-xl text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 p-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-pink-600 text-white cursor-pointer hover:opacity-95 text-[10px] uppercase font-mono tracking-wider flex items-center justify-center"
                >
                  <Send className="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Utility and Copyright bar */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="text-xs text-slate-400 font-light flex items-center justify-center md:justify-start gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-pulse inline" /> for Siham Abouinan
            </p>
            <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
              &copy; {currentYear} Siham Abouinan. All system rights reserved.
            </p>
          </div>

          {/* Quick interactive magnetic-feel Back-to-top button */}
          <motion.button
            onClick={scrollBackToTop}
            whileHover={{ y: -4, scale: 1.05, borderColor: "rgba(139, 92, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-4.5 py-2 rounded-full border border-white/5 bg-slate-900/60 hover:bg-slate-900 text-xs font-mono text-slate-400 hover:text-white backdrop-blur-md transition-all cursor-pointer shadow-lg"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-violet-400 group-hover:translate-y-[-2px] transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

