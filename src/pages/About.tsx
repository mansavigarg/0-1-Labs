import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 120, damping: 18 } as const,
    },
  };


  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto px-6 pt-32 pb-16 text-left"
    >
      {/* Title */}
      <motion.div variants={itemVariants} className="mb-12">
        <h1 className="text-[42px] md:text-[64px] font-extrabold text-title tracking-tight mb-4 leading-tight">
          A little about me.
        </h1>
        <p className="text-secondary text-[18px] md:text-[20px] font-medium leading-relaxed max-w-2xl">
          I'm a designer and developer who bridges the gap between clean interfaces and solid software engineering.
        </p>
      </motion.div>

      {/* Desk Illustration Row */}
      <motion.div
        variants={itemVariants}
        className="w-full h-48 rounded-[36px] bg-[var(--bg-secondary)] border border-[var(--border-primary)] flex items-end justify-center px-8 mb-16 overflow-hidden relative"
      >
        {/* Steam Animation */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes steam {
            0% { transform: translateY(0) scaleX(1); opacity: 0; }
            50% { opacity: 0.5; }
            100% { transform: translateY(-16px) scaleX(1.4); opacity: 0; }
          }
          .steam-line {
            animation: steam 2.5s infinite linear;
          }
        `}} />

        {/* Desk items container */}
        <div className="relative w-full max-w-md h-full flex items-end justify-between px-6">
          {/* Plant */}
          <div className="flex flex-col items-center select-none pb-0">
            {/* Plant leaves */}
            <div className="flex gap-1 -mb-1 relative z-10">
              <motion.div 
                className="w-4 h-10 bg-emerald-500 rounded-full origin-bottom" 
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
              <motion.div 
                className="w-5 h-12 bg-emerald-600 rounded-full origin-bottom" 
                animate={{ rotate: [5, -5, 5] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              />
              <motion.div 
                className="w-4 h-8 bg-emerald-400 rounded-full origin-bottom" 
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              />
            </div>
            {/* Pot */}
            <div className="w-12 h-10 bg-stone-300 dark:bg-stone-750 border-t-2 border-stone-400/50 rounded-b-lg" />
          </div>

          {/* Laptop */}
          <div className="flex flex-col items-center flex-1 justify-end h-full pb-0">
            <motion.div 
              className="relative w-40 h-24 bg-stone-850 dark:bg-stone-900 border-2 border-stone-750 rounded-t-xl flex items-center justify-center p-2 shadow-inner"
              whileHover={{ scale: 1.02 }}
            >
              {/* Inside screen coding lines */}
              <div className="w-full h-full flex flex-col gap-1.5 opacity-65">
                <div className="w-1/3 h-1.5 rounded bg-emerald-400/80" />
                <div className="w-2/3 h-1.5 rounded bg-violet-400/85" />
                <div className="w-1/2 h-1.5 rounded bg-amber-400/80" />
                <div className="w-3/4 h-1.5 rounded bg-sky-400/80" />
              </div>
              {/* Apple logo-ish dot */}
              <div className="absolute w-2 h-2 rounded-full bg-white/20 -bottom-1" />
            </motion.div>
            {/* Laptop base */}
            <div className="w-48 h-2.5 bg-stone-300 dark:bg-stone-800 rounded-b-md border-t border-white/10" />
          </div>

          {/* Steaming Coffee Mug */}
          <div className="flex flex-col items-center justify-end h-16 relative">
            {/* Steams */}
            <div className="flex gap-1.5 absolute -top-4">
              <div className="steam-line w-0.5 h-4 bg-stone-400/40 rounded-full" style={{ animationDelay: '0s' }} />
              <div className="steam-line w-0.5 h-4 bg-stone-400/40 rounded-full" style={{ animationDelay: '0.8s' }} />
              <div className="steam-line w-0.5 h-4 bg-stone-400/40 rounded-full" style={{ animationDelay: '1.6s' }} />
            </div>
            {/* Mug body */}
            <div className="relative w-8 h-9 bg-rose-400 dark:bg-rose-500 rounded-b-md flex items-center justify-center">
              {/* Handle */}
              <div className="absolute -right-2 top-2 w-3.5 h-5 border-2 border-rose-400 dark:border-rose-500 rounded-r-md border-l-0" />
              {/* Coffee tag face */}
              <span className="text-[10px] opacity-70">☕</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Narrative Section */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[16px] md:text-[18px] leading-relaxed text-secondary font-medium"
      >
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-title">My Background</h3>
          <p>
            I've spent years developing web applications with a heavy focus on user interaction. I believe that websites shouldn't just be layouts—they should feel alive, responding intuitively to actions.
          </p>
          <p>
            By combining pixel-perfect design standards with solid software architecture, I write production code that works smoothly under load and remains maintainable.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-title">My Philosophy</h3>
          <p>
            Good code is invisible: it manifests as zero lag, fast page load speeds, and intuitive micro-animations. I work closely with design specifications to construct high-fidelity web experiences.
          </p>
          <p>
            Whether implementing complex animations with Framer Motion, designing responsive systems with Tailwind, or ensuring strict type-safety with TypeScript, my goal is to craft tools that help businesses build trust.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default About;
