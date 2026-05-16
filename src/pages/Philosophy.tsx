import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Philosophy() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Carousel Scroll Logic
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"]
  });
  
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  return (
    <div className="w-full bg-resort-sand pt-32 pb-20">
      {/* Hero */}
      <section className="h-[40vh] md:h-[50vh] flex flex-col items-center justify-center text-center px-6 relative border-b border-resort-charcoal/5">
         <motion.span 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-resort-gold uppercase tracking-[0.2em] text-xs mb-4 font-medium"
         >
           Our Story
         </motion.span>
         <motion.h1 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="text-4xl md:text-5xl lg:text-6xl font-serif text-resort-charcoal relative z-10"
         >
           Our Philosophy
         </motion.h1>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[30vw] md:h-[30vw] bg-resort-gold/5 rounded-full blur-3xl -z-0" />
      </section>

      {/* Section 1: Scroll Carousel / Mobile Stack */}
      <section ref={scrollRef} className="h-auto md:h-[200vh] relative w-full mb-12">
        <div className="md:sticky top-0 h-auto md:h-screen flex flex-col justify-center overflow-hidden bg-resort-charcoal py-20 px-6 md:px-0">
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-resort-olive/20 to-resort-charcoal" />
          
          <div className="relative z-10 mb-8 md:px-[15vw]">
            <h2 className="text-3xl md:text-4xl font-serif text-resort-sand">The Journey</h2>
            <p className="text-resort-sand/60 mt-2 max-w-sm text-sm">Explore the pillars of our wellness sanctuary.</p>
          </div>

          <motion.div 
            style={{ x: typeof window !== 'undefined' && window.innerWidth > 768 ? xTransform : '0%' }} 
            className="flex flex-col md:flex-row gap-8 md:gap-8 md:px-[15vw] z-10 w-full md:w-[500vw] lg:w-[320vw] xl:w-[260vw]"
          >
             {[ 
               { title: "Tranquility", img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop", text: "Finding peace in every moment." },
               { title: "Purity", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop", text: "Embracing natural elements and wellness." },
               { title: "Harmony", img: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop", text: "Balancing the mind, body, and spirit." },
               { title: "Awakening", img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop", text: "Revitalize your inner energy." },
               { title: "Serenity", img: "https://images.unsplash.com/photo-1596178056326-0e1ca28bb678?q=80&w=800&auto=format&fit=crop", text: "Deep relaxation through holistic touch." },
               { title: "Renewal", img: "https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=800&auto=format&fit=crop", text: "A fresh start for the soul." },
             ].map((item, i) => (
                <div key={i} className="w-full md:w-[75vw] lg:w-[45vw] xl:w-[35vw] flex-shrink-0 relative group perspective-1000">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] transform transition-transform duration-700 group-hover:scale-[1.02]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/30 transition-colors duration-500 z-10" />
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-20">
                      <h3 className="text-2xl md:text-3xl font-serif text-white mb-2 text-shadow-md">{item.title}</h3>
                      <p className="text-white/80 text-sm uppercase tracking-wider font-medium">{item.text}</p>
                    </div>
                  </div>
                </div>
             ))}
          </motion.div>
        </div>
      </section>

      {/* Guest Testimonials - Boxed Clean Layout */}
      <section className="py-16 md:py-24 px-6 border-b border-resort-charcoal/5">
        <div className="max-w-[800px] mx-auto bg-white rounded-2xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] p-8 md:p-12 border border-resort-gold/5 max-h-min">
          <div className="flex flex-col items-center text-center mb-10">
            <span className="text-resort-gold uppercase tracking-widest text-xs mb-2 block font-semibold">Voices of Serenity</span>
            <h2 className="text-3xl md:text-4xl font-serif text-resort-charcoal">Guest Experiences</h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="w-48 h-48 md:w-56 md:h-56 relative aspect-square rounded-full overflow-hidden shadow-lg flex-shrink-0">
               <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop" alt="Testimonial" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/5" />
             </div>
             <div className="w-full flex flex-col justify-center text-center md:text-left">
               <div className="text-resort-gold text-4xl font-serif leading-none mb-4">"</div>
               <p className="text-lg text-resort-charcoal/80 leading-relaxed font-serif italic mb-6">
                 The attention to detail and innovative treatments perfectly transformed my understanding of wellness. This sanctuary is exactly what my mind and body needed.
               </p>
               <div className="flex flex-col">
                 <span className="font-semibold text-base text-resort-charcoal">Sarah Chen</span>
                 <span className="text-resort-charcoal/50 uppercase tracking-wider text-[10px] mt-1">Design Director</span>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Section 2: Powerful Design - Clean Boxed Layout */}
      <section className="py-20 px-6 md:px-12 max-w-[900px] mx-auto relative border-b border-resort-charcoal/5">
         <div className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-3xl p-8 shadow-xl border border-resort-gold/10">
            <div className="w-full md:w-1/2 relative z-10">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-3xl md:text-5xl font-serif leading-tight text-resort-charcoal"
              >
                The <span className="text-resort-gold italic">Essence</span> of Luxury
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 1 }}
                className="mt-6 text-sm md:text-base text-resort-charcoal/70 max-w-sm leading-relaxed"
              >
                We believe that true luxury lies in the unseen details. Every texture, every sound, and every scent is meticulously curated to transport you to a state of absolute serenity.
              </motion.p>
            </div>
            
            <div className="w-full md:w-1/2 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="aspect-[4/3] w-full max-w-sm rounded-[1.5rem] overflow-hidden relative shadow-md"
              >
                <div className="absolute inset-0 bg-black/5 z-10" />
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop" alt="Essence" className="w-full h-full object-cover scale-105" />
              </motion.div>
            </div>
         </div>
      </section>

      {/* Section 3: Elements Grid - Floating & Hover Effects */}
      <section className="py-24 bg-resort-cream px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-resort-sand skew-x-[20deg] translate-x-1/2 -z-0" />
        
        <div className="max-w-[900px] mx-auto relative z-10">
          <div className="text-center mb-16 md:mb-24">
             <span className="text-resort-gold uppercase tracking-widest text-xs mb-3 block font-semibold">The Foundation</span>
             <h2 className="text-4xl md:text-5xl font-serif text-resort-charcoal">Rooted in Nature</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 gap-y-20">
             {[
               { name: "Water", desc: "Purification and fluid energy.", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop" },
               { name: "Earth", desc: "Grounding and deep connection.", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop" }
             ].map((el, i) => (
                <motion.div 
                  key={el.name}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.2, duration: 1, ease: "easeOut" }}
                  className="relative group"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-lg relative preserve-3d">
                    <img src={el.img} alt={el.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700" />
                  </div>
                  
                  {/* Floating Box Effect */}
                  <div className="absolute -bottom-8 left-6 md:-left-8 bg-white/95 backdrop-blur-xl p-6 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.05)] rounded-xl z-20 min-w-[220px] transform transition-all duration-400 group-hover:-translate-y-4 group-hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] border border-resort-gold/10">
                     <h3 className="text-2xl font-serif text-resort-charcoal mb-2">{el.name}</h3>
                     <div className="w-8 h-px bg-resort-gold mb-3" />
                     <p className="text-resort-charcoal/60 uppercase tracking-widest text-[10px] font-semibold">{el.desc}</p>
                  </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
