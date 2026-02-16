'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source src="https://res.cloudinary.com/dhedmpc0f/video/upload/v1771263803/SaveInsta.to_AQPyQGex4lZ0X74jfNw37Ig6OWXftplUSIt4b_IxZsGtOhn06AKdSqENsnSqr5dzpgxxKEtvGePY8etMu4h4NKc0_b8a3z3.mp4" type="video/mp4" />
        </video>
        {/* Cinematic Gradient Overlay - Strengthened for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 text-white max-w-5xl mx-auto flex flex-col items-center justify-center h-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-lg md:text-2xl font-serif italic mb-6 text-[var(--color-cuba-gold)] tracking-[0.3em] uppercase drop-shadow-md">
            Zemun, Belgrado
          </h2>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-7xl md:text-[10rem] font-bold mb-8 font-serif leading-[0.9] drop-shadow-2xl text-[var(--color-cuba-light)]"
        >
          CUBA<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-cuba-gold)] to-[var(--color-havana-sand)] drop-shadow-lg">VIVE</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xl md:text-3xl mb-16 font-light max-w-3xl mx-auto leading-relaxed text-[var(--color-cuba-light)] drop-shadow-md"
        >
          La única experiencia auténtica a orillas del Danubio. <br/>
          <span className="font-serif italic text-[var(--color-cuba-gold)]">Música. Sabor. Legado.</span>
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-8 w-full justify-center"
        >
          <a 
            href="#contacto" 
            className="group relative px-12 py-5 bg-[var(--color-cuba-red)] text-white font-serif font-bold text-xl tracking-wide hover:bg-[#b03a2e] transition-all shadow-2xl hover:shadow-[var(--color-cuba-red)]/50 overflow-hidden border border-white/10"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              RESERVAR MESA <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
            </span>
          </a>
          <a 
            href="#menu" 
            className="px-12 py-5 bg-black/40 backdrop-blur-md border border-[var(--color-cuba-gold)]/30 text-[var(--color-cuba-light)] font-serif font-bold text-xl tracking-wide hover:bg-black/60 hover:border-[var(--color-cuba-gold)] transition-all"
          >
            EXPLORAR MENÚ
          </a>
        </motion.div>
      </div>
    </section>
  );
}
