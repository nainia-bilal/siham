import { motion } from "motion/react";
import { Award, Compass, Heart, TrendingUp, Sparkles, MessageCircle, FileSpreadsheet } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Community Growth", value: "+140%", detail: "Avg. social growth", icon: TrendingUp, color: "from-violet-500 to-pink-500" },
    { label: "Content Optimization", value: "3.5x", detail: "Engagement rate lift", icon: MessageCircle, color: "from-pink-500 to-rose-500" },
    { label: "Data Performance", value: "100%", detail: "Results-driven tracking", icon: FileSpreadsheet, color: "from-cyan-500 to-violet-500" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Decorative gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-violet-600/10 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-cyan-600/10 rounded-full filter blur-[120px]" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-mono font-medium tracking-wider uppercase"
          >
            <Compass className="w-3.5 h-3.5 animate-pulse" />
            Discover SIHAM
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">My Mission</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* About Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Professional statement Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-slate-900/40 border border-white/10 p-8 sm:p-10 backdrop-blur-md flex flex-col justify-between relative overflow-hidden group hover:border-violet-500/30 transition-all duration-300 shadow-xl shadow-slate-950/55"
          >
            {/* Ambient Background Grid lines */}
            <div className="absolute inset-0 bg-radial-gradient-glass pointer-events-none opacity-40" />

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/20">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans">
                  Siham Abouinan
                </h3>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
                &ldquo;Digital Marketing & Community Manager specialized in content strategy, social media management and digital communication. Creative, detail-oriented and results-driven, helping brands strengthen their online presence and achieve growth.&rdquo;
              </p>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                By bridging the gap between brand identity and consumer sociology, I construct conversion-focused campaigns that feel natural and authentic to the online audience. I specialize in developing tailored multi-platform initiatives that boost engagement rates and secure brand trust.
              </p>
            </div>

            {/* Micro badges outlining qualities */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-8 relative z-10 border-t border-white/5 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                <span className="text-xs text-slate-300 font-mono">Creative Mindset</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                <span className="text-xs text-slate-300 font-mono">Detail-Oriented</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span className="text-xs text-slate-300 font-mono">Results-Driven</span>
              </div>
            </div>
          </motion.div>

          {/* Core Values Right Bento Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="rounded-2xl bg-slate-900/40 border border-white/5 p-6 backdrop-blur-md flex items-center justify-between hover:border-pink-500/20 hover:bg-slate-900/50 transition-all duration-300 group"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-slate-400 block tracking-wider uppercase">
                      {stat.label}
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                      {stat.value}
                    </span>
                    <p className="text-xs text-slate-400">
                      {stat.detail}
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-xl bg-gradient-to-r ${stat.color} text-white shadow-lg shadow-violet-500/10`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
