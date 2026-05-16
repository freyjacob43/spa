import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Variants } from 'framer-motion';

export default function DiscoverSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="w-full bg-resort-cream relative py-32 md:py-48 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Text Content */}
          <div className="lg:col-span-5 lg:col-start-2 z-10">
            <motion.span variants={itemVariants} className="text-resort-olive uppercase tracking-widest text-xs font-semibold mb-6 block">
              The Experience
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-serif mb-8 text-resort-charcoal leading-tight">
              A symphony of <br/> calm & elegance.
            </motion.h2>
            <motion.p variants={itemVariants} className="text-resort-charcoal/80 text-lg leading-relaxed mb-10 max-w-md">
              Melt into the serene atmosphere of Kaskady. Our world-class amenities and holistic spa approaches are designed to rejuvenate your body, mind, and spirit. Every detail is human-crafted for unparalleled luxury.
            </motion.p>
            <motion.button variants={itemVariants} className="uppercase tracking-widest text-xs font-semibold border-b border-resort-olive pb-1 hover:text-resort-gold hover:border-resort-gold transition-colors">
              Read our story
            </motion.button>
          </div>

          {/* Asymmetric Image Grid */}
          <div className="lg:col-span-6 flex flex-col md:flex-row gap-6 relative">
            <motion.div variants={itemVariants} className="md:w-1/2 md:-mt-16 transform translate-y-0 relative z-10">
              <div className="aspect-[3/4] w-full overflow-hidden shadow-2xl bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop" 
                  alt="Spa Massage" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="md:w-1/2 md:mt-32 transform translate-y-0 relative z-10">
              <div className="aspect-[3/4] w-full overflow-hidden shadow-2xl bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000&auto=format&fit=crop" 
                  alt="Resort Pool" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </motion.div>

            {/* Decorative Element */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-resort-gold/5 rounded-full blur-[100px] z-0 pointer-events-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
