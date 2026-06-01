import { motion } from "motion/react";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { Project } from "../types";

const PROJECTS_DATA: Project[] = [
  {
    title: "Viral TikTok campaigns",
    description: "Designed multi-platform video programs resulting in over 1.2M organic video views, 15% CTR hike, and massive Gen-Z audience retention.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600&h=450",
    link: "https://tiktok.com",
    tags: ["Video Marketing", "TikTok Growth", "Gen-Z Strategy"],
    results: ["1.2M+ Views", "+15% CTR", "30k+ New Followers"],
  },
  {
    title: "Meta Brand Activation",
    description: "Coordinated sophisticated Instagram and Facebook content pipelines that doubled organic audience reach and built scalable brand communities.",
    image: "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&q=80&w=600&h=450",
    link: "https://instagram.com",
    tags: ["Meta Ads", "Community Care", "Lead Nurturing"],
    results: ["2x Reach Boost", "22% Engagement", "99% Sentiment"],
  },
  {
    title: "Data-Driven Content Systems",
    description: "Developed cloud content calendars, key metric trackers, and automated workflows reducing approval delays by 40% and securing daily postings.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=450",
    link: "https://linkedin.com",
    tags: ["ROI Analytics", "Automation", "SOP Development"],
    results: ["-40% Delay", "100% Calendar Adherence", "3.2x ROI Lift"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      {/* Radial Glow lines in Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-600/5 rounded-full filter blur-[100px]" />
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
            <Layers className="w-3.5 h-3.5" />
            My Featured Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            Aesthetic <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Marketing Projects</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full"
          />
        </div>

        {/* 3 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-3xl bg-slate-900/40 border border-white/5 hover:border-violet-500/30 overflow-hidden transition-all duration-300 backdrop-blur-md group hover:shadow-2xl hover:shadow-violet-600/10 cursor-pointer"
            >
              {/* IMAGE FRAME */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient image backdrop blur overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

                {/* Absolute Tags Overlay */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5 z-10">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-semibold font-mono uppercase px-2 py-0.5 roundedbg rounded-full bg-slate-950/80 border border-white/15 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tiny target indicator */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 border border-white/15 hover:border-violet-400 text-white transition-all transform scale-90 group-hover:scale-100 opacity-60 group-hover:opacity-100">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* CARD DETAILS */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-violet-400 transition-colors duration-200 line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Pro Stats Indicators inside card */}
                {project.results && (
                  <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-white/5 my-2">
                    {project.results.map((res, rIdx) => {
                      const value = res.split(" ")[0];
                      const label = res.replace(value, "").trim();
                      return (
                        <div key={rIdx} className="text-center">
                          <p className="text-xs font-bold text-violet-400 font-sans">{value}</p>
                          <p className="text-[10px] font-mono text-slate-400 uppercase">{label}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* View Project Button */}
                <span className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-white/5 group-hover:border-violet-500/30 bg-white/5 hover:bg-violet-600 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-pink-600 text-xs font-semibold text-slate-200 group-hover:text-white transition-all cursor-pointer">
                  View Project
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
