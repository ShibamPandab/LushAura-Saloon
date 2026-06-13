import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowLeftRight } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage = "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800",
  afterImage = "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800",
  beforeLabel = "Before Treatment",
  afterLabel = "LushAura Glow"
}) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);


  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col items-center">
      {/* Container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[720px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize"
        onMouseDown={(e) => {
          e.preventDefault();
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          if (e.touches && e.touches[0]) {
            handleMove(e.touches[0].clientX);
          }
        }}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt="After Makeup/Hair Treatment"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute right-4 bottom-4 bg-charcoal-deep/60 backdrop-blur-md text-white text-[10px] sm:text-xs font-sans tracking-widest uppercase py-1.5 px-3 rounded-full font-medium pointer-events-none">
          {afterLabel}
        </div>

        {/* Before Image (Foreground overlay) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt="Before Hair/Skin Treatment"
            className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current ? containerRef.current.offsetWidth : '720px' }}
          />
          <div className="absolute left-4 bottom-4 bg-charcoal-deep/60 backdrop-blur-md text-white text-[10px] sm:text-xs font-sans tracking-widest uppercase py-1.5 px-3 rounded-full font-medium pointer-events-none">
            {beforeLabel}
          </div>
        </div>

        {/* Vertical Divider Line */}
        <div
          className="absolute inset-y-0 w-[3px] bg-white pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Handle knob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-rose-gold border-4 border-white shadow-xl flex items-center justify-center text-white cursor-pointer active:scale-95 transition-transform">
            <ArrowLeftRight size={18} className="animate-pulse" />
          </div>
        </div>
      </div>

      {/* Helper caption */}
      <p className="mt-4 text-xs font-sans tracking-wider text-charcoal-deep/60 flex items-center gap-1.5">
        <Sparkles size={14} className="text-rose-gold" />
        Drag the divider line left and right to see the results.
      </p>
    </div>
  );
}
