import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="relative bg-[#1B3C3F] text-[#F6F3EE] overflow-hidden architectural-grid-light">
      {/* Subtle warm clay atmospheric wash */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full orb-clay" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#FCFBF8]/95 shadow-subtle"
            >
              <img
                src={logo}
                alt="Architecture Wonders"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#D1DDDC] leading-relaxed max-w-sm font-light">
              A contemporary architecture and interior design studio established in 2023. Delivering 50+ calm, enduring residential interiors across Zirakpur, Chandigarh, and Mohali.
            </p>
            <a
              href="https://www.instagram.com/architecturewonders05/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-white/25 text-[11px] uppercase tracking-[0.18em] font-medium text-[#F6F3EE] hover:bg-studio-coral hover:border-studio-coral transition-all duration-300"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@architecturewonders05</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#F0C8B7] mb-5">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-[#D1DDDC]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Studio', to: '/about' },
                { label: 'Projects', to: '/projects' },
                { label: 'Design Process', to: '/process' },
                { label: 'Cost Calculator', to: '/calculator' },
                { label: 'Testimonials', to: '/testimonials' },
                { label: 'Journal', to: '/blog' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#F0C8B7] mb-5">
              Disciplines
            </h4>
            <ul className="space-y-3 text-sm text-[#D1DDDC]">
              {[
                { label: 'Complete Home Interiors', to: '/services/complete-home-interior-design' },
                { label: 'Residential Architecture', to: '/services/residential-architecture' },
                { label: 'Modular Kitchens', to: '/services/modular-kitchen-design' },
                { label: 'Wardrobes & Storage', to: '/services/wardrobes-storage-solutions' },
                { label: 'Living Room Design', to: '/services/living-room-design' },
                { label: 'False Ceiling & Lighting', to: '/services/false-ceiling-lighting' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#F0C8B7] mb-5">
              Studio Address
            </h4>
            <div className="space-y-4 text-sm text-[#D1DDDC]">
              <p className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#F0C8B7] shrink-0 mt-0.5" />
                <span>Shop No. 8, First Floor, Star City Business Plaza, VIP Road, Near VCare Hospital, Zirakpur, Punjab – 140603</span>
              </p>
              <p className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#F0C8B7] shrink-0" />
                <a href="tel:+916280609005" className="hover:text-white transition-colors">+91 6280 609 005</a>
              </p>
              <p className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#F0C8B7] shrink-0" />
                <a href="mailto:architecturewonders05@gmail.com" className="hover:text-white transition-colors">architecturewonders05@gmail.com</a>
              </p>
              <a
                href="https://www.google.co.in/maps/place/Star+City+Business+Plaza,+Vip+Road+Zirakpur+Distt.+SAS+Nagar(Mohali)/@30.639488,76.8138192,17z/data=!3m1!4b1!4m6!3m5!1s0x390feb8a815f974f:0x50be1e51f848b644!8m2!3d30.639488!4d76.8163941!16s%2Fg%2F11v_26gqqg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs text-[#F0C8B7] hover:text-white pt-1"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#B6C8C7] space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Architecture Wonders. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span>50+ Completed Home Interiors · Zirakpur, Chandigarh & Mohali</span>
            <Link to="/admin/login" className="hover:text-[#F0C8B7] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
