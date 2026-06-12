import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'play', label: 'Play' },
    { id: 'notes', label: 'Notes' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="flex items-center gap-1 rounded-full border border-[var(--pill-border)] bg-[var(--bg-primary)]/80 px-2.5 py-1.5 shadow-md backdrop-blur-md transition-colors duration-300">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-1.5 text-[14px] font-semibold tracking-wide transition-colors duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] ${
                isActive
                  ? 'text-[var(--text-title)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              style={{
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-pill"
                  className="absolute inset-0 border border-[var(--pill-border)] bg-[var(--pill-active-bg)] rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center">
                {tab.label}
                {tab.id === 'work' && <span className="ml-1 opacity-50 font-normal">/</span>}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
