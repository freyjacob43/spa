import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="w-full bg-resort-sand pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000&auto=format&fit=crop" alt="Services Hero" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="text-center z-10"
        >
          <span className="text-resort-gold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-4 block font-semibold text-shadow-md">Curated Elegance</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight drop-shadow-xl">
            Our Services
          </h1>
        </motion.div>
      </section>

      {/* Section 1: Spa & Wellness - Clean Boxed Layout */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1000px] mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-3xl p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-resort-gold/10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full md:w-5/12 relative flex justify-center"
          >
            <div className="aspect-square w-full max-w-[320px] overflow-hidden rounded-[2rem] relative shadow-lg">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop" 
                alt="Luxury Spa" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/5 pointer-events-none" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-7/12 flex flex-col justify-center text-center md:text-left"
          >
            <span className="text-resort-gold uppercase tracking-widest text-[10px] sm:text-xs mb-4 font-semibold">01 — Rejuvenation</span>
            <h2 className="text-3xl md:text-4xl font-serif mb-6 text-resort-charcoal">Wellness & Spa</h2>
            <p className="text-resort-charcoal/70 leading-relaxed text-sm lg:text-base max-w-sm mx-auto md:mx-0">
              Immerse yourself in unparalleled tranquility at our world-class spa facilities. 
              We offer bespoke treatments combining ancient healing traditions with modern therapeutic techniques, 
              designed to revitalize both body and mind in an oasis of pure elegance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Fine Dining - Cinematic Dark Mode with Magic Floating */}
      <section className="py-24 bg-resort-charcoal text-resort-sand relative overflow-hidden">
        {/* Floating magic elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
             animate={{ y: [0, -40, 0], opacity: [0.3, 0.6, 0.3] }}
             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-20 left-20 w-16 h-16 md:w-32 md:h-32 bg-resort-gold/10 rounded-full blur-[40px]"
          />
          <motion.div
             animate={{ y: [0, 50, 0], opacity: [0.2, 0.5, 0.2] }}
             transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
             className="absolute bottom-20 right-20 w-32 h-32 md:w-64 md:h-64 bg-white/5 rounded-full blur-[60px]"
          />
        </div>

        <div className="container mx-auto px-6 md:px-12 flex flex-col items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center max-w-2xl mb-16"
          >
             <span className="text-resort-gold uppercase tracking-widest text-xs mb-4 block font-semibold">02 — Gastronomy</span>
             <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif title-serif mb-6 drop-shadow-lg">Culinary Masterpieces</h2>
             <p className="text-resort-sand/70 text-xs sm:text-sm md:text-base leading-relaxed">
               Embark on a gastronomic journey curated by our Michelin-starred executive chefs. 
               Experience a symphony of flavors utilizing locally sourced, seasonal ingredients presented with theatrical flair.
             </p>
          </motion.div>
          
          <div className="w-full max-w-[1000px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "The Signature", img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop" },
              { title: "Private Cellar", img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=800&auto=format&fit=crop" },
              { title: "Ocean Dining", img: "https://images.unsplash.com/photo-1533759413974-9e15f3b745ac?q=80&w=800&auto=format&fit=crop" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                animate={{ y: [0, index % 2 === 0 ? -10 : 10, 0] }}
                transition={{ 
                   opacity: { duration: 0.8, delay: index * 0.2 },
                   y: { duration: 6 + index, repeat: Infinity, ease: "easeInOut" }
                }}
                className="group relative aspect-square md:aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer shadow-[0_20px_40px_-5px_rgba(0,0,0,0.5)] border border-resort-sand/5"
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700 z-10" />
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                
                {/* Magical Animated Text Overlay */}
                <div className="absolute inset-0 p-8 z-20 flex items-center justify-center">
                  <h3 className="text-2xl lg:text-3xl font-serif text-white opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 drop-shadow-[0_5px_10px_rgba(0,0,0,0.8)] text-center mix-blend-overlay">
                    {item.title}
                  </h3>
                  {/* Distinct text that floats above */}
                  <h3 className="absolute text-2xl lg:text-3xl font-serif text-white opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-110 transition-all duration-500 drop-shadow-2xl text-center">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Signature Spa Treatments - 3D Cards Flow */}
      <section className="py-24 md:py-40 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden">
        <div className="flex flex-col mb-16 md:mb-24 items-center text-center">
          <span className="text-resort-gold uppercase tracking-widest text-xs mb-4">03 — Signature</span>
          <h2 className="text-4xl md:text-6xl font-serif text-resort-charcoal max-w-2xl">Spa Treatments</h2>
          <p className="text-resort-charcoal/70 mt-6 max-w-xl text-lg">
            Elevate your senses with our selection of world-class therapies, designed to bring harmony to your body and mind in absolute luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 justify-center" style={{ perspective: '1200px' }}>
          {[
            { title: 'Signature Hot Stone', price: '$250', duration: '90 Min', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop' },
            { title: 'Aromatherapy Facial', price: '$180', duration: '60 Min', img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop' },
            { title: 'Deep Tissue Massage', price: '$220', duration: '90 Min', img: 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=1000&auto=format&fit=crop' },
            { title: 'Holistic Body Wrap', price: '$200', duration: '75 Min', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1000&auto=format&fit=crop' },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, translateZ: -100 }}
              whileInView={{ opacity: 1, y: 0, translateZ: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              whileHover={{ 
                scale: 1.05, 
                y: -15,
                rotateY: idx % 2 === 0 ? 5 : -5,
                rotateX: 5,
                boxShadow: '0 30px 60px -12px rgba(0,0,0,0.3)' 
              }}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-white group cursor-pointer transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/40 transition-colors duration-500 z-10" />
              <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end text-white" style={{ transform: 'translateZ(30px)' }}>
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                 >
                   <div className="flex justify-between items-end mb-4 gap-4">
                     <h3 className="font-serif text-2xl md:text-3xl leading-tight text-shadow-sm">{service.title}</h3>
                     <span className="text-resort-gold font-medium text-xl bg-black/30 backdrop-blur-md px-4 py-2 rounded-2xl whitespace-nowrap shadow-xl border border-white/10">{service.price}</span>
                   </div>
                   <p className="text-white/80 text-sm tracking-widest uppercase border-t border-white/20 pt-5 mt-2 flex justify-between items-center group-hover:text-white transition-colors">
                     <span>Duration</span>
                     <span className="font-semibold text-resort-gold">{service.duration}</span>
                   </p>
                 </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
