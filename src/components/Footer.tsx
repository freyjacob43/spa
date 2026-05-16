import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-resort-charcoal text-resort-sand pt-32 pb-12 overflow-hidden min-h-[600px] flex flex-col justify-between items-center">
      {/* Beautiful Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2560&auto=format&fit=crop" 
          alt="Luxury Footer Background" 
          className="w-full h-full object-cover opacity-20 object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-resort-charcoal/80 via-resort-charcoal/90 to-resort-charcoal/70 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 mb-24 items-start">
          
          <div className="md:col-span-6 lg:col-span-5">
            <h2 className="text-5xl md:text-7xl font-serif mb-6 text-white tracking-tight">Kaskady</h2>
            <p className="text-resort-cream/70 text-lg leading-relaxed max-w-md">
              A sanctuary of elegance and serenity. Experience unparalleled luxury at our world-class spa resort, designed to human perfection.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-start-8">
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-8 text-resort-gold">Navigation</h3>
            <ul className="space-y-4 text-sm uppercase tracking-widest">
              <li><Link to="/" className="text-resort-cream/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="text-resort-cream/80 hover:text-white transition-colors">Rooms & Villas</Link></li>
              <li><Link to="/packages" className="text-resort-cream/80 hover:text-white transition-colors">Stay Packages</Link></li>
              <li><Link to="/contact" className="text-resort-cream/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-widest font-semibold mb-8 text-resort-gold">Contact Us</h3>
            <ul className="space-y-4 text-resort-cream/80 font-light">
              <li className="hover:text-white transition-colors cursor-pointer">123 Luxury Lane, Paradise Island</li>
              <li className="hover:text-white transition-colors cursor-pointer">reservations@kaskady.com</li>
              <li className="hover:text-white transition-colors cursor-pointer">+1 (800) 555-0199</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="border-t border-resort-sand/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest uppercase text-resort-cream/60">
          <p>© {new Date().getFullYear()} Resort Kaskady. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-white transition-colors">Instagram</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
