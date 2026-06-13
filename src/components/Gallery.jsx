import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    category: 'hair',
    title: 'Rose Gold Color Melt',
    src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 2,
    category: 'bridal',
    title: 'Royal Bridal Glow',
    src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 3,
    category: 'makeup',
    title: 'Classic Editorial Glow',
    src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800',
    spanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 4,
    category: 'nails',
    title: 'Rose Gold Gel Manicure',
    src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 5,
    category: 'spa',
    title: 'Hot Stone Therapy',
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 6,
    category: 'hair',
    title: 'Textured Balayage Blowout',
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800',
    spanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 7,
    category: 'bridal',
    title: 'Elegant Hair Bun & Veil',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 8,
    category: 'spa',
    title: 'Aromatherapy Session',
    src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800',
    spanClass: 'md:col-span-1 md:row-span-1'
  }
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['all', 'hair', 'bridal', 'makeup', 'nails', 'spa'];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-6 py-2 rounded-full font-sans text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
              activeFilter === category
                ? 'bg-rose-gold text-white shadow-md'
                : 'bg-white/60 hover:bg-white text-charcoal-deep/80 hover:text-rose-gold border border-rose-gold/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid Layout (Pinterest Style Masonry look) */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[240px] md:auto-rows-[280px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={item.id}
              className={`${item.spanClass} group relative rounded-2xl overflow-hidden shadow-md cursor-pointer`}
              onClick={() => setLightboxIndex(index)}
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 via-charcoal-deep/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Text / Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-rose-gold font-sans text-[10px] uppercase tracking-widest font-semibold mb-1">
                  {item.category}
                </span>
                <h4 className="text-white font-serif text-lg font-medium leading-snug">
                  {item.title}
                </h4>
                <div className="mt-3 flex items-center justify-center w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm text-white">
                  <ZoomIn size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal-deep/95 flex items-center justify-center p-4 sm:p-10 select-none"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image display */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[75vh] object-contain rounded-lg border border-white/10 shadow-2xl"
              />
              <div className="text-center mt-4 text-white">
                <span className="text-rose-gold text-xs font-sans uppercase tracking-widest block mb-1">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="font-serif text-lg sm:text-xl font-medium">
                  {filteredItems[lightboxIndex].title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
