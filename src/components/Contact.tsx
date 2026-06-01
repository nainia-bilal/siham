import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Form validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate elite submission with setTimeout
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1800);
  };

  const contactDetails = [
    {
      title: "Email Me",
      value: "sihamabouinanrhm@gmail.com",
      href: "mailto:sihamabouinanrhm@gmail.com",
      icon: Mail,
      color: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    },
    {
      title: "Call / WhatsApp",
      value: "+212 669205610",
      href: "tel:+212669205610",
      icon: Phone,
      color: "text-pink-400 border-pink-500/30 bg-pink-500/10",
    },
    {
      title: "Current Location",
      value: "Bouskoura, Casablanca, Morocco",
      href: "https://maps.google.com/?q=Bouskoura,Casablanca,Morocco",
      icon: MapPin,
      color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/in/siham-abouinan-placeholder", // [LINKEDIN URL] placeholder
      icon: Linkedin,
      color: "hover:bg-blue-600/20 hover:text-blue-400 hover:border-blue-500/50",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/siham-abouinan-placeholder", // [INSTAGRAM URL] placeholder
      icon: Instagram,
      color: "hover:bg-pink-600/20 hover:text-pink-400 hover:border-pink-500/50",
    },
    {
      name: "Facebook",
      href: "https://facebook.com/siham-abouinan-placeholder", // [FACEBOOK URL] placeholder
      icon: Facebook,
      color: "hover:bg-violet-600/20 hover:text-violet-400 hover:border-violet-500/50",
    },
    {
      name: "TikTok",
      // Custom TikTok icon represents [TIKTOK URL] placeholder
      href: "https://tiktok.com/@siham-abouinan-placeholder", 
      icon: () => (
        <svg
          className="w-5 h-5 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.95 1.2 2.27 2 3.76 2.29v4.03c-1.67-.09-3.26-.74-4.52-1.84a8.1 8.1 0 0 1-1.25-1.39v8.32c.12 2.12-.51 4.26-1.78 5.97-1.4 1.88-3.56 3.12-5.89 3.28-2.6.25-5.27-.67-7.07-2.58-1.95-2.02-2.79-4.9-2.18-7.66.5-2.28 1.88-4.32 3.84-5.5a8.39 8.39 0 0 1 6.54-.78V8.15c-1.43-.37-2.77-1.16-3.79-2.25A7.8 7.8 0 0 1 5.925 1.3c0-.42.04-.84.1-1.26h4.14c-.03.5.03.99.17 1.47a3.83 3.83 0 0 0 3.39 2.74v-4.2c.26-.01.53-.02.8-.03Z" />
        </svg>
      ),
      color: "hover:bg-emerald-600/20 hover:text-emerald-400 hover:border-emerald-500/50",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Background blobs for premium lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-violet-600/5 rounded-full filter blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/5 rounded-full filter blur-[100px]" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-mono font-medium tracking-wider uppercase"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Let&apos;s Build Together
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Me Directly</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Info Cards & Networks */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
                Contact <span className="text-violet-400">Details</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light">
                Have an upcoming branding project, social channel launch, or community engagement milestone? Contact me directly via email, phone, or any social networks listed below.
              </p>

              {/* Individual Contact Widgets */}
              <div className="space-y-4">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <a
                      key={detail.title}
                      href={detail.href}
                      target={detail.title.includes("Location") ? "_blank" : undefined}
                      rel={detail.title.includes("Location") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-violet-500/30 hover:bg-slate-900/60 transition-all duration-300 group"
                    >
                      <div className={`p-3 rounded-xl border ${detail.color} transition-all`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-500 block">
                          {detail.title}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                          {detail.value}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Links Placeholders */}
            <div className="space-y-4 pt-6 border-t border-white/5">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                [ SOCIAL LINKS ]
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center p-3 rounded-xl border border-white/5 bg-white/5 text-slate-300 transition-all duration-300 ${social.color}`}
                      title={social.name}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Interactive Glassmorphism Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 rounded-3xl bg-slate-900/40 border border-white/10 p-8 sm:p-10 backdrop-blur-md relative overflow-hidden group shadow-2xl"
          >
            {/* Feedback system overlays */}
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/90 z-25 flex flex-col items-center justify-center p-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 120, delay: 0.1 }}
                    className="p-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-4"
                  >
                    <CheckCircle className="w-12 h-12" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-100">Message Received!</h3>
                  <p className="text-sm text-slate-400 mt-2 max-w-sm">
                    Thank you for reaching out. Siham will review your connection request and respond promptly to work on your marketing campaigns!
                  </p>
                  <motion.button
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 px-5 py-2 rounded-full border border-white/10 hover:border-violet-500/30 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition-all"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="flex items-center gap-2 mb-2 text-xs font-mono text-pink-400 uppercase">
                <Sparkles className="w-4 h-4 animate-spin text-violet-400" />
                Fill Out the Inquiry Form
              </div>

              {/* Display Error if any */}
              {error && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Grid Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold uppercase required">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/50 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/40 transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 font-bold uppercase required">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="yourname@domain.com"
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/50 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/40 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 font-bold uppercase">
                  Subject Inquiry
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="E.g., Brand Strategy Consultation"
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/50 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/40 transition-all"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 font-bold uppercase required">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Detail your requirements here..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-950/50 text-xs sm:text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/40 transition-all resize-none"
                  required
                />
              </div>

              {/* Submit CTA */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 text-white bg-gradient-to-r from-violet-600 to-pink-600 transition-all opacity-95 hover:opacity-100 cursor-pointer shadow-lg shadow-violet-500/10 ${
                  isSubmitting ? "pointer-events-none scale-98" : ""
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Delivering Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
