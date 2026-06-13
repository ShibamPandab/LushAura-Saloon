import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonialsData = [
  {
    id: 1,
    name: 'Samantha Reed',
    role: 'Loyal Client',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200',
    review: 'LushAura is a masterpiece of a salon. The rose-gold aesthetics and calming aroma make me feel pampered the second I walk in. Elena is a makeup genius - she did my makeup for a gala, and I received endless compliments!'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Bridal Client',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200',
    review: 'I booked the Royal Signature package for my wedding, and it was worth every single rupee. The attention to detail, the soothing spa session, and the gorgeous bridal hair styling made me feel like royalty. Highly recommend!'
  },
  {
    id: 3,
    name: 'Marcus Vance',
    role: 'Corporate Member',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200',
    review: 'Finally, a premium salon that understands luxury service and hygienic environment. Their skin treatments have completely refreshed my face, and the scalp massage during the wash was unbelievably relaxing.'
  },
  {
    id: 4,
    name: 'Chloe Chen',
    role: 'Style Enthusiast',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200',
    review: 'Absolutely stellar balayage coloring service. Sophia listened to exactly what I wanted, analyzed my hair quality, and custom-blended a shade that compliments my features. The experience here is unmatched.'
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef(null);

  const slideNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const slidePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(slideNext, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeIndex]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4">
      {/* Quote Icon Floater */}
      <div className="absolute -top-10 left-6 text-rose-gold/10 pointer-events-none hidden sm:block">
        <Quote size={100} strokeWidth={1} />
      </div>

      <div className="relative overflow-hidden min-h-[340px] sm:min-h-[280px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-full glass-card p-8 sm:p-10 rounded-3xl border border-rose-gold/10 text-center flex flex-col items-center"
          >
            {/* Rating Stars */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(testimonialsData[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-rose-gold text-rose-gold" />
              ))}
            </div>

            {/* Review text */}
            <blockquote className="font-serif text-lg sm:text-xl md:text-2xl text-charcoal-deep/90 leading-relaxed max-w-2xl mb-8 italic">
              "{testimonialsData[activeIndex].review}"
            </blockquote>

            {/* Client Profile details */}
            <div className="flex items-center space-x-4">
              <img
                src={testimonialsData[activeIndex].photo}
                alt={testimonialsData[activeIndex].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-rose-gold/30 shadow-md"
              />
              <div className="text-left">
                <cite className="not-italic font-serif text-base font-semibold text-charcoal-deep block">
                  {testimonialsData[activeIndex].name}
                </cite>
                <span className="font-sans text-xs uppercase tracking-wider text-rose-gold font-medium">
                  {testimonialsData[activeIndex].role}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slide Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <button
          onClick={() => {
            slidePrev();
            resetTimer();
          }}
          className="p-2.5 rounded-full bg-white hover:bg-rose-gold text-charcoal-deep/80 hover:text-white border border-rose-gold/10 shadow-sm transition-all active:scale-95 cursor-pointer"
          aria-label="Previous review"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Carousel indicators dots */}
        <div className="flex items-center space-x-2">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
                resetTimer();
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex ? 'w-6 bg-rose-gold' : 'w-2 bg-rose-gold/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => {
            slideNext();
            resetTimer();
          }}
          className="p-2.5 rounded-full bg-white hover:bg-rose-gold text-charcoal-deep/80 hover:text-white border border-rose-gold/10 shadow-sm transition-all active:scale-95 cursor-pointer"
          aria-label="Next review"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
