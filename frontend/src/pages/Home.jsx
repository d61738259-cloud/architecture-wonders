import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import CostCalculator from '../components/CostCalculator';
import SEO from '../components/SEO';
import {
  LUXE_EASE,
  HeroMaskLine,
  MaskLine,
  Reveal,
  CurtainImage,
  ParallaxFrame,
  Magnetic,
  RotatingStamp,
} from '../components/MotionPrimitives';
import { api } from '../services/api';

const MARQUEE_ITEMS = [
  'Complete Home Interiors',
  'Residential Architecture',
  'Modular Kitchens',
  'Bespoke Wardrobes',
  'Living Room Sanctuaries',
  'Lighting & Ceilings',
  '3D Visualization',
  'Turnkey Handover',
];

const SERVICE_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Consultation & Site Immersion',
    desc: 'We meet at your home or our Zirakpur studio to understand your lifestyle, spatial aspirations, natural light, and budget envelope.',
  },
  {
    num: '02',
    title: 'Spatial Planning & 3D Visualization',
    desc: 'Accurate architectural layouts paired with photorealistic 3D renders so you experience every room before execution starts.',
  },
  {
    num: '03',
    title: 'Material Curation & Estimation',
    desc: 'Transparent line-item specifications across IS-certified plywood, natural stones, quartz surfaces, and German hardware.',
  },
  {
    num: '04',
    title: 'Precision Civil & MEP Execution',
    desc: 'Disciplined engineering teams execute structural alterations, electrical routing, plumbing, and seamless ceiling planes.',
  },
  {
    num: '05',
    title: 'Bespoke Millwork & Fitting',
    desc: 'Crafted floor-to-ceiling wardrobes, modular kitchens, sculptural wall panelling, and curated lighting installation.',
  },
  {
    num: '06',
    title: 'Quality Audit & Studio Handover',
    desc: 'A thorough multi-point finishing checklist, deep cleaning, and formal handover ready for serene everyday living.',
  },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [articles, setArticles] = useState([]);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const [projRes, servRes, testRes, blogRes] = await Promise.all([
          api.getProjects({ limit: 4, featured: 'true' }),
          api.getServices(),
          api.getTestimonials(),
          api.getBlogArticles({ limit: 3 }),
        ]);

        if (projRes?.projects) setProjects(projRes.projects);
        if (servRes?.services) setServices(servRes.services);
        if (testRes?.testimonials) setTestimonials(testRes.testimonials);
        if (blogRes?.articles) setArticles(blogRes.articles);
      } catch (e) {
        console.warn('Failed loading dynamic home content');
      }
    }
    loadData();
  }, []);

  const displayedServices = services.slice(0, 6);
  const activeService = displayedServices[activeServiceIdx];
  const activeServiceImage =
    activeService?.coverImage || SERVICE_FALLBACK_IMAGES[activeServiceIdx % SERVICE_FALLBACK_IMAGES.length];

  return (
    <div className="bg-studio-canvas overflow-x-clip">
      <SEO
        title="Architecture Wonders | Premium Architecture & Interior Design Studio | Zirakpur"
        description="Architecture Wonders is an editorial architecture and luxury interior design studio based on VIP Road, Zirakpur. 50+ completed residential home interior projects across Zirakpur, Chandigarh & Mohali."
        keywords="interior designers in zirakpur, home interior designers zirakpur, residential interior design chandigarh, modular kitchen designers mohali, architecture wonders, interior design studio zirakpur"
      />

      {/* ================================================================
          SECTION 1: GALLERY-GRADE LIMESTONE HERO (NO BLACK & GOLD)
      ================================================================ */}
      <section className="relative min-h-[calc(100svh-76px)] flex items-center bg-studio-canvas architectural-grid overflow-hidden px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Zero-blur GPU-friendly radial atmospheric glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 w-[540px] h-[540px] rounded-full orb-mineral"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-[8%] w-[500px] h-[500px] rounded-full orb-clay"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: LUXE_EASE }}
              className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full glass-linen border border-studio-border text-[11px] uppercase tracking-[0.22em] text-studio-teal font-semibold shadow-subtle"
            >
              <span className="w-2 h-2 rounded-full bg-studio-coral animate-pulse" />
              <span>Architecture & Interior Studio · Est. 2023</span>
            </motion.div>

            <h1 className="text-[2.85rem] sm:text-6xl lg:text-[4.85rem] xl:text-[5.2rem] font-serif text-studio-charcoal font-light leading-[1.03] tracking-tight">
              <HeroMaskLine delay={0.12}>Crafting Spaces</HeroMaskLine>
              <HeroMaskLine delay={0.22}>
                of <span className="italic font-normal text-studio-teal">Quiet</span>{' '}
                <span className="italic font-normal text-studio-coral">Permanence</span>
              </HeroMaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: LUXE_EASE }}
              className="text-base sm:text-lg text-studio-muted leading-relaxed max-w-xl font-light"
            >
              Architecture Wonders composes serene, bespoke residences across Zirakpur, Chandigarh, and Mohali—shaped through natural limestone, warm timber, and daylight choreography.
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: LUXE_EASE }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <Link
                  to="/calculator"
                  className="inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-studio-teal text-studio-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-studio-coral transition-all duration-300 shadow-mineral hover:shadow-clay"
                >
                  <span>Calculate Project Cost</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.15}>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center space-x-2.5 px-7 py-4 rounded-full glass-linen border border-studio-borderDark/70 text-studio-charcoal text-xs uppercase tracking-[0.18em] font-semibold hover:border-studio-teal hover:text-studio-teal transition-all duration-300"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </motion.div>

            {/* Minimal Studio Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.62, ease: LUXE_EASE }}
              className="pt-8 border-t border-studio-border grid grid-cols-3 gap-5 sm:gap-8 max-w-lg"
            >
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-studio-teal block">50+</span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-studio-muted">Homes Delivered</span>
              </div>
              <div className="border-l border-studio-border pl-5 sm:pl-8">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-studio-charcoal block">2023</span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-studio-muted">Founded</span>
              </div>
              <div className="border-l border-studio-border pl-5 sm:pl-8">
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-studio-coral block">3 Cities</span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-studio-muted">Tri-City Studio</span>
              </div>
            </motion.div>
          </div>

          {/* Right Sculptural Arch Gallery Composition */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px]">
              {/* Primary Arch Frame */}
              <CurtainImage
                immediate
                delay={0.22}
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                alt="Contemporary Architecture Wonders Interior in Zirakpur"
                className="aspect-[4/5] w-full rounded-t-[240px] rounded-b-2xl border border-studio-border shadow-elevated bg-studio-stone"
                imgClassName="transition-transform duration-1000 hover:scale-105"
              />

              {/* Subtle gradient scrim on arch bottom */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.78, duration: 0.85, ease: LUXE_EASE }}
                className="absolute -bottom-5 left-4 right-4 sm:-left-8 sm:right-auto sm:w-72 glass-linen border border-white/80 rounded-2xl p-4 shadow-card flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-studio-coral font-semibold block">
                    Featured Commission
                  </span>
                  <span className="font-serif text-lg font-semibold text-studio-charcoal leading-tight block">
                    VIP Road Residence
                  </span>
                  <span className="text-[11px] text-studio-muted">Complete Turnkey · Zirakpur</span>
                </div>
                <Link
                  to="/projects"
                  aria-label="View featured project"
                  className="w-10 h-10 rounded-full bg-studio-teal text-white flex items-center justify-center shrink-0 hover:bg-studio-coral transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Rotating Architectural Emblem */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.8, ease: LUXE_EASE }}
                className="hidden sm:flex absolute -top-6 -right-8 bg-studio-white rounded-full border border-studio-border shadow-subtle"
              >
                <RotatingStamp />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: MINERAL VERDIGRIS MARQUEE STRIP
      ================================================================ */}
      <div className="bg-studio-teal text-studio-white py-4 overflow-hidden select-none border-y border-studio-tealDark/30">
        <div className="aw-marquee-track items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-8 px-6 whitespace-nowrap">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#E9F0EF] font-medium">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F0B8A0] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================
          SECTION 3: STUDIO PHILOSOPHY (PARALLAX OVERLAP)
      ================================================================ */}
      <section className="py-24 sm:py-32 bg-studio-white border-b border-studio-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
            {/* Overlapping Parallax Photos */}
            <div className="lg:col-span-6 relative pb-12 sm:pb-16">
              <ParallaxFrame
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                alt="Editorial living and dining architecture"
                className="aspect-[4/5] w-[85%] rounded-2xl border border-studio-border shadow-elevated bg-studio-stone"
                imgClassName="hover:scale-105"
              />
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.95, delay: 0.2, ease: LUXE_EASE }}
                className="absolute bottom-0 right-0 w-[50%] aspect-square rounded-2xl overflow-hidden border-[5px] border-studio-white shadow-elevated bg-studio-stone"
              >
                <img
                  src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=85"
                  alt="Master suite craftsmanship"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute top-6 right-4 sm:right-6 px-5 py-3 rounded-2xl bg-studio-mist border border-studio-teal/15 shadow-subtle">
                <span className="text-[10px] uppercase tracking-[0.22em] text-studio-teal font-semibold block">
                  Est. Zirakpur
                </span>
                <span className="font-serif text-2xl font-semibold text-studio-charcoal">2023</span>
              </div>
            </div>

            {/* Philosophy Copy */}
            <div className="lg:col-span-6 space-y-7">
              <Reveal>
                <div className="inline-flex items-center space-x-3">
                  <span className="w-10 h-[1px] bg-studio-coral" />
                  <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-coral">
                    Our Architectural Pedigree
                  </span>
                </div>
              </Reveal>

              <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light leading-[1.08]">
                <MaskLine delay={0.05}>Rooted in Craftsmanship,</MaskLine>
                <MaskLine delay={0.14}>
                  Elevated by <span className="italic text-studio-teal">Spatial Calm</span>
                </MaskLine>
              </h2>

              <Reveal delay={0.2} className="space-y-5 text-base text-studio-muted leading-relaxed font-light">
                <p>
                  Established in <strong className="font-semibold text-studio-charcoal">2023</strong> on VIP Road, Zirakpur, <strong className="font-semibold text-studio-charcoal">Architecture Wonders</strong> shapes homes that feel grounded, effortless, and deeply personal—never loud or fleeting.
                </p>
                <p>
                  Across <strong className="font-semibold text-studio-charcoal">50+ completed residential commissions</strong> in Zirakpur, Chandigarh, and Mohali, our process balances structural discipline, tactile natural materials, and seamless turnkey execution.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="grid grid-cols-2 gap-6 py-6 border-y border-studio-border">
                  <div>
                    <span className="font-serif text-3xl text-studio-teal block">End-to-End</span>
                    <span className="text-xs text-studio-muted">Design, civil, millwork & styling</span>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-studio-teal block">100% Clear</span>
                    <span className="text-xs text-studio-muted">Transparent line-item estimates</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.34}>
                <Link
                  to="/about"
                  className="editorial-link inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] font-semibold text-studio-charcoal pb-1"
                >
                  <span>Discover our philosophy</span>
                  <ArrowRight className="w-4 h-4 text-studio-coral" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: INTERACTIVE HOVER-REVEAL DISCIPLINES
      ================================================================ */}
      <section className="py-24 sm:py-32 bg-studio-mist/70 border-b border-studio-border relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-3">
                <span className="w-10 h-[1px] bg-studio-coral" />
                <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-teal">
                  Core Disciplines
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light leading-tight">
                <MaskLine>Bespoke Architectural Services</MaskLine>
              </h2>
            </div>
            <Link
              to="/services"
              className="editorial-link inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-studio-charcoal pb-1 self-start md:self-auto"
            >
              <span>View All 9 Services</span>
              <ArrowRight className="w-4 h-4 text-studio-coral" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Interactive List */}
            <div className="lg:col-span-7 divide-y divide-studio-borderDark/45 border-y border-studio-borderDark/45">
              {displayedServices.map((service, idx) => {
                const isSelected = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className="group relative py-6 px-3 sm:px-5 transition-colors duration-300 cursor-pointer"
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="awActiveServiceBg"
                        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                        className="absolute inset-0 bg-studio-white/85 rounded-xl border border-studio-border shadow-subtle"
                      />
                    )}
                    <div className="relative z-10 flex items-start sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center space-x-5">
                        <span
                          className={`font-serif text-2xl transition-colors duration-300 ${
                            isSelected ? 'text-studio-coral font-semibold' : 'text-studio-muted/70'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3
                            className={`text-2xl sm:text-3xl font-serif transition-colors duration-300 ${
                              isSelected ? 'text-studio-teal italic' : 'text-studio-charcoal'
                            }`}
                          >
                            <Link to={`/services/${service.slug}`}>{service.title}</Link>
                          </h3>
                          <p
                            className={`text-xs sm:text-sm text-studio-muted font-light leading-relaxed transition-all duration-300 max-w-md ${
                              isSelected ? 'mt-1.5 opacity-100' : 'mt-1 opacity-75 line-clamp-1'
                            }`}
                          >
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>

                      <Link
                        to={`/services/${service.slug}`}
                        aria-label={`Explore ${service.title}`}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isSelected
                            ? 'bg-studio-teal border-studio-teal text-white rotate-12'
                            : 'border-studio-borderDark/50 text-studio-charcoal'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Cross-Fading Preview Window */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-t-[200px] rounded-b-2xl overflow-hidden border border-studio-border shadow-elevated bg-studio-stone">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService?.slug || activeServiceIdx}
                    src={activeServiceImage}
                    alt={activeService?.title || 'Interior Design Discipline'}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: LUXE_EASE }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#163537]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#F0C8B7] font-semibold">
                    Discipline 0{activeServiceIdx + 1}
                  </span>
                  <p className="font-serif text-2xl font-light">
                    {activeService?.title || 'Complete Home Interiors'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: ASYMMETRIC PARALLAX PORTFOLIO GALLERY
      ================================================================ */}
      <section className="py-24 sm:py-32 bg-studio-canvas border-b border-studio-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-3">
                <span className="w-10 h-[1px] bg-studio-coral" />
                <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-coral">
                  Selected Portfolio
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light leading-tight">
                <MaskLine>Curated Residential Commissions</MaskLine>
              </h2>
            </div>
            <Link
              to="/projects"
              className="editorial-link inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-studio-charcoal pb-1 self-start md:self-auto"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4 text-studio-coral" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {projects.map((proj, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <Reveal
                  key={proj.slug}
                  delay={idx * 0.08}
                  className={`${isWide ? 'lg:col-span-7' : 'lg:col-span-5'} group`}
                >
                  <Link to={`/projects/${proj.slug}`} className="block">
                    <ParallaxFrame
                      src={proj.coverImage}
                      alt={proj.title}
                      offset={isWide ? 28 : 22}
                      className={`${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/4] lg:aspect-[10/10]'
                      } rounded-2xl border border-studio-border bg-studio-stone shadow-card`}
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-[#163537]/80 via-[#163537]/15 to-transparent" />
                      <span className="absolute top-5 left-5 glass-linen px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.18em] font-semibold text-studio-teal border border-white/60">
                        {proj.category}
                      </span>
                      <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-studio-white/90 border border-white/60 flex items-center justify-center text-studio-teal group-hover:bg-studio-coral group-hover:border-studio-coral group-hover:text-white transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                        <h3 className="text-2xl sm:text-3xl font-serif font-light leading-tight group-hover:text-[#F4CFC0] transition-colors">
                          {proj.title}
                        </h3>
                        <div className="mt-2 flex items-center space-x-3 text-xs text-white/85">
                          <span className="inline-flex items-center space-x-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#F0C8B7]" />
                            <span>{proj.location}</span>
                          </span>
                          <span>·</span>
                          <span>{proj.areaSqFt} sq.ft</span>
                        </div>
                      </div>
                    </ParallaxFrame>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: DEEP MINERAL VERDIGRIS PROCESS (NOT BLACK & GOLD)
      ================================================================ */}
      <section className="relative py-24 sm:py-32 bg-[#204A4D] text-[#FCFBF8] overflow-hidden architectural-grid-light">
        <div className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full orb-clay" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center space-x-3">
                <span className="w-10 h-[1px] bg-[#F0C8B7]" />
                <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#F0C8B7]">
                  Methodology
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif font-light leading-tight">
                <MaskLine>
                  A Serene Six-Stage <span className="italic text-[#F4CFC0]">Journey</span>
                </MaskLine>
              </h2>
            </div>
            <p className="text-sm text-[#D1DFDE] max-w-md font-light leading-relaxed">
              Structured to protect architectural purity, clear budgeting, and calm on-schedule handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.06}>
                <div className="h-full p-8 rounded-2xl bg-white/[0.07] border border-white/15 hover:bg-white/[0.12] hover:border-[#F0C8B7]/60 transition-all duration-300 group space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-4xl font-light text-[#F4CFC0] group-hover:translate-x-1 transition-transform">
                      {step.num}
                    </span>
                    <span className="w-8 h-[1px] bg-white/20 group-hover:w-14 group-hover:bg-[#F0C8B7] transition-all duration-500" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#D4E0DF] leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: WHY ARCHITECTURE WONDERS
      ================================================================ */}
      <section className="py-24 sm:py-28 bg-studio-white border-b border-studio-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-3">
                <span className="w-10 h-[1px] bg-studio-coral" />
                <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-coral">
                  Studio Values
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light leading-tight">
                Why Discerning Homeowners Choose Us
              </h2>
              <p className="text-sm text-studio-muted leading-relaxed font-light">
                Exceptional interiors never happen by chance—they come from honest specification, seasoned craftsmanship, and obsessive attention to proportion.
              </p>
              <Magnetic>
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-studio-teal text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-studio-coral transition-all duration-300 shadow-subtle"
                >
                  <span>Visit Our Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: '50+ Verified Projects',
                  desc: 'Delivered residences and apartments across Zirakpur, Chandigarh, and Mohali.',
                },
                {
                  icon: Award,
                  title: 'Certified Specifications',
                  desc: 'IS:710 Marine Grade BWP ply, premium quartz, and international German hardware.',
                },
                {
                  icon: Clock,
                  title: 'Guaranteed Timelines',
                  desc: 'Milestone-based execution schedules keeping civil, carpentry, and electrical on track.',
                },
                {
                  icon: Sparkles,
                  title: 'Photorealistic 3D Clarity',
                  desc: 'Full visual alignment before fabrication begins—what you approve is what we build.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 0.08}>
                    <div className="h-full p-8 rounded-2xl border border-studio-border bg-studio-canvas/80 hover:bg-studio-mist/70 hover:border-studio-teal/30 transition-all duration-300 space-y-4">
                      <div className="w-11 h-11 rounded-full bg-studio-teal/10 text-studio-teal flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-xl font-serif font-semibold text-studio-charcoal">
                        {item.title}
                      </h4>
                      <p className="text-sm text-studio-muted leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: INTERACTIVE COST CALCULATOR
      ================================================================ */}
      <section className="py-24 sm:py-28 bg-studio-mist/60 border-b border-studio-border" id="calculator-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-teal">
              Transparent Pricing
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light">
              Interactive Cost Estimator
            </h2>
            <p className="text-sm text-studio-muted font-light">
              Calculate indicative investment estimates for your residential interior based on current studio rates.
            </p>
          </Reveal>

          <CostCalculator />
        </div>
      </section>

      {/* ================================================================
          SECTION 9: CLIENT IMPRESSIONS
      ================================================================ */}
      <section className="py-24 sm:py-28 bg-studio-canvas border-b border-studio-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-coral">
              Client Impressions
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light">
              Genuine Homeowner Stories
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, idx) => (
              <Reveal key={t._id || t.clientName} delay={idx * 0.1}>
                <div className="relative h-full p-9 sm:p-11 rounded-2xl border border-studio-border bg-studio-white shadow-subtle flex flex-col justify-between space-y-7 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 right-6 font-serif text-[120px] leading-none text-studio-teal/[0.07] select-none"
                  >
                    ”
                  </span>
                  <div className="relative z-10 space-y-5">
                    <div className="flex items-center space-x-1 text-studio-coral">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-lg sm:text-xl text-studio-charcoal leading-relaxed font-serif italic">
                      “{t.reviewText}”
                    </p>
                  </div>
                  <div className="relative z-10 border-t border-studio-border pt-5">
                    <span className="block text-sm font-semibold text-studio-charcoal">
                      {t.clientName}
                    </span>
                    <span className="text-xs text-studio-muted">
                      {t.projectTitle} · {t.location}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: JOURNAL PREVIEW
      ================================================================ */}
      <section className="py-24 sm:py-28 bg-studio-white border-b border-studio-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-3">
                <span className="w-10 h-[1px] bg-studio-coral" />
                <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-studio-teal">
                  Editorial Journal
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-serif text-studio-charcoal font-light">
                Interior Design Insights & Guides
              </h2>
            </div>
            <Link
              to="/blog"
              className="editorial-link inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-studio-charcoal pb-1 self-start md:self-auto"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4 text-studio-coral" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {articles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.08}>
                <div className="group h-full p-8 rounded-2xl border border-studio-border bg-studio-canvas/55 hover:bg-studio-white hover:shadow-card transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-studio-coral font-semibold">
                      {article.category} · {article.readTime}
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-studio-charcoal group-hover:text-studio-teal transition-colors leading-snug">
                      <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-studio-muted leading-relaxed line-clamp-3 font-light">
                      {article.summary}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-studio-border mt-7">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center space-x-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-studio-charcoal group-hover:text-studio-teal"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 11: SERENE ATMOSPHERIC FINAL CTA
      ================================================================ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-studio-canvas">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#204A4D] via-[#245356] to-[#8F5943] text-white px-7 sm:px-14 lg:px-20 py-16 sm:py-24 shadow-elevated architectural-grid-light">
              <div className="pointer-events-none absolute -top-24 right-4 w-[420px] h-[420px] rounded-full orb-light" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-[#F4CFC0] font-semibold">
                    Start Your Journey
                  </span>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light leading-[1.06]">
                    Ready to Shape a Home of <span className="italic">Quiet Beauty</span>?
                  </h2>
                  <p className="text-sm sm:text-base text-[#E2ECEB] leading-relaxed max-w-xl font-light">
                    Schedule a private consultation at our studio in Star City Business Plaza, VIP Road, Zirakpur, or request an on-site walkthrough.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-3.5">
                  <Magnetic className="w-full">
                    <a
                      href="https://wa.me/916280609005"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center space-x-2.5 px-7 py-4 rounded-full bg-studio-white text-studio-teal text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#F4E8E2] hover:text-studio-charcoal transition-all duration-300 shadow-card"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </Magnetic>
                  <Magnetic className="w-full" strength={0.14}>
                    <Link
                      to="/contact"
                      className="w-full inline-flex items-center justify-center space-x-2.5 px-7 py-4 rounded-full bg-white/15 border border-white/35 text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white/25 transition-all duration-300"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
