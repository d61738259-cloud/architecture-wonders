import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import { ScrollProgressBar, AmbientCursorAura } from '../components/MotionPrimitives';
import { MessageSquare } from 'lucide-react';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-studio-canvas text-studio-charcoal selection:bg-studio-teal/20 selection:text-studio-charcoal relative">
      <ScrollProgressBar />
      <AmbientCursorAura />
      <Preloader />
      <Navbar />

      <main className="flex-grow pt-[76px] relative z-[2]">
        <Outlet />
      </main>

      <Footer />

      {/* Floating Glass-Mineral WhatsApp Pill */}
      <a
        href="https://wa.me/916280609005"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp Enquiry"
        className="fixed bottom-6 right-6 z-40 bg-studio-teal text-studio-white border border-white/25 p-3.5 rounded-full shadow-mineral hover:bg-studio-coral hover:shadow-clay hover:scale-105 transition-all duration-300 flex items-center justify-center group"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-400 ease-out px-0 group-hover:px-2.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
          Enquire Now
        </span>
      </a>
    </div>
  );
}
