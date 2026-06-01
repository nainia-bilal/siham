import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Mail, Download, Sparkles, MessageSquare, Megaphone, Target, Users } from "lucide-react";

export default function Hero() {
  const roles = [
    { prefix: "Digital Marketing &", highlight: "Community Manager" },
    { prefix: "TikTok, Meta &", highlight: "IG Growth Expert" },
    { prefix: "Organic Content", highlight: "Traffic Strategist" },
    { prefix: "Creative Social", highlight: "Media Director" },
  ];

  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Generates and triggers download/print of Siham's actual detailed French CV
  const handleDownloadCV = () => {
    const win = window.open("", "_blank");
    if (!win) {
      alert("Veuillez autoriser les fenêtres pop-up pour visualiser et télécharger le CV sous format PDF.");
      return;
    }

    win.document.write(`
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV Siham Abouinan - Chargée de Marketing Digital Junior</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', sans-serif;
    }
    @media print {
      .no-print {
        display: none !important;
      }
      body {
        background-color: white !important;
        color: black !important;
      }
      .print-shadow-none {
        box-shadow: none !important;
      }
      .print-border {
        border: 1px solid #e2e8f0 !important;
      }
    }
  </style>
</head>
<body class="bg-slate-100 text-slate-800 antialiased min-h-screen">
  <!-- Print controls panel -->
  <div class="no-print bg-slate-950 text-white px-6 py-4 flex items-center justify-between shadow-lg sticky top-0 z-50 border-b border-white/10 font-sans">
    <div class="flex items-center gap-3">
      <span class="relative flex h-3 w-3">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
      </span>
      <div>
        <h4 class="text-sm font-bold tracking-wide">CV de Siham Abouinan</h4>
        <p class="text-[10px] text-slate-400">Prêt pour impression et sauvegarde en format PDF</p>
      </div>
    </div>
    <div class="flex items-center gap-2.5">
      <button onclick="window.print()" class="px-5 py-2 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-95 text-white text-xs font-bold rounded-full shadow transition-all duration-200 cursor-pointer flex items-center gap-1.5">
        <span>Sauvegarder en PDF</span>
      </button>
      <button onclick="window.close()" class="px-4 py-2 bg-slate-900 border border-white/10 hover:bg-slate-800 text-slate-300 text-xs font-medium rounded-full transition-colors cursor-pointer">
        Fermer
      </button>
    </div>
  </div>

  <!-- A4 Page Container -->
  <div class="max-w-4xl mx-auto my-0 sm:my-8 bg-white shadow-2xl rounded-none sm:rounded-2xl overflow-hidden print-shadow-none print-border">
    <div class="grid grid-cols-1 md:grid-cols-12 min-h-[1100px]">
      
      <!-- Left Column (Sidebar) -->
      <div class="bg-slate-950 text-slate-100 p-8 md:col-span-4 flex flex-col justify-between">
        <div>
          <!-- Avatar Icon -->
          <div class="w-24 h-24 bg-gradient-to-tr from-violet-500 to-pink-500 rounded-full mx-auto md:mx-0 mb-6 flex items-center justify-center p-1 shadow-xl">
            <div class="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <span class="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 font-sans">SA</span>
            </div>
          </div>

          <h1 class="text-xl font-extrabold font-sans tracking-tight text-white mb-1.5 text-center md:text-left">Siham Abouinan</h1>
          <p class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400 text-[10px] font-mono uppercase tracking-widest mb-8 text-center md:text-left font-bold">Chargée de Marketing Digital</p>

          <!-- Contact section -->
          <div class="space-y-4 mb-8">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-800/80 pb-2 font-sans">Contact</h4>
            <div class="space-y-3.5 text-xs text-slate-300 font-light">
              <div class="flex items-center gap-3">
                <span class="text-xs">📱</span>
                <span class="font-medium font-sans">+212669205610</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs">✉️</span>
                <span class="break-all font-sans">sihamabouinanrhm@gmail.com</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-xs">📍</span>
                <span class="font-sans">Bouskoura, Casablanca, Morocco</span>
              </div>
            </div>
          </div>

          <!-- Compétences Section -->
          <div class="space-y-4">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-800/80 pb-2 font-sans">Compétences</h4>
            <ul class="space-y-3 text-xs text-slate-300 font-light">
              <li class="flex items-center gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                <span class="font-sans">Création de stratégies de communication</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                <span class="font-sans">Community management</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                <span class="font-sans">Marketing digital</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                <span class="font-sans">Rédaction & production de contenu</span>
              </li>
              <li class="flex items-center gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
                <span class="font-sans">Analyse de données & performance</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-slate-900 text-center md:text-left">
          <p class="text-[9px] font-mono text-slate-600 uppercase tracking-widest">Siham Abouinan &copy; Résumé</p>
        </div>
      </div>

      <!-- Right Column (Resume Body) -->
      <div class="p-8 md:p-10 md:col-span-8 bg-white flex flex-col justify-between">
        <div class="space-y-8">
          
          <!-- Career Objective -->
          <div class="border-b border-slate-100 pb-6">
            <h2 class="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 font-sans text-violet-600">Profil Professionnel</h2>
            <p class="text-slate-600 text-xs leading-relaxed font-light">
              Chargée de marketing digital et Community Manager, spécialisée en stratégie de contenu et gestion des réseaux sociaux. Créative et orientée résultats, j'accompagne les marques dans leur croissance digitale.
            </p>
          </div>

          <!-- Professional Experience Section -->
          <div class="space-y-4">
            <h3 class="text-xs font-bold uppercase tracking-wider text-pink-500 border-b border-slate-100 pb-2 font-sans">Expérience Professionnelle</h3>
            
            <div class="space-y-6">
              <!-- Item 1 -->
              <div class="relative pl-5 before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-violet-600">
                <div class="flex justify-between items-start flex-wrap gap-1">
                  <h4 class="text-xs font-bold text-slate-950 font-sans">Assistante Commerciale</h4>
                  <span class="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">2018 - 2020</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 mb-1.5 font-sans">Bassatine bouskoura</p>
                <p class="text-xs text-slate-500 font-light leading-relaxed">
                  Assistance à la gestion commerciale, suivi des clients et coordination des ventes. Contribution à l'organisation des activités commerciales et au développement des relations clients.
                </p>
              </div>

              <!-- Item 2 -->
              <div class="relative pl-5 before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-violet-600">
                <div class="flex justify-between items-start flex-wrap gap-1">
                  <h4 class="text-xs font-bold text-slate-950 font-sans">Opératrice de Fabrication</h4>
                  <span class="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">2021 - 2022</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 mb-1.5 font-sans">Atlas pharm</p>
                <p class="text-xs text-slate-500 font-light leading-relaxed">
                  Participation au processus de fabrication et contrôle qualité des produits pharmaceutiques.
                </p>
              </div>

              <!-- Item 3 -->
              <div class="relative pl-5 before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-violet-600">
                <div class="flex justify-between items-start flex-wrap gap-1">
                  <h4 class="text-xs font-bold text-slate-950 font-sans">Opératrice de Fabrication</h4>
                  <span class="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">2022 - 2025</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 mb-1.5 font-sans">Servier maroc</p>
                <p class="text-xs text-slate-500 font-light leading-relaxed">
                  Participation active au processus de fabrication des médicaments, respect de normes de qualité/sécurité strictes et dynamisation du rendement des lignes de production pharmaceutique.
                </p>
              </div>
            </div>
          </div>

          <!-- Formations Section -->
          <div class="space-y-4">
            <h3 class="text-xs font-bold uppercase tracking-wider text-violet-600 border-b border-slate-100 pb-2 font-sans">Formations</h3>
            
            <div class="space-y-6">
              <!-- Item 1 -->
              <div class="relative pl-5 before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-pink-500">
                <div class="flex justify-between items-start flex-wrap gap-1">
                  <h4 class="text-xs font-bold text-slate-950 font-sans">Formation en Marketing Digital</h4>
                  <span class="text-[9px] font-mono font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded">2025 - Présent</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 mb-1.5 font-sans">Center : jadara / Nouceur Wingstech</p>
                <p class="text-xs text-slate-500 font-light leading-relaxed">
                  Acquisition de compétences approfondies en stratégie digitale, référencement SEO, stratégies de contenu, optimisation des réseaux sociaux et conversion digitale.
                </p>
              </div>

              <!-- Item 2 -->
              <div class="relative pl-5 before:absolute before:left-0 before:top-1.5 before:w-2 before:h-2 before:rounded-full before:bg-pink-500">
                <div class="flex justify-between items-start flex-wrap gap-1">
                  <h4 class="text-xs font-bold text-slate-950 font-sans">Baccalauréat</h4>
                  <span class="text-[9px] font-mono font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded">2016 - 2017</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-500 font-sans">Sciences Humaines</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>

  <script>
    // Automatically trigger system print dialogue on load
    window.addEventListener('load', () => {
      setTimeout(() => {
        window.print();
      }, 350);
    });
  </script>
</body>
</html>
    `);
    win.document.close();
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 font-sans"
    >
      {/* 1. Animated background blobs for cosmic/glowing ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blob 1: Purple Glowing Orbit */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[100px] -left-[100px] w-[400px] h-[400px] bg-violet-600/35 rounded-full filter blur-[80px]"
        />

        {/* Blob 2: Pink Flares */}
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 50, -25, 0],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-[150px] -right-[100px] w-[500px] h-[500px] bg-pink-500/30 rounded-full filter blur-[80px]"
        />

        {/* Blob 3: Accent Cyan */}
        <motion.div
          animate={{
            x: [0, 20, -30, 0],
            y: [0, 30, -40, 0],
            scale: [1, 1.05, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-500/25 rounded-full filter blur-[80px]"
        />

        {/* Grid pattern overlay for professional design structure */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0h2v40H0V0z' fill='%239C92AC' fill-opacity='0.15' fill-rule='evenodd'%3E%3C/path%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Hero content container */}
      <div className="container max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Right Column (now rendered first in DOM, but visually second on desktop): Premium Glassmorphic Portrait Frame Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="order-1 lg:order-2 lg:col-span-5 flex justify-center relative mt-6 lg:mt-0"
        >
          {/* Geometric Accent Circle behind Avatar */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-violet-500 via-pink-500 to-cyan-500 opacity-20 blur-2xl animate-pulse" />

          {/* Premium Glass Outer frame */}
          <div className="relative p-3 rounded-3xl bg-slate-900/40 border border-white/10 shadow-2xl backdrop-blur-sm w-full max-w-[340px] sm:max-w-[400px]">
            {/* The Actual Image Representation [PROFILE IMAGE HERE] */}
            <div className="relative rounded-2xl overflow-hidden aspect-square w-full">
              <img
                src="siham.jpg"
                alt="Siham Abouinan - Portrait"
                referrerPolicy="no-referrer"
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-110"
              />

              {/* [PROFILE IMAGE HERE] Placeholder overlay text (sleek minimalist tags) */}
              <div className="absolute top-3 left-3 px-2 py-1 bg-slate-950/80 rounded-md border border-white/10">
                <p className="text-[10px] font-mono uppercase text-slate-300 tracking-wider">
                  [ Siham Abouinan ]
                </p>
              </div>

              {/* Status pill overlay */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 bg-slate-950/80 rounded-full border border-violet-500/40">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                  Open for Opportunities
                </span>
              </div>
            </div>

            {/* Quick Profile Bio Capsule */}
            <div className="mt-4 p-4 rounded-xl bg-slate-950/40 border border-white/5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">LOCATION</span>
                <span className="text-xs font-semibold text-slate-200">Casablanca, Morocco</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">EXPERTISE</span>
                <span className="text-xs font-semibold text-pink-400">TikTok, Meta & IG Growth</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Left Column (visually first on desktop): Glass Card Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center space-y-6"
        >
          {/* Accent Mini Tag */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-xs font-semibold uppercase tracking-wider font-mono shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
            Social Media Growth expert
          </motion.div>

          {/* Main Hero Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-white leading-tight">
              Siham <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400">Abouinan</span>
            </h1>
            <div className="h-[44px] sm:h-[52px] flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={currentRole}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="text-2xl sm:text-3xl font-sans font-medium text-slate-300 pointer-events-none select-none"
                >
                  {roles[currentRole].prefix}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-violet-400 font-extrabold">
                    {roles[currentRole].highlight}
                  </span>
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>

          {/* Intro Description text */}
          <p className="text-base sm:text-lg text-slate-400 max-w-xl font-normal leading-relaxed">
            Digital Marketing and Community Management specialist focused on content strategy, social media growth, and brand development. Let&apos;s turn your core brand story into a massive organic content system.
          </p>

          {/* Professional Micro stats or traits */}
          <div className="grid grid-cols-3 gap-4 py-2 max-w-md bg-white/5 rounded-2xl p-4 border border-white/5 backdrop-blur-md">
            <div className="flex flex-col items-center text-center p-1">
              <div className="p-1.5 rounded-xl bg-violet-600/30 text-violet-300 mb-1">
                <Users className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold font-sans text-slate-200">Community</span>
              <span className="text-[10px] font-mono text-slate-400">Management</span>
            </div>
            <div className="flex flex-col items-center text-center p-1 border-x border-slate-800">
              <div className="p-1.5 rounded-xl bg-pink-600/30 text-pink-300 mb-1">
                <Megaphone className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold font-sans text-slate-200">Content</span>
              <span className="text-[10px] font-mono text-slate-400">Creation & Writing</span>
            </div>
            <div className="flex flex-col items-center text-center p-1">
              <div className="p-1.5 rounded-xl bg-cyan-600/30 text-cyan-300 mb-1">
                <Target className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold font-sans text-slate-200">Growth</span>
              <span className="text-[10px] font-mono text-slate-400">Performance</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              onClick={() => scrollToSection("contact")}
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full text-white bg-gradient-to-r from-violet-600 to-pink-600 font-semibold text-sm transition-all shadow-lg hover:shadow-violet-500/20 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Contact Me
            </motion.button>

            <motion.button
              onClick={handleDownloadCV}
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255, 255, 255, 0.12)" }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full text-white bg-white/5 border border-white/10 font-semibold text-sm transition-all backdrop-blur-md cursor-pointer"
            >
              <Download className="w-4 h-4 text-violet-400" />
              Download CV
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Floating Scroll Button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <motion.button
          onClick={() => scrollToSection("about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="p-2 rounded-full border border-white/10 hover:border-violet-500/50 bg-slate-950/50 text-slate-400 hover:text-white backdrop-blur-md cursor-pointer shadow-lg"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
}
