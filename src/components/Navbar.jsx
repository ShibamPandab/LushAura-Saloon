import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onBookClick, activeSection, onNavClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', target: 'home' },
    { label: 'Services', target: 'services' },
    { label: 'Pricing', target: 'pricing' },
    { label: 'Stylists', target: 'stylists' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Testimonials', target: 'testimonials' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-3 shadow-md'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavClick('home');
              }}
              className="flex items-center space-x-2 group cursor-pointer"
            >
              <span className="p-1.5 rounded-full bg-rose-gold/10 text-rose-gold transition-colors duration-300 group-hover:bg-rose-gold/20">
                <Sparkles size={20} className="animate-pulse" />
              </span>
              <span className="font-serif text-2xl tracking-wide font-semibold text-charcoal-deep group-hover:text-rose-gold transition-colors duration-300">
                LushAura
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-rose-gold font-semibold pt-1.5 hidden sm:inline-block">
                Salon & Spa
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick(item.target);
                  }}
                  className={`relative font-sans text-sm font-medium tracking-wider uppercase transition-colors duration-300 py-1.5 ${
                    activeSection === item.target
                      ? 'text-rose-gold'
                      : 'text-charcoal-deep/80 hover:text-rose-gold'
                  }`}
                >
                  {item.label}
                  {activeSection === item.target && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Book Appointment Button */}
            <div className="hidden sm:block">
              <button
                onClick={onBookClick}
                className="relative px-6 py-2.5 rounded-full overflow-hidden bg-rose-gold text-white font-sans text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-rose-gold/25 hover:translate-y-[-2px] active:translate-y-[0px] group cursor-pointer"
              >
                <span className="relative z-10">Book Appointment</span>
                <span className="absolute inset-0 bg-white/20 transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
              </button>
            </div>

            {/* Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full text-charcoal-deep/80 hover:text-rose-gold hover:bg-rose-gold/10 transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-charcoal-deep/30 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-beige-soft shadow-2xl z-50 lg:hidden flex flex-col p-6 border-l border-rose-gold/15"
            >
              <div className="flex items-center justify-between border-b border-rose-gold/10 pb-4 mb-6">
                <span className="font-serif text-xl tracking-wide font-semibold text-charcoal-deep">
                  LushAura
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-full text-charcoal-deep/85 hover:bg-rose-gold/10 hover:text-rose-gold transition-colors focus:outline-none cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col space-y-4 flex-1">
                {navItems.map((item) => (
                  <a
                    key={item.target}
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      onNavClick(item.target);
                    }}
                    className={`font-sans text-sm font-semibold tracking-wider uppercase py-2 px-3 rounded-lg transition-colors ${
                      activeSection === item.target
                        ? 'bg-rose-gold/10 text-rose-gold'
                        : 'text-charcoal-deep hover:bg-rose-gold/5 hover:text-rose-gold'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-rose-gold/10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3 rounded-full bg-rose-gold text-white font-sans text-xs font-bold tracking-widest uppercase transition-all shadow-md hover:shadow-lg hover:shadow-rose-gold/20 cursor-pointer"
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
