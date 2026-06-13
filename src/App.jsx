import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Scissors,
  Sparkles,
  Droplet,
  Flower2,
  Heart,
  Smile,
  ShieldCheck,
  CheckCircle,
  Gem,
  Check,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ArrowUp,
  Award,
  ChevronDown,
  Star
} from 'lucide-react';
import Navbar from './components/Navbar';

// Custom inline SVG Instagram icon since lucide version doesn't export it
function Instagram({ size = 24, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

import BeforeAfterSlider from './components/BeforeAfterSlider';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';

// Helper component for count animations
function Counter({ value, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    // Parse value (e.g., "15,000+" -> 15000, "4.9/5" -> 4.9)
    const isFloat = value.includes('.');
    const cleanNum = parseFloat(value.replace(/[^0-9.]/g, ''));
    if (isNaN(cleanNum)) {
      setCount(value);
      return;
    }

    let start = 0;
    const duration = 2000; // ms
    const startTime = performance.now();
    let animationFrameId;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuad
      const easedProgress = progress * (2 - progress);
      const current = easedProgress * cleanNum;
      
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(cleanNum);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, isVisible]);

  if (!isVisible) return <span>0</span>;

  // Format presentation
  const suffix = value.replace(/[0-9.]/g, '');
  if (value.includes('.')) {
    return <span>{count.toFixed(1)}{suffix}</span>;
  }
  return <span>{Math.floor(count).toLocaleString()}{suffix}</span>;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [countersVisible, setCountersVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll to top button
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Sync active section based on scroll
      const sections = ['home', 'services', 'pricing', 'stylists', 'gallery', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const services = [
    {
      icon: <Scissors size={26} />,
      title: 'Hair Styling & Blowouts',
      desc: 'Precision cuts, runway blowouts, and custom styling tailored to your face structure and personality.'
    },
    {
      icon: <Sparkles size={26} />,
      title: 'Artistic Hair Coloring',
      desc: 'Seamless balayage, high-fashion highlights, and root melt techniques using organic luxury colors.'
    },
    {
      icon: <Flower2 size={26} />,
      title: 'Bridal Makeovers & Styling',
      desc: 'Exclusive airbrush bridal makeup and elegant updos designed to make you look ethereal on your big day.'
    },
    {
      icon: <Droplet size={26} />,
      title: 'Advanced Skin Therapies',
      desc: 'Hydrafacials, micro-peels, and age-defying treatments designed to restore natural glow and texture.'
    },
    {
      icon: <Heart size={26} />,
      title: 'Lush Hot Stone Spa Therapy',
      desc: 'Calming Swedish massages and heated volcanic stone treatments that melt deep-rooted physical stress.'
    },
    {
      icon: <Smile size={26} />,
      title: 'Luxury Nail Studio',
      desc: 'Artistic extensions, nourishing spa manicures, and custom gel nail art in a sterile environment.'
    },
    {
      icon: <Gem size={26} />,
      title: 'Facial & Glow Packages',
      desc: 'Collagen-boosting facials, organic gold clay treatments, and custom hydration therapy.'
    },
    {
      icon: <Award size={26} />,
      title: 'Personal Beauty Consultation',
      desc: 'Private skincare audits, hair health reports, and customized beauty regimens with our senior directors.'
    }
  ];

  const features = [
    {
      icon: <Sparkles className="text-rose-gold" size={24} />,
      title: 'Certified Experts',
      desc: 'Our artists train internationally, holding credentials from prestigious beauty institutes in Paris and Milan.'
    },
    {
      icon: <Gem className="text-rose-gold" size={24} />,
      title: 'Premium Products',
      desc: 'We strictly employ ultra-premium, paraben-free, organic products from Dyson, L\'Oréal Professionnel, and Estée Lauder.'
    },
    {
      icon: <Heart className="text-rose-gold" size={24} />,
      title: 'Personalized Care',
      desc: 'No cookie-cutter treatments. Each service is custom-blended after analyzing your hair and skin health.'
    },
    {
      icon: <ShieldCheck className="text-rose-gold" size={24} />,
      title: 'Hygienic Environment',
      desc: 'We maintain medical-grade sterilization of all tools, disposable capes, and thoroughly sanitized stations.'
    },
    {
      icon: <Flower2 className="text-rose-gold" size={24} />,
      title: 'Luxury Ambience',
      desc: 'A physical sanctuary boasting soft beige lighting, calming aromatherapeutic oils, and relaxing acoustic tracks.'
    },
    {
      icon: <Smile className="text-rose-gold" size={24} />,
      title: 'Affordable Luxury',
      desc: 'Premium high-end beauty experiences mapped at accessible prices, with transparent packages.'
    }
  ];

  const pricingPackages = [
    {
      name: 'Glow Package',
      price: '₹2,499',
      duration: '90 Minutes',
      features: [
        'Premium Scalp Massage & Wash',
        'Signature Hydra-Glow Facial',
        'Organic Herb hair mask treatment',
        'Express Manicure or Pedicure',
        'Herbal Tea refreshment'
      ],
      isHighlighted: false
    },
    {
      name: 'Luxury Revive Package',
      price: '₹5,999',
      duration: '180 Minutes',
      features: [
        'Luxury Hair Cut & Styling',
        'Deep Hydration Skin Facial',
        'Swedish Scalp & Back Massage',
        'Spa Manicure & Pedicure',
        'Paraffin Hand Treatment',
        'Signature mocktail refreshment'
      ],
      isHighlighted: true
    },
    {
      name: 'Royal Signature',
      price: '₹11,999',
      duration: '240 Minutes',
      features: [
        'Elite Stylist Hair Color / Balayage',
        'Premium Gold Radiance Facial',
        'Hot Stone Full Body Aromatherapy',
        'Luxury Gel Extensions & Nail Art',
        'Detoxifying Hair Spa Session',
        'Complimentary luxury snack platter'
      ],
      isHighlighted: false
    }
  ];

  const stylists = [
    {
      name: 'Sophia Loren',
      role: 'Master Hair Sculptor',
      exp: '12 Years Experience',
      bio: 'Trained at London Vidal Sassoon Academy. Expert in structural haircuts, custom balayage blending, and texture restoration.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400'
    },
    {
      name: 'Elena Rostova',
      role: 'Chief Bridal Makeup Director',
      exp: '10 Years Experience',
      bio: 'Celebrity bridal makeup artist. Specializes in glass-skin makeup, custom airbrush palettes, and editorial runway looks.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400'
    },
    {
      name: 'Marcus Vance',
      role: 'Creative Stylist & Colorist',
      exp: '8 Years Experience',
      bio: 'Vibrant highlight pioneer. Specializes in pastel transformations, root melt correction, and precision blowouts.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400'
    },
    {
      name: 'Chloe Chen',
      role: 'Senior Spa & Skincare Consultant',
      exp: '11 Years Experience',
      bio: 'Licensed skin therapist and massage specialist. Focuses on botanical skin nutrition, deep tissue spa therapies, and facial mapping.',
      image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400'
    }
  ];

  const instagramPosts = [
    { src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=350', likes: '1.2k' },
    { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=350', likes: '890' },
    { src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=350', likes: '2.1k' },
    { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=350', likes: '1.5k' },
    { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=350', likes: '940' },
    { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=350', likes: '1.8k' }
  ];

  return (
    <div className="relative min-h-screen bg-beige-soft font-sans text-charcoal-deep antialiased selection:bg-rose-gold selection:text-white">
      {/* Navbar */}
      <Navbar
        onBookClick={() => scrollToSection('booking')}
        activeSection={activeSection}
        onNavClick={scrollToSection}
      />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi%20LushAura,%20I'd%20like%20to%20book%20a%20salon%20appointment!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 group cursor-pointer"
        aria-label="Contact LushAura on WhatsApp"
      >
        <div className="absolute inset-0 rounded-full bg-emerald-500/30 blur-md group-hover:blur-lg animate-ping duration-1000 pointer-events-none" />
        <div className="relative w-14 h-14 rounded-full bg-emerald-500 shadow-xl flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 active:scale-95 border border-white/10">
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.982L2 22l5.233-1.371a9.92 9.92 0 0 0 4.775 1.216h.004c5.505 0 9.986-4.478 9.988-9.984 0-2.669-1.038-5.176-2.925-7.064C17.187 3.007 14.68 2 12.012 2zm6.069 14.141c-.269.757-1.562 1.385-2.146 1.485-.53.091-1.22.162-3.53-.794-2.955-1.22-4.856-4.223-5.004-4.423-.146-.197-1.196-1.594-1.196-3.04s.762-2.158 1.03-2.427c.269-.269.59-.336.786-.336.197 0 .393.002.564.01.178.008.416-.068.65.495.238.577.813 1.984.883 2.128.07.144.117.312.022.502-.095.19-.142.308-.283.473-.141.166-.297.371-.424.498-.141.141-.289.294-.125.576.164.282.729 1.202 1.562 1.944 1.072.956 1.975 1.252 2.253 1.393.28.141.442.117.607-.07.164-.187.708-.823.896-1.107.188-.283.376-.237.632-.141.258.096 1.637.772 1.919.914.282.141.47.21.539.33.069.117.069.679-.2 1.436z" />
          </svg>
        </div>
      </a>

      {/* Floating Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 z-40 p-3.5 rounded-full bg-white text-rose-gold shadow-lg border border-rose-gold/10 transition-transform duration-300 hover:scale-110 active:scale-95 group cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} className="transition-transform duration-300 group-hover:translate-y-[-2px]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Cinematic Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1600"
            alt="Luxury Salon Ambience"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-beige-soft/95 via-beige-soft/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-beige-soft via-transparent to-transparent" />
        </div>

        {/* Floating Beauty Elements (Abstract Shapes/Glow) */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-rose-gold/15 blur-3xl mix-blend-multiply pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-white/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-16 relative">
          <div className="max-w-2xl text-left">
            {/* Soft Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white/85 backdrop-blur-md border border-rose-gold/20 py-1.5 px-4 rounded-full mb-6 shadow-sm"
            >
              <Sparkles size={14} className="text-rose-gold animate-spin" style={{ animationDuration: '6s' }} />
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-rose-gold">
                Welcome to LushAura Sanctuary
              </span>
            </motion.div>

            {/* Editorial Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl tracking-wide text-charcoal-deep leading-[1.1] mb-6"
            >
              Beauty Refined.<br />
              <span className="text-rose-gold italic">Confidence</span> Redefined.
            </motion.h1>

            {/* Subheading list */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-lg sm:text-xl text-charcoal-deep/80 tracking-wide mb-10 leading-relaxed"
            >
              Premium Hair <span className="text-rose-gold">•</span> Skin <span className="text-rose-gold">•</span> Makeup <span className="text-rose-gold">•</span> Spa Treatments
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                onClick={() => scrollToSection('booking')}
                className="px-8 py-3.5 bg-rose-gold hover:bg-rose-gold-dark text-white rounded-full font-sans text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-rose-gold/25 hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer"
              >
                Book Appointment
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="px-8 py-3.5 bg-white/70 hover:bg-white text-charcoal-deep border border-rose-gold/20 hover:border-rose-gold rounded-full font-sans text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer"
              >
                Explore Services
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-charcoal-deep/40 cursor-pointer" onClick={() => scrollToSection('trust')}>
          <span className="font-sans text-[9px] uppercase tracking-[0.25em] font-semibold">Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST METRICS SECTION */}
      <section
        id="trust"
        className="py-16 bg-white relative overflow-hidden border-y border-rose-gold/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            onViewportEnter={() => setCountersVisible(true)}
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y-0 divide-x-0 md:divide-x divide-rose-gold/20"
          >
            {/* Metric 1 */}
            <div className="flex flex-col items-center text-center p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-rose-gold mb-2 block">
                <Counter value="15,000+" isVisible={countersVisible} />
              </span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal-deep/75 font-semibold">
                Happy Clients Served
              </span>
            </div>

            {/* Metric 2 */}
            <div className="flex flex-col items-center text-center p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-rose-gold mb-2 block">
                <Counter value="10+" isVisible={countersVisible} />
              </span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal-deep/75 font-semibold">
                Years of Excellence
              </span>
            </div>

            {/* Metric 3 */}
            <div className="flex flex-col items-center text-center p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-rose-gold mb-2 block">
                <Counter value="50+" isVisible={countersVisible} />
              </span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal-deep/75 font-semibold">
                Stylist & Beauty Experts
              </span>
            </div>

            {/* Metric 4 */}
            <div className="flex flex-col items-center text-center p-4">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-rose-gold mb-2 block">
                <Counter value="4.9/5" isVisible={countersVisible} />
              </span>
              <span className="font-sans text-xs uppercase tracking-wider text-charcoal-deep/75 font-semibold">
                Average Rating
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="services" className="py-24 bg-beige-soft relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Indulge in Perfection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              Our Luxury Services
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              Explore custom tailored aesthetic treatments for your hair, skin, nails, and soul designed by global specialists.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                key={svc.title}
                className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-start transition-all cursor-default group"
              >
                <div className="p-3.5 rounded-xl bg-rose-gold/10 text-rose-gold mb-5 transition-colors duration-300 group-hover:bg-rose-gold group-hover:text-white">
                  {svc.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal-deep mb-3 group-hover:text-rose-gold transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="font-sans text-xs text-charcoal-deep/70 leading-relaxed">
                  {svc.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEFORE / AFTER TRANSFORMATION SECTION */}
      <section className="py-24 bg-white relative border-y border-rose-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Texts */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block">
                Visual Artistry
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal-deep font-semibold leading-tight">
                Real Transformations
              </h2>
              <div className="h-[2px] w-16 bg-rose-gold" />
              <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
                See the confidence our beauty experts create. Every makeover is designed to highlight your natural facial structure, refresh skin texture, and restore healthy bounce to your hair.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-center space-x-3 text-sm text-charcoal-deep/90 font-medium">
                  <CheckCircle size={18} className="text-rose-gold" />
                  <span>Custom contour highlight mapping</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-charcoal-deep/90 font-medium">
                  <CheckCircle size={18} className="text-rose-gold" />
                  <span>Split-end repair blowout treatment</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-charcoal-deep/90 font-medium">
                  <CheckCircle size={18} className="text-rose-gold" />
                  <span>Dull skin texture revitalization</span>
                </div>
              </div>
            </div>

            {/* Right Comparison Slider */}
            <div className="lg:col-span-7 flex justify-center">
              <BeforeAfterSlider />
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-beige-soft relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Elite Beauty Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              Why LushAura?
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              We focus on premium care details, modern hygiene standards, and bespoke aesthetic formulation.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                key={feat.title}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-rose-gold/10 hover:shadow-md hover:border-rose-gold/30 hover:translate-y-[-4px] transition-all duration-300 group"
              >
                <div className="p-3 w-fit rounded-xl bg-rose-gold/10 mb-6 group-hover:bg-rose-gold group-hover:text-white transition-colors duration-300">
                  {feat.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal-deep mb-3">
                  {feat.title}
                </h3>
                <p className="font-sans text-xs text-charcoal-deep/70 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING SECTION */}
      <section id="pricing" className="py-24 bg-white border-y border-rose-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Curated Indulgence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              Exclusive Packages
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              Experience maximum rejuvenation with our custom bundle packages mapping hair, skin, and spa routines.
            </p>
          </div>

          {/* Pricing cards grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {pricingPackages.map((pkg, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={pkg.name}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  pkg.isHighlighted
                    ? 'bg-charcoal-deep text-white shadow-2xl scale-105 border-2 border-rose-gold/50 z-10 lg:my-[-10px]'
                    : 'bg-beige-soft/60 hover:bg-beige-soft text-charcoal-deep border border-rose-gold/10'
                }`}
              >
                {pkg.isHighlighted && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 bg-rose-gold text-white font-sans text-[9px] uppercase tracking-widest font-semibold py-1.5 px-4 rounded-full shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className={`font-serif text-2xl font-semibold mb-1 ${
                    pkg.isHighlighted ? 'text-rose-gold' : 'text-charcoal-deep'
                  }`}>
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline space-x-1.5 mb-6">
                    <span className="font-serif text-3xl sm:text-4xl font-bold">{pkg.price}</span>
                    <span className={`font-sans text-xs uppercase tracking-wider ${
                      pkg.isHighlighted ? 'text-white/60' : 'text-charcoal-deep/50'
                    }`}>/ {pkg.duration}</span>
                  </div>

                  {/* Divider */}
                  <div className={`h-[1px] w-full mb-6 ${
                    pkg.isHighlighted ? 'bg-white/10' : 'bg-rose-gold/10'
                  }`} />

                  {/* Feature Checklist */}
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start space-x-3 text-xs leading-relaxed">
                        <span className={`p-0.5 rounded-full mt-0.5 ${
                          pkg.isHighlighted ? 'bg-rose-gold/20 text-rose-gold' : 'bg-rose-gold/10 text-rose-gold'
                        }`}>
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span className={pkg.isHighlighted ? 'text-white/85' : 'text-charcoal-deep/80'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => scrollToSection('booking')}
                  className={`w-full py-3.5 rounded-full font-sans text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    pkg.isHighlighted
                      ? 'bg-rose-gold text-white hover:bg-rose-gold-dark hover:shadow-xl hover:shadow-rose-gold/20'
                      : 'bg-white hover:bg-rose-gold text-charcoal-deep hover:text-white border border-rose-gold/20 shadow-sm'
                  }`}
                >
                  Reserve Package
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STYLISTS TEAM SECTION */}
      <section id="stylists" className="py-24 bg-beige-soft relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Aesthetic Masters
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              Meet Our Specialists
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              Our therapists and artists are industry leaders dedicated to providing custom beauty work.
            </p>
          </div>

          {/* Stylist grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stylists.map((stylist, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                key={stylist.name}
                className="group relative rounded-3xl overflow-hidden bg-white shadow-md border border-rose-gold/5 flex flex-col justify-end aspect-[3/4]"
              >
                {/* Photo */}
                <img
                  src={stylist.image}
                  alt={stylist.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Base Text Info overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/45 to-transparent pt-20 pb-6 px-6 text-white transition-opacity duration-300 group-hover:opacity-0 flex flex-col justify-end">
                  <h3 className="font-serif text-xl font-semibold leading-snug">
                    {stylist.name}
                  </h3>
                  <p className="text-rose-gold font-sans text-[11px] uppercase tracking-wider font-semibold mt-1">
                    {stylist.role}
                  </p>
                  <p className="text-white/60 font-sans text-[10px] mt-1.5">
                    {stylist.exp}
                  </p>
                </div>

                {/* Hover Reveal Card overlay */}
                <div className="absolute inset-0 bg-charcoal-deep/90 backdrop-blur-sm p-6 flex flex-col justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <span className="text-rose-gold font-sans text-[10px] uppercase tracking-widest font-bold mb-1 block">
                    {stylist.role}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mb-3">
                    {stylist.name}
                  </h3>
                  <p className="font-sans text-[11px] text-white/50 mb-4 font-medium uppercase tracking-wider border-b border-white/10 pb-2">
                    {stylist.exp}
                  </p>
                  <p className="font-sans text-[11px] text-white/80 leading-relaxed mb-6">
                    {stylist.bio}
                  </p>

                  {/* Social Handles */}
                  <div className="flex items-center space-x-4">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-rose-gold text-white transition-colors cursor-pointer">
                      <Instagram size={14} />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-rose-gold text-white transition-colors cursor-pointer">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PINTEREST STYLE GALLERY */}
      <section id="gallery" className="py-24 bg-white relative border-y border-rose-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Elegance In Focus
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              LushAura Lookbook
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              Explore professional snapshot records showcasing hair sculpting, custom nail arts, and bridal contour work.
            </p>
          </div>

          {/* Masonry Component */}
          <Gallery />
        </div>
      </section>

      {/* 9. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 bg-beige-soft relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Words of Adoration
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              What Our Clients Say
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
          </div>

          {/* Testimonial slider carousel */}
          <Testimonials />
        </div>
      </section>

      {/* 10. APPOINTMENT BOOKING SECTION */}
      <section id="booking" className="py-24 bg-white relative border-t border-rose-gold/10">
        {/* Decorative graphic background lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(183,110,121,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(183,110,121,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Begin Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-4 leading-tight">
              Reserve Your Session
            </h2>
            <div className="h-[2px] w-16 bg-rose-gold mx-auto mb-4" />
            <p className="font-sans text-sm text-charcoal-deep/70 leading-relaxed">
              Fill out our simple request form and our dedicated salon director will contact you to coordinate slot details.
            </p>
          </div>

          {/* Booking form component */}
          <BookingForm />
        </div>
      </section>

      {/* 11. INSTAGRAM SHOWCASE SECTION */}
      <section className="py-24 bg-beige-soft relative border-t border-rose-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
              Join Our Community
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-deep font-semibold mb-4">
              Aesthetic Feed
            </h2>
            <p className="font-sans text-sm text-charcoal-deep/60">
              Follow us on Instagram <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-rose-gold hover:underline font-semibold font-serif">@LushAuraSpa</a> for beauty tutorials, insights, and giveaways.
            </p>
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post, index) => (
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                key={index}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm border border-rose-gold/5 cursor-pointer block"
              >
                <img
                  src={post.src}
                  alt={`LushAura Instagram feed ${index}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal-deep/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                  <Instagram size={20} className="mb-2 animate-bounce" />
                  <span className="font-sans text-xs font-bold">{post.likes} Likes</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white relative border-t border-rose-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Info panel */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-rose-gold font-sans text-xs font-bold uppercase tracking-[0.25em] block mb-3">
                  Visit the Sanctuary
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-charcoal-deep font-semibold mb-6 leading-tight">
                  Contact Us
                </h2>
                <div className="h-[2px] w-16 bg-rose-gold mb-8" />

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <span className="p-3 rounded-full bg-rose-gold/10 text-rose-gold">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-charcoal-deep mb-1">
                        Our Location
                      </h4>
                      <p className="font-sans text-xs text-charcoal-deep/75 leading-relaxed">
                        84, Royal Rose Garden Avenue, Suite C,<br />
                        Koramangala 4th Block, Bengaluru, KA 560034
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <span className="p-3 rounded-full bg-rose-gold/10 text-rose-gold">
                      <Phone size={18} />
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-charcoal-deep mb-1">
                        Direct Hotline
                      </h4>
                      <p className="font-sans text-xs text-charcoal-deep/75">
                        <a href="tel:+919876543210" className="hover:text-rose-gold transition-colors font-semibold">+91 98765 43210</a>
                      </p>
                      <p className="font-sans text-[10px] text-charcoal-deep/50 mt-0.5">
                        Toll Free: 1800 234 LUSH
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <span className="p-3 rounded-full bg-rose-gold/10 text-rose-gold">
                      <Mail size={18} />
                    </span>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-charcoal-deep mb-1">
                        Electronic Mail
                      </h4>
                      <p className="font-sans text-xs text-charcoal-deep/75">
                        <a href="mailto:concierge@lushaura.com" className="hover:text-rose-gold transition-colors font-semibold">concierge@lushaura.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours panel */}
              <div className="mt-10 lg:mt-0 bg-beige-soft/60 rounded-3xl p-6 border border-rose-gold/10">
                <h4 className="font-serif text-lg font-semibold text-charcoal-deep mb-4 flex items-center gap-2">
                  <Clock size={16} className="text-rose-gold" />
                  Opening Hours
                </h4>
                <div className="space-y-3 font-sans text-xs">
                  <div className="flex justify-between">
                    <span className="text-charcoal-deep/70">Monday - Friday</span>
                    <span className="font-semibold text-charcoal-deep">10:00 AM - 08:30 PM</span>
                  </div>
                  <div className="flex justify-between border-t border-rose-gold/10 pt-3">
                    <span className="text-charcoal-deep/70">Saturday - Sunday</span>
                    <span className="font-semibold text-charcoal-deep">09:00 AM - 09:00 PM</span>
                  </div>
                  <div className="flex justify-between border-t border-rose-gold/10 pt-3">
                    <span className="text-rose-gold font-semibold">Bridal Consultations</span>
                    <span className="font-semibold text-charcoal-deep">Prior Booking Only</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map panel */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-md border border-rose-gold/15 relative min-h-[300px] bg-beige-soft">
              {/* Luxury Styled Placeholder Map */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                {/* Visual graphic representing a map layout */}
                <div className="w-16 h-16 rounded-full bg-rose-gold/10 text-rose-gold flex items-center justify-center mb-4 border border-rose-gold/25 animate-pulse">
                  <MapPin size={28} />
                </div>
                <h4 className="font-serif text-xl font-semibold text-charcoal-deep mb-2">
                  Interactive Map
                </h4>
                <p className="font-sans text-xs text-charcoal-deep/60 max-w-sm mb-6 leading-relaxed">
                  We are conveniently located in Koramangala 4th block, opposite Royal Park Galleria. Free valet parking available for all clients.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-charcoal-deep hover:bg-rose-gold text-white font-sans text-[10px] font-bold tracking-widest uppercase transition-all duration-300 shadow-md cursor-pointer"
                >
                  Get Directions
                </a>
              </div>
              {/* Background graphic representing streets */}
              <div className="w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.2)_1px,transparent_1px)] bg-[size:20px_20px]" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal-deep text-white/95 pt-20 pb-10 border-t-2 border-rose-gold/30 relative overflow-hidden">
        {/* Soft glow background */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-gold/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Column 1: Brand Info */}
            <div className="lg:col-span-4 space-y-6">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="flex items-center space-x-2 group cursor-pointer"
              >
                <span className="p-1.5 rounded-full bg-rose-gold/20 text-rose-gold">
                  <Sparkles size={18} />
                </span>
                <span className="font-serif text-2xl tracking-wide font-semibold text-white">
                  LushAura
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-rose-gold font-semibold pt-1.5">
                  Salon & Spa
                </span>
              </a>
              <p className="font-sans text-xs text-white/60 leading-relaxed max-w-sm">
                LushAura is a sanctuary of custom beauty work. Our mission is to refine natural beauty while providing a luxurious space to relax and revitalize.
              </p>
              <div className="flex items-center space-x-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-rose-gold text-white/80 hover:text-white transition-all cursor-pointer">
                  <Instagram size={14} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-rose-gold text-white/80 hover:text-white transition-all cursor-pointer">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                  </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-rose-gold text-white/80 hover:text-white transition-all cursor-pointer">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-rose-gold uppercase">
                Quick Links
              </h4>
              <ul className="space-y-2.5 font-sans text-xs">
                <li>
                  <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Home</a>
                </li>
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Services</a>
                </li>
                <li>
                  <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Pricing</a>
                </li>
                <li>
                  <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Lookbook</a>
                </li>
                <li>
                  <a href="#booking" onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Book Session</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-rose-gold uppercase">
                Services
              </h4>
              <ul className="space-y-2.5 font-sans text-xs">
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Hair Cutting & Styling</a>
                </li>
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Balayage & Color Correction</a>
                </li>
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Aromatic Hot Stone Therapy</a>
                </li>
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Bridal Airbrush Makeovers</a>
                </li>
                <li>
                  <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-white/60 hover:text-rose-gold transition-colors block">Collagen Hydrating Facials</a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-sm font-semibold tracking-wider text-rose-gold uppercase">
                Join the Circle
              </h4>
              <p className="font-sans text-xs text-white/50 leading-relaxed">
                Subscribe to receive private invitations to beauty events, seasonal styling tips, and custom discount updates.
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full px-4 py-2.5 bg-white/5 rounded-xl border border-white/10 font-sans text-xs text-white placeholder-white/35 focus:outline-none focus:border-rose-gold transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-gold hover:bg-rose-gold-dark text-white font-sans text-[10px] font-bold tracking-widest uppercase transition-all duration-300 shadow-md cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Copyright section */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-white/45 font-sans text-[10px] uppercase tracking-wider gap-4">
            <p>© {new Date().getFullYear()} LushAura Salon & Spa. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <a href="#privacy" className="hover:text-rose-gold transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-rose-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
