import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const PACKAGES = [
  {
    id: 1,
    title: 'Weekend Escape',
    description: 'Two nights in a luxury suite with daily spa access and complimentary breakfast.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Couples Retreat',
    description: 'Romantic stay including welcome champagne, couples massage, and a private dinner.',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Wellness Journey',
    description: 'A full holistic experience with daily yoga, meditation, and detoxifying rituals.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Detox Ritual',
    description: 'Rejuvenate your body and clear your mind with our intense 3-day detox program.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Yoga Retreat',
    description: 'Immersive guided sessions focused on mindfulness, flexibility, and finding your inner peace.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Gourmet Escape',
    description: 'Experience fine dining with a Michelin-star chef, wine tasting, and a culinary workshop.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop',
  }
];

export default function PackagesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (scrollRef.current) {
      setWidth(scrollRef.current.scrollWidth - scrollRef.current.offsetWidth);
    }
  }, []);

  return (
    <section className="w-full bg-resort-charcoal text-resort-sand py-24 md:py-40 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center mb-20">
        <span className="text-resort-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
          Curated For You
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-white">
          Stay Packages
        </h2>
      </div>

      {/* Draggable Carousel */}
      <div className="pl-6 md:pl-12 cursor-grab active:cursor-grabbing">
        <motion.div 
          ref={scrollRef} 
          className="overflow-hidden"
        >
          <motion.div 
            drag="x" 
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-8 w-max pr-6 md:pr-12"
          >
            {PACKAGES.map((pkg, i) => (
              <motion.div 
                key={pkg.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="w-[85vw] md:w-[45vw] lg:w-[30vw] xl:w-[25vw] group relative overflow-hidden aspect-[3/4] shrink-0"
              >
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 pointer-events-none"
                  draggable={false}
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

                {/* Glassmorphism content on hover */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 pointer-events-none">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-end h-full">
                    <h3 className="text-3xl font-serif mb-3 text-white">{pkg.title}</h3>
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                      <p className="text-resort-cream/80 text-sm leading-relaxed mb-6">
                        {pkg.description}
                      </p>
                      <button className="uppercase tracking-widest text-xs border border-white px-6 py-3 hover:bg-white hover:text-resort-charcoal transition-colors backdrop-blur-sm bg-white/10 pointer-events-auto">
                        View details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
