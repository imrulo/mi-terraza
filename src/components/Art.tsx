'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Maximize2 } from 'lucide-react';
import Link from 'next/link';

export default function Art() {
  return (
    <section id="arte" className="py-32 bg-[var(--color-cuba-teal)] overflow-hidden relative">
      <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-[var(--color-cuba-gold)] mb-6"
          >
            Galería Viva
          </motion.h2>
          <p className="text-xl md:text-2xl text-[var(--color-cuba-light)] font-light max-w-3xl mx-auto opacity-90">
            Piezas únicas traídas directamente de estudios en La Habana. 
            <span className="italic font-serif block mt-2 text-[var(--color-cuba-gold)]">No es decoración, es patrimonio.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, rotate: -2 }}
            whileInView={{ opacity: 1, rotate: 1 }}
            transition={{ duration: 1 }}
            className="order-2 md:order-1 relative"
          >
            {/* Background Frame Element */}
            <div className="absolute inset-0 border-2 border-[var(--color-cuba-gold)] translate-x-4 translate-y-4 opacity-30"></div>
            
            {/* Gallery Grid */}
            <div className="grid grid-cols-2 gap-4 bg-[var(--color-cuba-night)] p-4 shadow-2xl relative z-10 border border-[var(--color-cuba-gold)]/10">
              
              {/* Art Piece 1: The Portrait */}
              <div className="relative group w-full h-80 overflow-hidden cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1528642474498-1af0c17fd8c3?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 filter sepia-[0.3] contrast-110" 
                  alt="Retrato Habanero"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-cuba-gold)] font-serif italic text-lg">"La Doña"</p>
                    <Maximize2 className="text-white mx-auto mt-2 opacity-80" size={20} />
                  </div>
                </div>
              </div>

              {/* Art Piece 2: The Street Scene */}
              <div className="relative group w-full h-80 mt-12 overflow-hidden cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 filter saturate-120 contrast-110" 
                  alt="Calles de La Habana Vieja"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-cuba-gold)] font-serif italic text-lg">"Malecón Clásico"</p>
                    <Maximize2 className="text-white mx-auto mt-2 opacity-80" size={20} />
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 space-y-10"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold font-serif text-white border-l-4 border-[var(--color-cuba-red)] pl-6">
                Colección "Alma Caribeña"
              </h3>
              <p className="text-[var(--color-cuba-light)] leading-relaxed text-lg font-light pl-6 border-l border-white/10 opacity-80">
                Cada cuadro en nuestras paredes cuenta una historia de la isla. 
                Seleccionados personalmente para traer la luz y el color del trópico a Belgrado.
                <br /><br />
                Obras originales que capturan la esencia del tiempo detenido, disponibles para quienes deseen llevarse un pedazo de Cuba a casa.
              </p>
            </div>
            
            <div className="pl-6">
              <Link 
                href="#contacto" 
                className="inline-flex items-center text-[var(--color-cuba-gold)] font-serif font-bold text-xl hover:text-white transition-colors group"
              >
                SOLICITAR CATÁLOGO PRIVADO
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
