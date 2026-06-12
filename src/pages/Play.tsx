import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechItem {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools';
  color: string;
  icon: string;
  desc: string;
}

const techItems: TechItem[] = [
  { id: 'react', name: 'React', category: 'frontend', color: 'rgba(97, 218, 251, 0.2)', icon: '⚛️', desc: 'My primary frontend tool for composing modular, stateful, and highly performant component trees.' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', color: 'rgba(49, 120, 198, 0.2)', icon: '📘', desc: 'Ensures strict type-safety, robust architecture, and self-documenting logic in complex applications.' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', color: 'rgba(56, 189, 248, 0.2)', icon: '🎨', desc: 'Utility-first utility system for rapid, responsive UI designs and standardizing layouts.' },
  { id: 'framer', name: 'Framer Motion', category: 'frontend', color: 'rgba(255, 0, 85, 0.2)', icon: '✨', desc: 'Used to build premium, physics-based, layout-aware animations and interactive transitions.' },
  { id: 'nextjs', name: 'Next.js', category: 'frontend', color: 'rgba(0, 0, 0, 0.15)', icon: '▲', desc: 'React meta-framework supporting server components, static rendering, and clean routing structures.' },
  { id: 'nodejs', name: 'Node.js', category: 'backend', color: 'rgba(51, 153, 51, 0.2)', icon: '🟢', desc: 'For building scalable, event-driven REST APIs, backend jobs, and tool scripts.' },
  { id: 'postgres', name: 'PostgreSQL', category: 'backend', color: 'rgba(51, 103, 145, 0.2)', icon: '🐘', desc: 'My go-to ACID-compliant database for reliable, structured relational data storage.' },
  { id: 'git', name: 'Git & GitHub', category: 'tools', color: 'rgba(240, 80, 50, 0.2)', icon: '🐙', desc: 'Version control workflows, review code pipelines, and solid deployment setups.' },
  { id: 'vite', name: 'Vite', category: 'tools', color: 'rgba(100, 108, 255, 0.2)', icon: '⚡', desc: 'Modern build automation tool for extremely fast server starts and instant hot updates.' }
];

const Play: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'tools'>('all');
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const playgroundRef = useRef<HTMLDivElement>(null);

  const filteredItems = techItems.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const categories = [
    { id: 'all', label: 'All Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools / Config' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-4xl mx-auto px-6 pt-32 pb-16 text-left"
    >
      {/* Title */}
      <div className="mb-12">
        <h1 className="text-[42px] md:text-[64px] font-extrabold text-title tracking-tight mb-4">
          Tech Stack.
        </h1>
        <p className="text-secondary text-[18px] md:text-[20px] font-medium leading-relaxed max-w-xl">
          An interactive showcase of the frameworks, libraries, and languages I use to make ideas reality.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap mb-10">
        {categories.map((cat) => {
          const isActive = filter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setFilter(cat.id as any);
                setSelectedTech(null);
              }}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border tracking-wide transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'bg-[var(--accent-color)] border-[var(--border-primary)] text-[var(--bg-primary)] shadow-sm'
                  : 'bg-[var(--pill-bg)] border-[var(--pill-border)] text-[var(--text-secondary)] hover:bg-[var(--pill-hover-bg)]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Tech Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((tech) => {
            const isChosen = selectedTech?.id === tech.id;
            return (
              <motion.div
                key={tech.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -4, rotate: (Math.random() - 0.5) * 4 }}
                onClick={() => setSelectedTech(isChosen ? null : tech)}
                className={`p-5 rounded-3xl cursor-pointer border transition-all duration-300 relative flex flex-col justify-between h-36 ${
                  isChosen
                    ? 'border-transparent shadow-lg bg-[var(--bg-secondary)]'
                    : 'border-[var(--pill-border)] bg-[var(--pill-bg)] hover:bg-[var(--pill-hover-bg)]'
                }`}
                style={{
                  boxShadow: isChosen ? `0 8px 32px ${tech.color}` : 'none',
                }}
              >
                <div className="text-3xl select-none">{tech.icon}</div>
                <div className="flex flex-col">
                  <span className="text-xs text-secondary font-bold uppercase tracking-wider">
                    {tech.category}
                  </span>
                  <span className="text-[17px] font-extrabold text-title mt-0.5">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Detail Showcase Panel */}
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="p-6 rounded-[28px] border border-[var(--border-primary)] bg-[var(--bg-secondary)] mb-16 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedTech.icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-title leading-none">
                    {selectedTech.name}
                  </h3>
                  <span className="text-[10px] font-extrabold text-secondary uppercase tracking-wider">
                    {selectedTech.category} stack
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedTech(null)}
                className="text-secondary hover:text-primary font-bold text-sm cursor-pointer p-1"
              >
                ✕ Close
              </button>
            </div>
            <p className="text-[16px] text-primary font-medium leading-relaxed max-w-2xl">
              {selectedTech.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Draggable Play Canvas Section */}
      <div className="mt-16 border-t border-[var(--border-primary)] pt-12">
        <h2 className="text-2xl font-extrabold text-title tracking-tight mb-2">
          Playground Canvas.
        </h2>
        <p className="text-secondary text-sm font-medium mb-6">
          Grab, drag, and throw these tags around. A mini interactive physics playground.
        </p>

        {/* Drag Container */}
        <div
          ref={playgroundRef}
          className="w-full h-72 rounded-[32px] border border-[var(--border-primary)] bg-[var(--bg-secondary)]/30 custom-grid-bg relative overflow-hidden cursor-grab active:cursor-grabbing"
        >
          {techItems.map((tech, i) => (
            <motion.div
              key={`drag-${tech.id}`}
              drag
              dragConstraints={playgroundRef}
              dragElastic={0.4}
              dragMomentum={true}
              whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
              className="absolute px-4 py-2.5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] shadow-sm flex items-center gap-2 text-sm font-bold text-primary select-none"
              style={{
                left: `${15 + (i % 3) * 30}%`,
                top: `${20 + Math.floor(i / 3) * 25}%`,
              }}
            >
              <span>{tech.icon}</span>
              <span>{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Play;
