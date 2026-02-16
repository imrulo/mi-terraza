'use client';

import { motion } from 'framer-motion';
import { Sparkles, Music2, Flame } from 'lucide-react';

export default function Music() {
  const vibes = [
    {
      Icon: Sparkles,
      title: "Mañanas de Trova",
      desc: "El café sabe mejor con un bolero de fondo. Un ambiente íntimo para desconectar del ruido urbano."
    },
    {
      Icon: Music2,
      title: "Tardes de Son",
      desc: "Cuando el sol baja, sube el ritmo. La época dorada de la música cubana cobra vida en nuestra terraza."
    },
    {
      Icon: Flame,
      title: "Noches de Fuego",
      desc: "La energía se desborda. Timba, movimiento y la verdadera fiesta caribeña hasta que el cuerpo aguante."
    }
  ];

  return (
    <section id="musica" className="py-32 bg-[var(--color-havana-blue)] text-[var(--color-havana-cream)] relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
      
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"
      ></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-6 font-serif text-[var(--color-havana-gold)]"
          >
            La Banda Sonora
          </motion.h2>
          <p className="text-xl md:text-2xl text-[#E8E4D9] font-light tracking-wide max-w-3xl mx-auto opacity-90">
            No ponemos música, curamos momentos. Una selección auditiva que viaja desde la nostalgia de los 50 hasta la euforia actual.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {vibes.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="bg-[var(--color-havana-dark)]/30 p-10 backdrop-blur-md border border-[var(--color-havana-gold)]/10 hover:border-[var(--color-havana-gold)] transition-all duration-500 hover:transform hover:-translate-y-2"
            >
              <div className="mb-8 w-20 h-20 rounded-full bg-[var(--color-havana-gold)]/10 flex items-center justify-center text-[var(--color-havana-gold)]">
                <item.Icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="text-3xl font-bold mb-4 font-serif text-[var(--color-havana-gold)]">{item.title}</h3>
              <p className="text-[#E8E4D9] leading-relaxed text-lg font-light opacity-80">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
