import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface FooterProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setActiveTab: (tab: string) => void;
}

const Footer: React.FC<FooterProps> = ({ theme, toggleTheme, setActiveTab }) => {
  const currentYear = new Date().getFullYear();

  // Create ruler ticks (41 ticks, index 0 to 40)
  const ticks = Array.from({ length: 41 }, (_, i) => i);

  return (
    <footer className="w-full max-w-5xl mx-auto px-6 pt-16 pb-8 mt-auto text-left relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[var(--border-primary)] pt-12 text-sm text-[var(--text-secondary)] font-medium">
        {/* Left Section */}
        <div>
          <p className="mb-1 text-[var(--text-title)] font-semibold text-[15px]">
            © {currentYear} Cryp7ic • Colophon
          </p>
          <p className="text-[12px] opacity-75 leading-relaxed max-w-[280px]">
            Designed to build trust & attract premium clients. Built with React, Tailwind CSS, & Framer Motion.
          </p>
        </div>

        {/* Middle Section: Links */}
        <div className="flex flex-col md:items-center">
          <div className="w-full md:w-auto">
            <h4 className="text-[var(--text-title)] font-bold text-xs uppercase tracking-wider mb-3">
              Elsewhere
            </h4>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors duration-200"
                >
                  Github
                </a>
              </li>
              <li>
                <a
                  href="https://figma.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors duration-200"
                >
                  Figma
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors duration-200"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[var(--text-primary)] transition-colors duration-200"
                >
                  CV / Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Section: Contact */}
        <div className="flex flex-col md:items-end">
          <div className="w-full md:w-auto">
            <h4 className="text-[var(--text-title)] font-bold text-xs uppercase tracking-wider mb-3">
              Contact
            </h4>
            <ul className="space-y-2 text-[14px]">
              <li>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer font-medium"
                >
                  Message
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ruler scale & Floating Theme Button */}
      <div className="relative mt-16 w-full flex flex-col items-center justify-center">
        {/* Theme Toggle Button placed right on the center tick */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className="absolute -top-7 z-20 flex items-center justify-center w-12 h-12 rounded-full border border-[var(--border-primary)] shadow-md hover:scale-110 active:scale-95 cursor-pointer transition-all duration-300"
          style={{
            backgroundColor: 'var(--accent-color)',
            color: theme === 'light' ? '#2d2c2a' : '#121c17',
          }}
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-stone-800" />
          ) : (
            <Sun className="w-5 h-5 text-emerald-950" />
          )}
        </button>

        {/* Ruler Ticks Scale */}
        <div className="w-full flex items-end justify-between h-8 opacity-80 select-none">
          {ticks.map((tick) => {
            // Mark the middle tick (index 20) and major ticks (every 5th)
            const isMiddle = tick === 20;
            const isMajor = tick % 5 === 0;
            const isSelected = isMiddle;

            return (
              <div
                key={tick}
                className="w-[1.5px] transition-colors duration-500"
                style={{
                  height: isMiddle ? '26px' : isMajor ? '16px' : '8px',
                  backgroundColor: isSelected
                    ? 'var(--tick-color-active)'
                    : 'var(--tick-color)',
                }}
              />
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
