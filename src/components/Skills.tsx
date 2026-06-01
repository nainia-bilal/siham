import { motion } from "motion/react";
import {
  Megaphone,
  Users,
  Sparkles,
  Compass,
  TrendingUp,
  Edit2,
  BarChart2,
  Database,
  Cpu,
} from "lucide-react";
import { Skill } from "../types";

const SKILLS_DATA: Skill[] = [
  { name: "Digital Marketing", category: "Strategy", level: 95, color: "from-violet-500 via-purple-500 to-indigo-500" },
  { name: "Community Management", category: "Engagement", level: 98, color: "from-pink-500 via-purple-500 to-violet-500" },
  { name: "Content Creation", category: "Creative", level: 92, color: "from-cyan-500 via-blue-500 to-violet-500" },
  { name: "Communication Strategy", category: "Strategy", level: 90, color: "from-violet-500 via-fuchsia-500 to-pink-500" },
  { name: "Social Media Management", category: "Engagement", level: 96, color: "from-pink-500 via-rose-500 to-rose-400" },
  { name: "Content Writing", category: "Creative", level: 88, color: "from-emerald-400 via-teal-500 to-cyan-500" },
  { name: "Performance Analysis", category: "Analytics", level: 85, color: "from-indigo-500 via-purple-500 to-pink-400" },
  { name: "Data Analysis", category: "Analytics", level: 87, color: "from-cyan-400 via-teal-400 to-emerald-500" },
];

const getIcon = (name: string) => {
  switch (name) {
    case "Digital Marketing":
      return <Megaphone className="w-5 h-5 text-violet-400" />;
    case "Community Management":
      return <Users className="w-5 h-5 text-pink-400" />;
    case "Content Creation":
      return <Sparkles className="w-5 h-5 text-cyan-400" />;
    case "Communication Strategy":
      return <Compass className="w-5 h-5 text-violet-300" />;
    case "Social Media Management":
      return <TrendingUp className="w-5 h-5 text-pink-300" />;
    case "Content Writing":
      return <Edit2 className="w-5 h-5 text-emerald-400" />;
    case "Performance Analysis":
      return <BarChart2 className="w-5 h-5 text-purple-400" />;
    case "Data Analysis":
      return <Database className="w-5 h-5 text-cyan-300" />;
    default:
      return <Cpu className="w-5 h-5 text-slate-400" />;
  }
};

export default function Skills() {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Background neon glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full filter blur-[140px]" />
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-mono font-medium tracking-wider uppercase"
          >
            <Cpu className="w-3.5 h-3.5 animate-spin" />
            Core Stack & Talents
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            My Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Superpowers</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SKILLS_DATA.map((skill) => (
            <motion.div
              key={skill.name}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(139, 92, 246, 0.4)",
                boxShadow: "0 10px 30px -10px rgba(139, 92, 246, 0.25), inset 0 0 15px rgba(255, 255, 255, 0.03)",
              }}
              className="relative p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-md overflow-hidden transition-all duration-300 group cursor-default"
            >
              {/* Subtle glass reflection hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />

              <div className="space-y-4 relative z-10">
                {/* Header: Icon & Category */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 group-hover:border-violet-500/30 transition-colors">
                    {getIcon(skill.name)}
                  </div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                    {skill.category}
                  </span>
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-sm font-bold text-slate-100 font-sans group-hover:text-violet-300 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Interactive Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-400">PROFICIENCY</span>
                    <span className="text-slate-200 font-bold group-hover:text-pink-400 transition-colors">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden p-[1px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
