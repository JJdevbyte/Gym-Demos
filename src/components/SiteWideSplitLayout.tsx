'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform, Variants } from 'framer-motion';
import { Dumbbell, Timer, Flame, Activity, ArrowRight, CheckCircle2 } from 'lucide-react';

// --- Reusable Animation Variants ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)', 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

// --- Sections ---

function GymHero() {
  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center relative border-b border-zinc-200/50">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full md:w-1/2 relative z-10"
      >
        <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-6">
          <div className="h-[2px] w-12 bg-orange-600"></div>
          <span className="uppercase tracking-[0.3em] text-orange-600 font-bold text-sm">Elevate Your Standard</span>
        </motion.div>
        
        <motion.h1 
          variants={fadeInUp}
          className="text-zinc-950 font-serif text-7xl md:text-[8rem] leading-[0.9] font-black uppercase tracking-tighter mb-8"
        >
          IRON <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 to-zinc-400">&</span> GRIT
        </motion.h1>
        
        <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-zinc-600 font-sans mb-12 max-w-md leading-relaxed">
          No machines. No egos. Just pure, unadulterated strength training for those who demand more from themselves.
        </motion.p>
        
        <motion.button 
          variants={fadeInUp}
          className="group relative overflow-hidden bg-zinc-950 text-white px-10 py-5 font-sans font-bold text-sm uppercase tracking-widest hover:bg-orange-600 transition-all duration-300 w-fit flex items-center gap-4"
        >
          <span className="relative z-10">Commit Today</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
          <div className="absolute inset-0 bg-orange-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></div>
        </motion.button>
      </motion.div>
    </section>
  );
}

function Facilities() {
  const facilities = [
    { name: "Olympic Platforms", icon: Dumbbell },
    { name: "Custom Power Racks", icon: Activity },
    { name: "Turf Track & Sleds", icon: Timer },
    { name: "Recovery Sauna", icon: Flame },
  ];

  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center relative pointer-events-none border-b border-zinc-200/50">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-[55%] md:ml-auto text-right pointer-events-auto relative z-10"
      >
        <motion.h2 variants={fadeInUp} className="text-zinc-950 font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-16">
          The <span className="text-orange-600">Arsenal</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="group bg-white/80 backdrop-blur-md border border-zinc-200 h-48 flex flex-col items-start justify-between p-8 hover:border-orange-600 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <Icon className="w-8 h-8 text-zinc-400 group-hover:text-orange-600 transition-colors" />
                <div className="text-xl font-bold text-zinc-900 uppercase tracking-tight">{fac.name}</div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  );
}

