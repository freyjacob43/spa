import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-resort-charcoal">
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 z-0 origin-top"
      >
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2560&auto=format&fit=crop" 
          alt="Luxury Resort Background" 
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      <motion.div 
        style={{ opacity }}
        className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-6"
      >
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-resort-sand tracking-[0.3em] uppercase text-sm mb-6 block font-sans">
            Welcome to Paradise
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl text-resort-sand font-serif tracking-tight mb-8">
            Kaskady
          </h1>
          <button className="text-resort-sand border-b border-resort-sand/50 hover:border-resort-sand pb-1 uppercase tracking-widest text-xs transition duration-300">
            Discover the resort
          </button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-resort-sand flex flex-col items-center gap-4"
      >
        <span className="text-xs uppercase tracking-widest px-2 mix-blend-difference font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={16} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
