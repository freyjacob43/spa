import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function Contact() {
  // 3D Card logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    // Disable 3D tilt on small screens for better UX
    if (window.innerWidth < 1024) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="w-full min-h-screen bg-resort-sand pt-32 pb-20 relative overflow-hidden flex flex-col justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-resort-olive/5 via-resort-sand to-resort-sand -z-10" />

      <div className="max-w-[1200px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: 3D Presentation Card */}
        <div className="w-full flex-col flex items-center relative perspective-1000">
          <motion.div
             onMouseMove={handleMouseMove}
             onMouseLeave={handleMouseLeave}
             style={{ 
               rotateY, 
               rotateX, 
               transformStyle: "preserve-3d" 
             }}
             className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2rem] bg-resort-charcoal shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] group overflow-hidden border border-resort-gold/20"
          >
            {/* Background Picture with Overlay */}
            <div className="absolute inset-0 z-0">
               <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop" alt="Spa Resort" className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000" />
               <div className="absolute inset-0 bg-gradient-to-t from-resort-charcoal via-resort-charcoal/80 to-transparent" />
            </div>

            {/* Internal Glare / Highlights */}
            <div className="absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            {/* 3D Elevated Content */}
            <div className="relative z-20 w-full h-full flex flex-col justify-between p-8 md:p-10 preserve-3d">
              
              {/* Top Row - Title & Stars */}
              <div style={{ transform: "translateZ(40px)" }} className="flex flex-col gap-2 transition-transform duration-300">
                <div className="flex gap-1 mb-2">
                   {[...Array(5)].map((_, i) => (
                     <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-resort-gold" viewBox="0 0 20 20" fill="currentColor">
                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                     </svg>
                   ))}
                </div>
                <h2 className="text-3xl font-serif text-white leading-tight">Kaskady<br/>Wellness & Spa</h2>
                <p className="text-resort-gold uppercase tracking-[0.2em] text-[10px] font-bold">Premium Sanctuary</p>
              </div>

              {/* Bottom Row - Contact Details */}
              <div style={{ transform: "translateZ(60px)" }} className="flex flex-col gap-5 text-resort-sand/90 text-sm border-t border-resort-sand/20 pt-6 transition-transform duration-300 bg-resort-charcoal/40 backdrop-blur-sm -mx-4 px-4 rounded-xl pb-2">
                 <div className="flex justify-between items-center group/item hover:text-resort-gold transition-colors">
                   <span className="uppercase tracking-widest text-[10px] opacity-60">Location</span>
                   <span className="text-right">Tulum Coast, MX</span>
                 </div>
                 <div className="flex justify-between items-center group/item hover:text-resort-gold transition-colors">
                   <span className="uppercase tracking-widest text-[10px] opacity-60">Phone</span>
                   <span className="text-right">+1 (800) 123 4567</span>
                 </div>
                 <div className="flex justify-between items-center group/item hover:text-resort-gold transition-colors">
                   <span className="uppercase tracking-widest text-[10px] opacity-60">Direct</span>
                   <span className="text-right">escape@kaskady.com</span>
                 </div>
              </div>

            </div>
          </motion.div>
          
          {/* Subtle ground shadow for realistic 3D floating look */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] max-w-[300px] h-10 bg-black/30 blur-2xl rounded-[100%] pointer-events-none" />
        </div>

        {/* Right Side: Contact Form & WhatsApp */}
        <div className="w-full">
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-resort-gold/10"
          >
             <div className="mb-10">
               <span className="text-resort-gold uppercase tracking-widest text-xs mb-2 block font-semibold">Reserve Your Experience</span>
               <h2 className="text-4xl font-serif text-resort-charcoal">Send an Inquiry</h2>
             </div>

             <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                     <label className="text-xs uppercase tracking-widest text-resort-charcoal/60 font-medium">First Name</label>
                     <input type="text" className="w-full bg-resort-sand/30 border border-resort-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-resort-gold focus:bg-white transition-colors" placeholder="Jane" />
                   </div>
                   <div className="flex flex-col gap-2">
                     <label className="text-xs uppercase tracking-widest text-resort-charcoal/60 font-medium">Last Name</label>
                     <input type="text" className="w-full bg-resort-sand/30 border border-resort-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-resort-gold focus:bg-white transition-colors" placeholder="Doe" />
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-resort-charcoal/60 font-medium">Email Address</label>
                  <input type="email" className="w-full bg-resort-sand/30 border border-resort-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-resort-gold focus:bg-white transition-colors" placeholder="jane@example.com" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-resort-charcoal/60 font-medium">Your Message</label>
                  <textarea rows={4} className="w-full bg-resort-sand/30 border border-resort-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-resort-gold focus:bg-white transition-colors resize-none" placeholder="I would like to inquire about..."></textarea>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                   <button type="submit" className="bg-resort-charcoal text-resort-sand px-8 py-3 rounded-lg uppercase tracking-widest text-xs font-semibold hover:bg-resort-gold transition-colors">
                     Submit Request
                   </button>
                   
                   {/* WhatsApp Custom Button Uiverse Clone */}
                   <button type="button" onClick={() => window.open('https://api.whatsapp.com/send?phone=1234567890')} className="flex items-center justify-start w-[45px] h-[45px] border-none rounded-full cursor-pointer relative overflow-hidden transition-all duration-300 shadow-[2px_2px_10px_rgba(0,0,0,0.199)] bg-[#00d757] hover:w-[150px] hover:rounded-[40px] group active:translate-x-[2px] active:translate-y-[2px]">
                      <div className="w-full flex items-center justify-center transition-all duration-300 group-hover:w-[30%] group-hover:pl-2.5">
                        <svg className="w-[25px]" viewBox="0 0 16 16">
                          <path fill="white" d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
                        </svg>
                      </div>
                      <div className="absolute right-0 w-0 opacity-0 text-white text-[1.2rem] font-semibold transition-all duration-300 group-hover:opacity-100 group-hover:w-[70%] group-hover:pr-2">
                        WhatsApp
                      </div>
                   </button>
                </div>
             </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
