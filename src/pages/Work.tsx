import React from 'react';
import { motion } from 'framer-motion';

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`w-8 h-8 md:w-12 md:h-12 text-[var(--text-title)] ${className}`}
  >
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
  </svg>
);

const Work: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      } as const,
    },
  };


  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6 pt-32 pb-16 flex flex-col items-center text-center"
    >
      {/* Hero Section */}
      <motion.div variants={itemVariants} className="relative max-w-3xl mb-20">
        {/* Sparkles */}
        <div className="absolute -left-6 md:-left-12 top-16 animate-sparkle-1">
          <SparkleIcon className="text-amber-300 dark:text-emerald-300" />
        </div>
        <div className="absolute -right-6 md:-right-12 -top-6 animate-sparkle-2">
          <SparkleIcon className="text-amber-200 dark:text-teal-400" />
        </div>

        <h1 className="text-[52px] md:text-[80px] font-extrabold leading-[1.08] tracking-tight text-title select-none">
          Hi. I'm Cryp7ic.
          <br />
          A Developer.
        </h1>
        <p className="mt-8 text-[18px] md:text-[22px] font-medium text-secondary max-w-xl mx-auto leading-relaxed">
          I'm passionate about crafting experiences that are engaging, interactive, and visually stunning.
        </p>
      </motion.div>

      {/* Featured Works Grid */}
      <motion.div
        variants={itemVariants}
        className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-24"
      >
        {/* Card 1: Help Scout AI */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative h-[380px] md:h-[420px] rounded-[36px] bg-[#d3b6f6] dark:bg-[#7e57c2]/80 border border-black/5 dark:border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-lg cursor-pointer"
        >
          <div className="mb-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-violet-950/60 dark:text-violet-200/60 uppercase">
              Help Scout
            </span>
            <h3 className="text-2xl font-bold text-violet-950 dark:text-white mt-1">AI</h3>
          </div>
          {/* Custom vector mockup */}
          <div className="relative flex-1 mt-4 rounded-t-2xl bg-white dark:bg-[#1a1724] border border-black/5 dark:border-white/10 shadow-sm p-4 overflow-hidden transition-all duration-300 group-hover:translate-y-2">
            {/* Header controls */}
            <div className="flex gap-1.5 mb-4 border-b border-stone-100 dark:border-stone-800/80 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              <div className="ml-4 w-32 h-2.5 rounded bg-stone-100 dark:bg-stone-800" />
            </div>
            {/* Page mockup fields */}
            <div className="space-y-2.5 opacity-80">
              <div className="w-full h-3 rounded bg-stone-100 dark:bg-stone-800" />
              <div className="w-3/4 h-3 rounded bg-stone-100 dark:bg-stone-800" />
              
              {/* Highlighted AI box */}
              <motion.div 
                className="mt-6 p-3 rounded-xl border border-violet-100 dark:border-violet-900/50 bg-violet-50/50 dark:bg-violet-950/30 flex flex-col gap-1.5"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-300">
                  <span className="text-[10px]">✨</span> AI Assist <span className="opacity-50">make longer</span>
                </div>
                <div className="w-full h-2 rounded bg-violet-200/50 dark:bg-violet-800/40" />
                <div className="w-5/6 h-2 rounded bg-violet-200/50 dark:bg-violet-800/40" />
                <div className="flex justify-end gap-1.5 mt-2">
                  <div className="w-10 h-4 rounded bg-stone-100 dark:bg-stone-800" />
                  <div className="w-14 h-4 rounded bg-violet-500 dark:bg-violet-600" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Help Scout Articles */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative h-[380px] md:h-[420px] rounded-[36px] bg-[#9ee8c4] dark:bg-[#1e5c3f]/80 border border-black/5 dark:border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-lg cursor-pointer"
        >
          <div className="mb-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-emerald-950/60 dark:text-emerald-200/60 uppercase">
              Help Scout
            </span>
            <h3 className="text-2xl font-bold text-emerald-950 dark:text-white mt-1">Articles</h3>
          </div>
          {/* Custom vector mockup */}
          <div className="relative flex-1 mt-4 rounded-t-2xl bg-white dark:bg-[#131d17] border border-black/5 dark:border-white/10 shadow-sm p-4 overflow-hidden transition-all duration-300 group-hover:translate-y-2">
            {/* Header controls */}
            <div className="flex items-center gap-1.5 mb-4 border-b border-stone-100 dark:border-stone-800/80 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              <div className="ml-4 w-4 h-4 rounded-full border border-stone-200 dark:border-stone-800 flex items-center justify-center text-[9px] text-stone-400">←</div>
              <div className="ml-auto flex gap-1">
                <div className="w-12 h-4 rounded border border-stone-200 dark:border-stone-800 text-[8px] flex items-center justify-center text-stone-500 font-semibold">Preview</div>
                <div className="w-10 h-4 rounded bg-blue-500 text-[8px] flex items-center justify-center text-white font-semibold">Update</div>
              </div>
            </div>
            
            {/* Article page content */}
            <div className="space-y-4">
              <div className="inline-flex px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/40 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                Published
              </div>
              <h4 className="text-sm md:text-base font-extrabold text-stone-800 dark:text-stone-100 leading-tight">
                Where do you source your materials?
              </h4>
              <div className="space-y-2 opacity-70">
                <div className="w-full h-2 rounded bg-stone-100 dark:bg-stone-800" />
                <div className="w-full h-2 rounded bg-stone-100 dark:bg-stone-800" />
                <div className="w-2/3 h-2 rounded bg-stone-100 dark:bg-stone-800" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Figma Plugins */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative h-[380px] md:h-[420px] rounded-[36px] bg-[#f5cbaf] dark:bg-[#a0522c]/80 border border-black/5 dark:border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-lg cursor-pointer"
        >
          <div className="mb-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-orange-950/60 dark:text-orange-200/60 uppercase">
              Figma
            </span>
            <h3 className="text-2xl font-bold text-orange-950 dark:text-white mt-1">Plugins</h3>
          </div>
          {/* Custom figma vector mockup */}
          <div className="relative flex-1 mt-4 rounded-t-2xl bg-[#1e1e1e] border border-white/10 shadow-sm p-4 overflow-hidden transition-all duration-300 group-hover:translate-y-2">
            {/* Header controls */}
            <div className="flex gap-1.5 mb-4 border-b border-white/5 pb-3 items-center">
              <div className="w-2 h-2 rounded-full bg-red-400/80" />
              <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
              <div className="w-2 h-2 rounded-full bg-green-400/80" />
              <div className="ml-4 text-[9px] text-white/40 font-mono">Figma Plugin Manager</div>
            </div>
            
            {/* Interactive Canvas preview inside mockup */}
            <div className="relative h-full border border-dashed border-white/5 rounded-xl flex items-center justify-center p-4">
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 opacity-5">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div key={idx} className="border border-white" />
                ))}
              </div>
              <div className="relative w-full flex justify-around items-center h-28">
                {/* Circle */}
                <motion.div
                  className="w-16 h-16 rounded-full border-2 border-pink-500 bg-pink-500/10 flex items-center justify-center"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                </motion.div>
                {/* Connecting Line */}
                <div className="flex-1 h-0.5 border-t border-dashed border-white/20 mx-2" />
                {/* Square */}
                <motion.div
                  className="w-16 h-16 rounded-lg border-2 border-blue-500 bg-blue-500/10 flex items-center justify-center"
                  animate={{ rotate: [0, 90, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                >
                  <div className="w-3.5 h-3.5 rounded bg-blue-500" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Help Scout Mobile */}
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="group relative h-[380px] md:h-[420px] rounded-[36px] bg-[#addbf2] dark:bg-[#204a62]/80 border border-black/5 dark:border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-lg cursor-pointer"
        >
          <div className="mb-4">
            <span className="text-[11px] font-bold tracking-[0.2em] text-sky-950/60 dark:text-sky-200/60 uppercase">
              Help Scout
            </span>
            <h3 className="text-2xl font-bold text-sky-950 dark:text-white mt-1">Mobile</h3>
          </div>
          {/* Custom mobile phone vector mockup */}
          <div className="relative flex-1 mt-4 flex justify-center overflow-hidden transition-all duration-300 group-hover:translate-y-2">
            <div className="w-[180px] md:w-[220px] h-full rounded-t-[32px] border-[6px] border-stone-800 dark:border-stone-900 bg-white dark:bg-[#0f172a] shadow-inner overflow-hidden p-3 flex flex-col">
              {/* Phone Speaker & Camera notch */}
              <div className="w-20 h-4 bg-stone-800 dark:bg-stone-900 rounded-full mx-auto -mt-5 mb-2 flex items-center justify-center">
                <div className="w-8 h-1 bg-stone-600 rounded-full" />
              </div>
              
              {/* Phone Status Bar */}
              <div className="flex justify-between items-center text-[8px] font-bold text-stone-400 px-1 mb-3">
                <span>9:41</span>
                <div className="flex gap-1">
                  <span>📶</span>
                  <span>🔋</span>
                </div>
              </div>
              
              {/* Chat interface */}
              <div className="flex-1 flex flex-col gap-2.5">
                {/* Header */}
                <div className="h-6 rounded bg-stone-100 dark:bg-stone-800 flex items-center justify-between px-2">
                  <div className="w-12 h-1.5 rounded bg-stone-300 dark:bg-stone-700" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                {/* Users circle */}
                <div className="flex justify-center gap-1.5 py-1">
                  <div className="w-6 h-6 rounded-full bg-purple-200 border border-white dark:border-stone-800" />
                  <div className="w-6 h-6 rounded-full bg-rose-200 border border-white dark:border-stone-800" />
                  <div className="w-6 h-6 rounded-full bg-blue-200 border border-white dark:border-stone-800" />
                  <div className="w-6 h-6 rounded-full bg-amber-200 border border-white dark:border-stone-800" />
                </div>
                {/* Chat items */}
                <div className="space-y-1.5 flex-1 overflow-hidden">
                  <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-[7px] text-blue-600 dark:text-blue-400 font-semibold self-end">
                    Hi! How can I help you today?
                  </div>
                  <div className="p-1.5 rounded-lg bg-stone-100 dark:bg-stone-850/60 text-[7px] text-stone-600 dark:text-stone-400 self-start w-5/6">
                    I'm looking for material specifications.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* In Progress Section */}
      <motion.div
        variants={itemVariants}
        className="w-full flex flex-col items-center mt-8 text-center"
      >
        <h2 className="text-[36px] md:text-[56px] font-extrabold text-title tracking-tight mb-2">
          In Progress.
        </h2>
        <p className="text-secondary max-w-xl text-[16px] md:text-[18px] mb-12 leading-relaxed font-medium">
          Work in various states of design and development, from side projects, to in-flight product design and development.
        </p>

        {/* In Progress Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 5: Multiplayer Doodler */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative h-[300px] rounded-[36px] bg-white dark:bg-[#1a231f]/80 border border-black/5 dark:border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-md cursor-pointer"
          >
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">
                Multiplayer
              </span>
              <h3 className="text-xl font-bold text-stone-800 dark:text-stone-200 mt-0.5">Doodler</h3>
            </div>
            {/* Custom palette vector mock */}
            <div className="flex-1 flex items-center justify-center">
              <motion.div
                className="w-64 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 p-3 shadow-sm flex items-center justify-between"
                whileHover={{ scale: 1.05 }}
              >
                {/* Paintbrush selector points */}
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-400 dark:bg-stone-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-500 dark:bg-stone-400" />
                  <div className="w-4 h-4 rounded-full bg-stone-700 dark:bg-stone-300 ring-2 ring-violet-500/50" />
                  <div className="w-5 h-5 rounded-full bg-stone-800 dark:bg-stone-200" />
                </div>
                {/* Color slider */}
                <div className="w-24 h-6 rounded-full bg-gradient-to-r from-red-400 via-green-400 via-blue-400 to-purple-400 flex items-center px-1">
                  <motion.div 
                    className="w-4 h-4 rounded-full bg-white shadow-md cursor-pointer"
                    animate={{ x: [0, 50, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Card 6: Figma Droplette */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative h-[300px] rounded-[36px] bg-[#1e1e1e] border border-white/5 p-8 flex flex-col overflow-hidden text-left shadow-md cursor-pointer"
          >
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
                Figma
              </span>
              <h3 className="text-xl font-bold text-white mt-0.5">Droplette</h3>
            </div>
            {/* Custom vector toggle box */}
            <div className="flex-1 flex items-center justify-center">
              <motion.div
                className="w-56 rounded-2xl bg-[#2c2c2c] border border-white/5 p-4 shadow-xl flex flex-col gap-3 text-white"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex justify-between items-center text-[10px] text-white/50 border-b border-white/5 pb-2">
                  <span>Droplette Options</span>
                  <span>✕</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {/* Water drop graphic */}
                    <div className="w-8 h-8 rounded-xl bg-violet-600 flex items-center justify-center text-sm">
                      💧
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Auto-Drop</span>
                      <span className="text-[9px] text-white/40">Inject assets automatically</span>
                    </div>
                  </div>
                  {/* Slider Toggle */}
                  <motion.div 
                    className="w-9 h-5 rounded-full bg-violet-600 p-0.5 cursor-pointer flex items-center justify-end"
                    animate={{ backgroundColor: ["#5b21b6", "#8b5cf6", "#5b21b6"] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Work;
