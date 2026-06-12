import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus('sending');
    // Simulate sending message
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-2xl mx-auto px-6 pt-32 pb-16 text-left"
    >
      {/* Title */}
      <div className="mb-10">
        <h1 className="text-[42px] md:text-[64px] font-extrabold text-title tracking-tight mb-4">
          Get in touch.
        </h1>
        <p className="text-secondary text-[18px] md:text-[20px] font-medium leading-relaxed">
          Have a project in mind or want to talk collaboration? Drop a line below!
        </p>
      </div>

      {/* Main card panel */}
      <div className="p-8 rounded-[36px] border border-[var(--border-primary)] bg-[var(--bg-secondary)] shadow-sm relative overflow-hidden">
        <AnimatePresence mode="wait">
          {status !== 'success' ? (
            <motion.form
              key="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Name field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-bold text-title">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your name"
                  className="px-4 py-3 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-primary font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] transition-all placeholder-stone-400"
                />
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-bold text-title">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="you@example.com"
                  className="px-4 py-3 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-primary font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] transition-all placeholder-stone-400"
                />
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-bold text-title">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="What would you like to build?"
                  className="px-4 py-3 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-primary font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] transition-all resize-none placeholder-stone-400"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-2xl font-bold bg-[var(--accent-color)] text-[var(--bg-primary)] flex items-center justify-center gap-2 hover:scale-102 active:scale-98 cursor-pointer transition-all duration-300 disabled:opacity-50"
                style={{
                  color: 'var(--bg-primary)'
                }}
              >
                {status === 'sending' ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success-message"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-4"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-500" />
              </motion.div>
              <h2 className="text-2xl font-extrabold text-title">Message Sent!</h2>
              <p className="text-secondary text-sm font-medium max-w-sm">
                Thank you for reaching out. I'll read through your specifications and get back to you as soon as possible.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 px-6 py-2 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)] text-title font-semibold text-sm hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors"
              >
                Send Another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Contact;
