import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';
import { LUXE_EASE } from './MotionPrimitives';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 28);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Process', path: '/process' },
    { name: 'Calculator', path: '/calculator' },
    { name: 'Journal', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            isScrolled
              ? 'max-w-6xl glass-navbar border border-studio-border/90 rounded-full shadow-card px-5 sm:px-7 py-2.5'
              : 'max-w-7xl bg-[#F6F3EE]/95 border-b border-studio-border/60 px-4 sm:px-6 lg:px-8 py-4'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Official Studio Logo */}
            <Link to="/" className="flex items-center group focus:outline-none">
              <img
                src={logo}
                alt="Architecture Wonders"
                className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.03] ${
                  isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'
                }`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-3.5 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 font-medium ${
                      active
                        ? 'text-studio-teal font-semibold'
                        : 'text-studio-muted hover:text-studio-charcoal'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="awActiveNavPill"
                        className="absolute inset-0 rounded-full bg-studio-teal/10 border border-studio-teal/15"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-2.5">
              <a
                href="https://wa.me/916280609005"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-studio-border flex items-center justify-center text-studio-teal hover:bg-studio-teal hover:text-white hover:border-studio-teal transition-all duration-300"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              <Link
                to="/calculator"
                className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-2.5 rounded-full bg-studio-teal text-studio-white hover:bg-studio-coral transition-all duration-300 shadow-subtle"
              >
                <span>Estimate Cost</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center space-x-2 lg:hidden">
              <Link
                to="/calculator"
                className="text-[10px] uppercase tracking-[0.16em] font-semibold px-3.5 py-2 rounded-full border border-studio-teal/40 text-studio-teal bg-studio-white/80"
              >
                Estimate
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2 rounded-full text-studio-charcoal hover:bg-studio-stone/50 transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Architectural Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.65, ease: LUXE_EASE }}
            className="fixed inset-0 z-40 bg-[#204A4D] text-[#FCFBF8] flex flex-col justify-between px-7 pt-28 pb-10 overflow-y-auto lg:hidden architectural-grid-light"
          >
            <div className="space-y-1">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + 0.045 * idx, duration: 0.45, ease: LUXE_EASE }}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between py-3 border-b border-white/15 font-serif text-3xl tracking-wide ${
                      isActive(link.path) ? 'italic text-[#F4CFC0]' : 'text-[#FCFBF8]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-60" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 space-y-4">
              <div className="text-xs text-[#C6D5D4]">
                <p className="uppercase tracking-[0.22em] text-[#F4CFC0] font-semibold mb-1">Studio</p>
                <p>Star City Business Plaza, VIP Road, Zirakpur</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+916280609005"
                  className="flex items-center justify-center space-x-2 py-3.5 rounded-full border border-white/25 text-xs uppercase tracking-[0.16em] font-semibold text-white"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                <a
                  href="https://wa.me/916280609005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3.5 rounded-full bg-studio-coral text-white text-xs uppercase tracking-[0.16em] font-semibold"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
