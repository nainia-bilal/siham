import { motion } from "motion/react";
import { GraduationCap, BookOpen, Star, Sparkles } from "lucide-react";
import { Education } from "../types";

const EDUCATION_DATA: Education[] = [
  {
    degree: "Digital Marketing Training",
    field: "Strategy, Analytics & Branding",
    institution: "Wingstech / Jadara Nouaceur",
    period: "2025 – Present",
  },
  {
    degree: "Baccalauréat",
    field: "Sciences Humaines",
    institution: "High School Certification",
    period: "2016/2017",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Background radial accent flare */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-pink-500/5 rounded-full filter blur-[120px]" />
      </div>

      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-mono font-medium tracking-wider uppercase"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Foundations
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* Education grid - displays exact 2 pieces */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.degree + idx}
              initial={{ opacity: 0, x: idx === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{
                scale: 1.02,
                borderColor: "rgba(236, 72, 153, 0.3)",
                boxShadow: "0 15px 35px -10px rgba(236, 72, 153, 0.15)",
              }}
              className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 backdrop-blur-md relative overflow-hidden group transition-all duration-350 flex flex-col justify-between"
            >
              {/* Backglow decor */}
              <div className="absolute -left-12 -top-12 w-32 h-32 bg-pink-500/5 rounded-full filter blur-2xl group-hover:bg-pink-500/10 transition-colors" />

              <div className="space-y-6 relative z-10">
                {/* Visual marker: icon + timeline tag */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-slate-950/60 rounded-2xl border border-white/5 group-hover:border-pink-500/30 transition-colors">
                    {idx === 0 ? (
                      <Sparkles className="w-6 h-6 text-pink-400" />
                    ) : (
                      <BookOpen className="w-6 h-6 text-violet-400" />
                    )}
                  </div>

                  <span className="text-xs font-bold font-mono px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/25 text-pink-400">
                    {edu.period}
                  </span>
                </div>

                {/* Main body */}
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-100 group-hover:text-pink-300 transition-colors duration-200">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium font-mono text-cyan-400">
                    {edu.field}
                  </p>
                  <p className="text-sm text-slate-400 font-light mt-1">
                    {edu.institution}
                  </p>
                </div>
              </div>

              {/* Card Footer detail */}
              <div className="flex items-center gap-1.5 pt-6 mt-6 border-t border-white/5 text-xs text-slate-400 font-mono relative z-10">
                <Star className="w-3.5 h-3.5 text-pink-500" />
                <span>
                  {idx === 0 ? "In-Progress Mastery" : "Official Moroccan Certification"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
