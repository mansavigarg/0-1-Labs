import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProcessStep {
  num: string;
  title: string;
  desc: string;
  color: string;
  bgLight: string;
  bgDark: string;
  icon: string;
  details: string[];
}

const steps: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery & Research',
    desc: 'Understanding business goals, target audience preferences, and application specifications. We map out core user flows and align on technical deliverables.',
    color: '#d3b6f6', // Lavender
    bgLight: 'bg-[#f8f1ff]',
    bgDark: 'dark:bg-[#1a1424]',
    icon: '🔍',
    details: [
      'Define project features & scope of work',
      'Review target user desires and pain points',
      'Conduct style inspections of competing portfolios',
      'Establish technical targets (SEO, loading speed, clean architecture)'
    ]
  },
  {
    num: '02',
    title: 'Visual Architecture & Styling',
    desc: 'Translating research findings into design tokens. We curate color harmony, select typography, and structure modern responsive grid layouts.',
    color: '#9ee8c4', // Teal/Mint
    bgLight: 'bg-[#ecfbf4]',
    bgDark: 'dark:bg-[#0c1a12]',
    icon: '📐',
    details: [
      'Formulate Outfit-based typographic hierarchy',
      'Construct harmonic color variables for light and dark modes',
      'Establish responsive spacing tokens',
      'Wireframe micro-interactions (floating widgets, button physics)'
    ]
  },
  {
    num: '03',
    title: 'Solid Component Development',
    desc: 'Coding semantic React structures in TypeScript. We write clean, testable component scopes that remain maintainable and modular.',
    color: '#f5cbaf', // Peach
    bgLight: 'bg-[#fff7f2]',
    bgDark: 'dark:bg-[#22160f]',
    icon: '💻',
    details: [
      'Initialize Vite build workflows',
      'Develop reusable design tokens & layouts (Navbar, Footer, Cards)',
      'Manage global states (theme switches, page navigation indexes)',
      'Enforce code linting rules'
    ]
  },
  {
    num: '04',
    title: 'Polishing & Motion Integration',
    desc: 'Enlivening layouts with Framer Motion. We design state transitions and spring physics drag controls that create a premium feel.',
    color: '#addbf2', // Sky Blue
    bgLight: 'bg-[#f0f9ff]',
    bgDark: 'dark:bg-[#101c24]',
    icon: '✨',
    details: [
      'Code custom layout animation keys (active-tab pills)',
      'Incorporate scroll reveals (`whileInView`)',
      'Develop the draggable canvas objects playground',
      'Ensure animations reduce when user prefers-reduced-motion is true'
    ]
  },
  {
    num: '05',
    title: 'Audits, Optimizations & Release',
    desc: 'Running build diagnostics, testing responsiveness, and compiling build packages to guarantee premium visual and technical delivery.',
    color: '#ffffff', // White
    bgLight: 'bg-white',
    bgDark: 'dark:bg-[#202723]',
    icon: '🚀',
    details: [
      'Verify compilation stability via production build tests',
      'Audit color contrast standards across light and dark modes',
      'Optimize image load parameters & custom scripts',
      'Deploy code bundle to production environment'
    ]
  }
];

const Notes: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-3xl mx-auto px-6 pt-32 pb-16 text-left"
    >
      {/* Title */}
      <div className="mb-12">
        <h1 className="text-[42px] md:text-[64px] font-extrabold text-title tracking-tight mb-4">
          How We Work.
        </h1>
        <p className="text-secondary text-[18px] md:text-[20px] font-medium leading-relaxed">
          My workflow is organized into distinct phases to move from discovery to a polished, high-performance website.
        </p>
      </div>

      {/* Workflow Process Cards */}
      <div className="space-y-6">
        {steps.map((step, idx) => {
          const isExpanded = expandedIndex === idx;

          return (
            <motion.div
              key={step.num}
              onClick={() => setExpandedIndex(isExpanded ? null : idx)}
              className={`p-6 rounded-[32px] border border-[var(--border-primary)] cursor-pointer transition-colors duration-300 relative overflow-hidden ${
                isExpanded ? 'bg-[var(--bg-secondary)]' : 'bg-[var(--bg-primary)] hover:bg-[var(--bg-secondary)]/50'
              }`}
              layout
            >
              {/* Card top banner */}
              <div className="flex items-start gap-4">
                {/* Custom index badge */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-stone-900 font-extrabold text-lg shadow-sm shrink-0"
                  style={{ backgroundColor: step.color }}
                >
                  {step.num}
                </div>
                
                {/* Title info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[18px] md:text-[22px] font-extrabold text-title">
                      {step.title}
                    </h3>
                    <span className="text-base select-none">{step.icon}</span>
                  </div>
                  <p className="text-secondary text-[14px] md:text-[15px] font-medium mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Dropdown Indicator arrow */}
                <div className="text-secondary select-none text-xs font-bold pt-1.5 shrink-0 pl-2">
                  {isExpanded ? '▲ Hide' : '▼ View Tasks'}
                </div>
              </div>

              {/* Expandable tasks list */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden mt-6 border-t border-[var(--border-primary)] pt-4"
                  >
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-title)] mb-3">
                      Key checklist milestones:
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-medium text-secondary">
                      {step.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: step.color }}
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default Notes;