function TrainingTypes() {
  const types = [
    { title: "Personal Training", desc: "1-on-1 coaching tailored specifically to your physiology and goals." },
    { title: "CrossFit & Conditioning", desc: "High-intensity functional movements designed to build elite stamina." },
    { title: "Mobility & Yoga", desc: "Active recovery sessions focused on flexibility and joint health." }
  ];

  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center pointer-events-none relative border-b border-zinc-200/50">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-1/2 text-left pointer-events-auto relative z-10"
      >
        <motion.h2 variants={fadeInUp} className="text-zinc-950 font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-16">
          The <span className="text-orange-600">Methods</span>
        </motion.h2>
        
        <div className="space-y-6">
          {types.map((type, idx) => (
            <motion.div 
              key={idx}
              variants={fadeInUp}
              className="group border-l-4 border-zinc-200 hover:border-orange-600 pl-8 py-4 transition-all duration-300 cursor-pointer bg-white/40 hover:bg-white/80 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-orange-600 transition-colors">{type.title}</h3>
              <p className="text-zinc-600 text-lg leading-relaxed">{type.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center pointer-events-none relative border-b border-zinc-200/50">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full md:w-[60%] md:ml-auto text-right pointer-events-auto relative z-10"
      >
        <motion.h2 variants={fadeInUp} className="text-zinc-950 font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-16">
          Join the <span className="text-orange-600">Ranks</span>
        </motion.h2>
        
        <div className="flex flex-col gap-6 text-left">
          {/* Card 1 */}
          <motion.div variants={fadeInUp} className="p-8 bg-white/80 backdrop-blur-md border border-zinc-200 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 group hover:border-orange-200 cursor-pointer">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-orange-600 transition-colors">Basic Open Gym</h3>
              <p className="text-zinc-500 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-600" /> 24/7 Facility Access</p>
            </div>
            <div className="text-4xl font-serif font-black text-zinc-950">$79<span className="text-lg text-zinc-400 font-sans font-normal tracking-normal">/mo</span></div>
          </motion.div>
          
          {/* Card 2 */}
          <motion.div variants={fadeInUp} className="p-8 bg-zinc-950 text-white shadow-2xl scale-100 sm:scale-105 border border-zinc-800 relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 cursor-pointer group">
            <div className="absolute top-0 right-0 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1">Popular</div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-orange-400 transition-colors">Classes + Open Gym</h3>
              <p className="text-zinc-400 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-600" /> Unlimited Group Conditioning</p>
            </div>
            <div className="text-4xl font-serif font-black relative z-10">$149<span className="text-lg text-zinc-500 font-sans font-normal tracking-normal">/mo</span></div>
          </motion.div>
          
          {/* Card 3 */}
          <motion.div variants={fadeInUp} className="p-8 bg-white/80 backdrop-blur-md border border-zinc-200 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 group hover:border-orange-200 cursor-pointer">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:text-orange-600 transition-colors">Premium Coaching</h3>
              <p className="text-zinc-500 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-600" /> 4 Personal Sessions Included</p>
            </div>
            <div className="text-4xl font-serif font-black text-zinc-950">$399<span className="text-lg text-zinc-400 font-sans font-normal tracking-normal">/mo</span></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function AboutTrainer() {
  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center pointer-events-none relative border-b border-zinc-200/50">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-1/2 text-left pointer-events-auto relative z-10"
      >
        <motion.h2 variants={fadeInUp} className="text-zinc-950 font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-16">
          The <span className="text-orange-600">Architect</span>
        </motion.h2>
        
        <div className="flex flex-col gap-8 items-start">
          <motion.div variants={fadeInUp} className="w-full aspect-video bg-zinc-200 border border-zinc-300 flex items-center justify-center text-zinc-500 font-medium relative overflow-hidden group shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/20 to-transparent"></div>
            <span className="uppercase tracking-widest text-sm z-10">[Photo Placeholder]</span>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="w-full">
            <h3 className="text-3xl font-bold uppercase mb-4 tracking-tight">Marcus Vance</h3>
            <p className="text-zinc-600 leading-relaxed text-lg">
              With over 15 years of experience in elite strength and conditioning, Marcus has trained professional athletes, 
              powerlifters, and everyday individuals looking to push past their perceived limits. His philosophy is simple: 
              master the basics, stay consistent, and outwork your excuses.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section className="py-32 px-8 md:px-20 min-h-screen flex flex-col justify-center pointer-events-none relative">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full md:w-[45%] md:ml-auto text-right pointer-events-auto relative z-10"
      >
        <motion.h2 variants={fadeInUp} className="text-zinc-950 font-serif text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-12">
          Make Your <span className="text-orange-600">Mark</span>
        </motion.h2>
        
        <motion.div variants={fadeInUp} className="mb-12 flex flex-col md:flex-row justify-end gap-8">
          <div className="text-right">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">Email</p>
            <p className="text-xl font-bold text-zinc-900">info@irongrit.com</p>
          </div>
          <div className="text-right">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">Call</p>
            <p className="text-xl font-bold text-zinc-900">1-800-LIFT-NOW</p>
          </div>
        </motion.div>
        
        <motion.form variants={fadeInUp} className="flex flex-col gap-6 text-left bg-white/80 backdrop-blur-md p-10 shadow-2xl border border-zinc-100">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full border-b-2 border-zinc-200 py-4 outline-none focus:border-orange-600 transition-colors bg-transparent peer placeholder-transparent"
              id="name"
            />
            <label htmlFor="name" className="absolute left-0 top-4 text-zinc-400 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 pointer-events-none">Name</label>
          </div>
          
          <div className="relative group">
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full border-b-2 border-zinc-200 py-4 outline-none focus:border-orange-600 transition-colors bg-transparent peer placeholder-transparent"
              id="email"
            />
            <label htmlFor="email" className="absolute left-0 top-4 text-zinc-400 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 pointer-events-none">Email Address</label>
          </div>
          
          <div className="relative group mt-2">
            <textarea 
              placeholder="Your Goals" 
              rows={4}
              className="w-full border-b-2 border-zinc-200 py-4 outline-none focus:border-orange-600 transition-colors bg-transparent resize-none peer placeholder-transparent"
              id="goals"
            />
            <label htmlFor="goals" className="absolute left-0 top-4 text-zinc-400 transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 pointer-events-none">Your Goals</label>
          </div>
          
          <button type="button" className="bg-zinc-950 text-white px-8 py-5 font-bold text-sm uppercase tracking-widest hover:bg-orange-600 transition-colors mt-6 w-full flex items-center justify-center gap-3 group overflow-hidden relative">
            <span className="relative z-10">Send Message</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}

// --- Main Layout Component ---

export default function SiteWideSplitLayout() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const frameCount = 240;
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    if (imagesRef.current.length === frameCount) return;

    const loadImages = () => {
      const images: HTMLImageElement[] = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new window.Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNum}.jpg`;
        
        img.onload = () => {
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

  // Calculate the horizontal movement based on scroll sections
  // 0% - GymHero (Left) -> Canvas 25vw
  // 20% - Facilities (Right) -> Canvas -25vw
  // 40% - TrainingTypes (Left) -> Canvas 25vw
  // 60% - Pricing (Right) -> Canvas -25vw
  // 80% - AboutTrainer (Left) -> Canvas 25vw
  // 100% - Contact (Right) -> Canvas -25vw
  const canvasX = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ["25vw", "-25vw", "25vw", "-25vw", "25vw", "-25vw"]
  );

  return (
    <div ref={containerRef} className="relative w-full bg-zinc-50 text-zinc-950 min-h-screen overflow-hidden selection:bg-orange-600 selection:text-white font-sans">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at 100% 0%, #cbd5e1 0%, transparent 40%), radial-gradient(circle at 0% 100%, #cbd5e1 0%, transparent 40%)' }}></div>

      {/* Dynamic Floating Canvas Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
        <motion.canvas
          ref={canvasRef}
          style={{ x: canvasX }}
          className="w-full h-[90%] md:h-[100%] max-w-5xl object-contain opacity-50 md:opacity-100 mix-blend-multiply"
        />
      </div>

      {/* Main Staggered Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        <GymHero />
        <Facilities />
        <TrainingTypes />
        <Pricing />
        <AboutTrainer />
        <Contact />
      </div>

    </div>
  );
}
