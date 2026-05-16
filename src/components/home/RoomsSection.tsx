import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const ACCOMMODATIONS = [
  {
    id: 'rooms',
    title: 'Rooms',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1600&auto=format&fit=crop',
    link: '/rooms'
  },
  {
    id: 'suites',
    title: 'Suites',
    image: 'https://images.unsplash.com/photo-1549294413-26f195200c16?q=80&w=1600&auto=format&fit=crop',
    link: '/rooms'
  },
  {
    id: 'villas',
    title: 'Villas',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop',
    link: '/rooms'
  }
];

export default function RoomsSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="w-full relative min-h-[80vh] overflow-hidden flex flex-col pt-32 pb-24 bg-resort-sand transition-colors duration-1000">
      
      {/* Background Image that changes on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <img 
              src={ACCOMMODATIONS.find(a => a.id === hovered)?.image}
              alt="Accommodation Background"
              className="w-full h-full object-cover object-center"
            />
            {/* Elegant dark overlay so white text POPS */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 relative z-10 text-center mb-16">
        <span className={`uppercase tracking-widest text-xs font-semibold transition-colors duration-500 ${hovered ? 'text-white/80' : 'text-resort-olive'}`}>
          Our Sanctuaries
        </span>
      </div>

      <div className="flex-grow flex flex-col md:flex-row w-full max-w-7xl mx-auto relative z-10 px-6 gap-8 md:gap-16">
        {ACCOMMODATIONS.map((item) => (
          <div 
            key={item.id}
            className="flex-1 relative flex items-center justify-center group cursor-pointer"
            onMouseEnter={() => setHovered(item.id)}
            onMouseLeave={() => setHovered(null)}
            onTouchStart={() => setHovered(item.id)}
          >
            <Link to={item.link} className="relative z-10 block w-full text-center py-12 md:py-24">
              <h2 
                className={`text-5xl md:text-7xl lg:text-8xl xl:text-[9rem] font-serif transition-all duration-700 ${
                  hovered === item.id 
                    ? 'text-white translate-y-0 scale-[1.05] drop-shadow-2xl' 
                    : hovered 
                      ? 'text-white/20 blur-[2px] scale-95' 
                      : 'text-resort-charcoal/80'
                }`}
              >
                {item.title}
              </h2>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
