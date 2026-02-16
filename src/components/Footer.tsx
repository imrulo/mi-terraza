'use client';

import { Instagram, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

// Simple TikTok Icon component
const TikTok = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[var(--color-cuba-night)] text-[var(--color-cuba-light)] py-20 border-t border-[var(--color-cuba-gold)]/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-4xl font-script font-bold mb-6 text-[var(--color-cuba-gold)]">Mi Terraza</h3>
            <p className="text-[var(--color-cuba-light)] mb-8 leading-relaxed font-light opacity-80">
              El auténtico rincón de Cuba en Belgrado. <br />
              Comida, música y arte frente al río.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[var(--color-cuba-red)] transition-all transform hover:scale-110 border border-white/10"
              >
                <Instagram size={24} />
              </Link>
              <Link 
                href="#" 
                className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[var(--color-cuba-red)] transition-all transform hover:scale-110 border border-white/10"
              >
                <TikTok className="w-6 h-6" />
              </Link>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6 border-b border-[var(--color-cuba-gold)]/30 pb-4 inline-block font-serif text-[var(--color-cuba-gold)]">Ubicación y Horario</h3>
            <div className="flex items-start text-[var(--color-cuba-light)]/80">
              <MapPin className="mr-3 flex-shrink-0 text-[var(--color-cuba-red)]" />
              <p>
                Magistraski trg 10, Zemun<br />
                Belgrade
              </p>
            </div>
            <div className="flex items-start text-[var(--color-cuba-light)]/80">
              <Clock className="mr-3 flex-shrink-0 text-[var(--color-cuba-red)]" />
              <p>
                Lunes - Domingo:<br />
                09:00 - 02:00
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 border-b border-[var(--color-cuba-gold)]/30 pb-4 inline-block font-serif text-[var(--color-cuba-gold)]">Reservas</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Nombre" 
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[var(--color-cuba-light)] placeholder-white/30 focus:outline-none focus:border-[var(--color-cuba-gold)] focus:bg-white/10 transition-colors font-light"
              />
              <input 
                type="tel" 
                placeholder="Teléfono" 
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-[var(--color-cuba-light)] placeholder-white/30 focus:outline-none focus:border-[var(--color-cuba-gold)] focus:bg-white/10 transition-colors font-light"
              />
              <button 
                type="submit" 
                className="w-full bg-[var(--color-cuba-red)] text-white font-bold py-3 rounded-sm hover:bg-[#b03a2e] transition-colors shadow-lg hover:shadow-red-900/20 uppercase tracking-widest font-serif"
              >
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-[var(--color-cuba-light)]/50 text-sm flex flex-col md:flex-row justify-between items-center font-light">
          <p>&copy; 2026 Mi Terraza. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">
            Diseñado con sabor cubano 🇨🇺 por <a href="https://wa.link/6difl3" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-cuba-gold)] transition-colors">imrulo.eth</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
