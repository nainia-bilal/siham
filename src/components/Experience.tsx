import { motion } from "motion/react";
import { Briefcase, Calendar, ChevronRight, CheckCircle2 } from "lucide-react";
import { Experience } from "../types";

const EXPERIENCE_DATA: Experience[] = [
  {
    company: "Servier Maroc",
    role: "Production Operator",
    period: "2022 – 2025",
    description: [
      "Secured strict quality control compliance and process documentation in a high-density pharmaceutical production facility.",
      "Spearheaded collaborative shift handovers and detailed operational reporting to optimize throughput.",
      "Proven consistency, adherence to strict guidelines, and continuous optimization of team communications.",
    ],
  },
  {
    company: "Atlas Pharm",
    role: "Production Operator",
    period: "2021 – 2022",
    description: [
      "Operated professional automated packaging mechanics under rigorous sanitation and efficiency guidelines.",
      "Monitored precise tracking sheets and conducted initial quality assurance testing on output batches.",
      "Cultivated disciplined attention to detail and rigorous execution standards across complex production systems.",
    ],
  },
  {
    company: "Bassatine Bouskoura",
    role: "Commercial Assistant",
    period: "2018 – 2020",
    description: [
      "Supported client relationship management, coordinated dynamic database records, and prepared digital communications.",
      "Drafted high-impact commercial correspondence and curated initial social media community updates.",
      "Assisted with commercial promotion projects and local advertising campaign setups.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Dynamic Background Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-pink-500/5 rounded-full filter blur-[100px]" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-violet-600/5 rounded-full filter blur-[100px]" />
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
            <Briefcase className="w-3.5 h-3.5" />
            My Career Timeline
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* Timeline Path Structure */}
        <div className="relative">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-violet-500/30 via-pink-500/40 to-cyan-500/20" />

          <div className="space-y-12">
            {EXPERIENCE_DATA.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.period + exp.company}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex flex-col sm:flex-row items-stretch"
                >
                  {/* Timeline node/dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-violet-500/55 bg-slate-950 flex items-center justify-center z-10 shadow-lg shadow-violet-500/20 top-0">
                    <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 animate-pulse" />
                  </div>

                  {/* Left Side (Spacing placeholder for Desktop) */}
                  <div className={`hidden sm:flex w-1/2 ${isEven ? "justify-end pr-10 text-right" : "order-last pl-10"}`}>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-pink-500" />
                        {exp.period}
                      </span>
                      <h4 className="text-xl font-bold text-slate-200 mt-2 font-sans">
                        {exp.company}
                      </h4>
                    </div>
                  </div>

                  {/* Right Side / Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? "sm:pl-10" : "sm:pr-10"}`}>
                    <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-violet-500/25 transition-all duration-300 backdrop-blur-md relative overflow-hidden group shadow-xl">
                      {/* Interactive glowing background sphere */}
                      <div className="absolute -right-4 -top-4 w-24 h-24 bg-violet-600/5 rounded-full filter blur-xl group-hover:bg-violet-600/10 transition-colors" />

                      {/* Header for Mobile only */}
                      <div className="sm:hidden mb-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-medium text-slate-300">
                          <Calendar className="w-3 h-3 text-pink-500" />
                          {exp.period}
                        </span>
                        <h4 className="text-lg font-bold text-slate-200 mt-1">
                          {exp.company}
                        </h4>
                      </div>

                      {/* Main Role Label */}
                      <div className="flex items-center gap-2 mb-3">
                        <ChevronRight className="w-4 h-4 text-violet-400" />
                        <span className="text-md font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
                          {exp.role}
                        </span>
                      </div>

                      {/* Details */}
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                        {exp.description.map((detail, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
