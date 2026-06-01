import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeItem, setActiveItem] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple robust intersection detection for scrolling
      const scrollPosition = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.replace("#", ""));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveItem(item.href);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsOpen(false);
    setActiveItem(href);
    const element = document.getElementById(href.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      {/* Dynamic Island styled Pill Container */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className={`w-full max-w-4xl rounded-full border border-slate-200/20 bg-slate-900/60 transition-all duration-300 backdrop-blur-xl ${
          isScrolled
            ? "shadow-2xl shadow-violet-500/10 scale-95 border-violet-500/20 py-2.5 px-6"
            : "py-3 px-8 border-white/10"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleClick("#home");
            }}
            className="group flex items-center gap-2 cursor-pointer font-sans"
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-violet-500"></span>
            </span>
            <span className="text-sm font-semibold tracking-wider text-slate-100 group-hover:text-violet-400 transition-colors">
              SIHAM.A <span className="text-pink-500 text-xs">●</span>
            </span>
          </motion.a>

          {/* Large screens navigation links */}
          <div className="hidden md:flex items-center gap-1 bg-slate-950/40 rounded-full p-1 border border-white/5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.href;
              return (
                <button
                  key={item.href}
                  onClick={() => handleClick(item.href)}
                  className={`relative text-xs font-medium px-4 py-2 rounded-full cursor-pointer transition-colors duration-200 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav bg-indicator"
                      className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Quick Contact Badge / CTA */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClick("#contact");
              }}
              className="flex items-center gap-1.5 px-4 font-sans py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-violet-500/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
              <ArrowUpRight className="w-3 w-3 text-pink-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-300 focus:outline-none focus:ring-1 focus:ring-violet-500/50"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden mt-3 rounded-2xl bg-slate-950/80 border border-white/5 p-2 backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-1 py-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeItem === item.href;
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleClick(item.href)}
                      className={`text-left text-xs font-medium px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white font-semibold"
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
