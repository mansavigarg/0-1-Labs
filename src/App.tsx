import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Work from './pages/Work';
import About from './pages/About';
import Play from './pages/Play';
import Notes from './pages/Notes';
import Contact from './pages/Contact';

function App() {
  const [activeTab, setActiveTab] = useState<string>('work');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    // Default to system preference if available, otherwise light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Handle HTML dark class switching
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Toggle theme callback
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Render active page component
  const renderPage = () => {
    switch (activeTab) {
      case 'work':
        return <Work key="work" />;
      case 'about':
        return <About key="about" />;
      case 'play':
        return <Play key="play" />;
      case 'notes':
        return <Notes key="notes" />;
      case 'contact':
        return <Contact key="contact" />;
      default:
        return <Work key="work" />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } as const },
    exit: { opacity: 0, y: -15, transition: { duration: 0.25, ease: 'easeIn' } as const },
  };


  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-[var(--selection-color)] transition-colors duration-500 bg-[var(--bg-primary)]">
      {/* Floating Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area with Page Transition Animators */}
      <main className="flex-1 w-full max-w-5xl mx-auto flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full flex-1"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer & Ruler Scale */}
      <Footer theme={theme} toggleTheme={toggleTheme} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
