import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Our Philosophy', path: '/philosophy' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-resort-sand/80 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="text-2xl tracking-widest font-serif uppercase">
          Kaskady
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm uppercase tracking-widest transition-colors hover:text-resort-gold',
                location.pathname === link.path ? 'text-resort-gold' : ''
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/services"
            className="ml-4 px-6 py-3 border border-current hover:bg-resort-charcoal hover:text-resort-sand transition-all duration-300 text-sm uppercase tracking-widest"
          >
            Book Now
          </Link>
        </nav>
        <button
          className="md:hidden z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-white z-40 flex flex-col p-10 pt-32"
          >
            {/* Background Texture or Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-resort-gold/5 via-white to-white -z-10" />
            
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "text-4xl sm:text-5xl font-serif uppercase tracking-tighter transition-all hover:text-resort-gold hover:pl-4",
                      location.pathname === link.path ? "text-resort-gold" : "text-resort-charcoal"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="pt-6"
              >
                <Link
                  to="/services"
                  className="inline-block bg-resort-charcoal text-resort-sand px-10 py-5 uppercase tracking-[0.2em] text-xs font-semibold rounded-full shadow-lg hover:bg-resort-gold transition-colors"
                >
                  Book Your Experience
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Footer Info */}
            <div className="mt-auto pt-10 border-t border-resort-charcoal/10 flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col gap-1"
              >
                <span className="text-[10px] uppercase tracking-widest text-resort-charcoal/40 font-bold">Location</span>
                <span className="text-sm text-resort-charcoal/80">Tulum Coast, Riviera Maya, Mexico</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col gap-1"
              >
                <span className="text-[10px] uppercase tracking-widest text-resort-charcoal/40 font-bold">Contact</span>
                <span className="text-sm text-resort-charcoal/80">escape@kaskady.com | +1 (800) 123 4567</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
