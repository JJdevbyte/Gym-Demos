'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function StickmanScrolly() {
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
          // Draw the very first frame to the canvas when it loads so it's not blank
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

  // Track scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Update canvas frame based on scroll
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!canvasRef.current || imagesRef.current.length === 0) return;
    
    // Map progress (0-1) to frame index (0-239)
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );
    
    const img = imagesRef.current[frameIndex];
    
    // Ensure image is actually loaded before trying to draw it
    if (img && img.complete && img.naturalWidth > 0) {
      requestAnimationFrame(() => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          // Make sure canvas dimensions match the image dimensions for perfect clarity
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
    <div ref={containerRef} className="relative h-[400vh] w-full bg-white">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full bg-white overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain pointer-events-none"
        />
      </div>

      {/* Scrollable Content Overlay */}
      <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none">
        {/* Section 1 */}
        <section className="h-screen w-full flex items-center justify-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-8xl font-bold uppercase tracking-tighter text-center"
          >
            NO EXCUSES.
          </motion.h1>
        </section>

        {/* Section 2 */}
        <section className="h-screen w-full flex items-center justify-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-8xl font-bold uppercase tracking-tighter text-center"
          >
            BUILD STRENGTH.
          </motion.h1>
        </section>

        {/* Section 3 */}
        <section className="h-screen w-full flex items-center justify-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-black font-serif text-5xl md:text-8xl font-bold uppercase tracking-tighter text-center"
          >
            TRANSFORM NOW.
          </motion.h1>
        </section>

        {/* Section 4 */}
        <section className="h-screen w-full flex flex-col items-center justify-center px-4 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center gap-8"
          >
            <h1 className="text-black font-serif text-5xl md:text-8xl font-bold uppercase tracking-tighter text-center">
              THE TIME IS NOW.
            </h1>
            <a
              href="#pricing"
              className="bg-black text-white px-8 py-4 rounded-none font-serif text-xl uppercase tracking-widest hover:bg-neutral-800 transition-colors"
            >
              JOIN THE GYM
            </a>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
