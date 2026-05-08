'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function CanvasScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameCount = 240;
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    // Prevent strict mode double-initialization
    if (imagesRef.current.length === frameCount) return;

    const loadImages = () => {
      const images: HTMLImageElement[] = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new window.Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
        
        img.onload = () => {
          // Draw the first frame instantly when it loads
          if (i === 1 && canvasRef.current) {
            canvasRef.current.width = img.width;
            canvasRef.current.height = img.height;
            canvasRef.current.getContext('2d')?.drawImage(img, 0, 0);
          }
        };
        images.push(img);
      }
      imagesRef.current = images;
    };

    loadImages();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!canvasRef.current || imagesRef.current.length === 0) return;
    
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );
    
    const img = imagesRef.current[frameIndex];
    
    if (img && img.complete && img.naturalWidth > 0) {
      requestAnimationFrame(() => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          if (canvasRef.current.width !== img.width) {
            canvasRef.current.width = img.width;
            canvasRef.current.height = img.height;
          }
          ctx.drawImage(img, 0, 0);
        }
      });
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-white w-full">
      {/* The Sticky Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 h-screen sticky top-0 overflow-hidden pointer-events-none">
        {/* The Right Side: Sticky Canvas */}
        <div className="md:col-start-2 h-full w-full flex items-center justify-center relative">
          <canvas
            ref={canvasRef}
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>

      {/* The Left Side: Scrolling Text */}
      <div className="absolute top-0 left-0 w-full md:w-1/2 h-full z-10 pointer-events-none flex flex-col justify-around">
        {/* Section 1 */}
        <div className="h-screen w-full flex items-center justify-center p-10 md:p-20">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter text-center"
          >
            NO EXCUSES.
          </motion.h1>
        </div>

        {/* Section 2 */}
        <div className="h-screen w-full flex items-center justify-center p-10 md:p-20">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter text-center"
          >
            BUILD STRENGTH.
          </motion.h1>
        </div>

        {/* Section 3 */}
        <div className="h-screen w-full flex items-center justify-center p-10 md:p-20">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter text-center"
          >
            TRANSFORM NOW.
          </motion.h1>
        </div>

        {/* Section 4 */}
        <div className="h-screen w-full flex items-center justify-center p-10 md:p-20 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center gap-8"
          >
            <a
              href="#memberships"
              className="bg-black text-white px-8 py-4 font-serif text-xl uppercase tracking-widest hover:bg-neutral-800 transition-colors"
            >
              VIEW MEMBERSHIPS
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
