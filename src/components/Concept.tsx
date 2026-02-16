'use client';

import { motion } from 'framer-motion';
import { Anchor, Users, Star } from 'lucide-react';

export default function Concept() {
  const usp = [
    {
      icon: Anchor,
      title: "El Puerto de La Habana en Zemun",
      text: "Un oasis caribeño a orillas del Danubio. La brisa se siente diferente aquí."
    },
    {
      icon: Star,
      title: "Identidad, No Imitación",
      text: "No es decoración temática. Es cultura viva, sabores heredados y hospitalidad genuina."
    },
    {
      icon: Users,
      title: "Comunidad Exclusiva",
      text: "El punto de encuentro para quienes buscan algo real en un mundo de plástico."
    }
  ];

  return (
    <section id="concepto" className="py-32 bg-[var(--color-cuba-warm)] overflow-hidden relative">
      {/* Background with texture */}
      <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-multiply" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/dark-matter.png')" }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-6xl md:text-7xl font-bold font-serif text-[var(--color-cuba-gold)] mb-8 leading-tight">
                Escapa a Cuba <br/>
                <span className="text-[var(--color-cuba-gold)] italic opacity-90">Sin Pasaporte.</span>
              </h2>
              <p className="text-[#E8E4D9] leading-relaxed text-xl md:text-2xl font-light opacity-90">
                En una ciudad llena de opciones, Mi Terraza es el secreto mejor guardado. 
                No vendemos cenas, ofrecemos pertenencia. Un espacio donde el tiempo se detiene 
                y la preocupación se disuelve en el primer sorbo de ron.
              </p>
            </div>

            <div className="space-y-10">
              {usp.map((item, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="mt-1">
                    <div className="w-14 h-14 rounded-full bg-[var(--color-cuba-gold)] flex items-center justify-center text-[var(--color-cuba-warm)] group-hover:bg-[#E8E4D9] transition-colors duration-300">
                      <item.icon size={28} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif text-[var(--color-cuba-gold)] mb-2 group-hover:text-[#E8E4D9] transition-colors duration-300">{item.title}</h3>
                    <p className="text-[#E8E4D9] text-lg leading-relaxed opacity-80">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[800px] w-full rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-cuba-gold)]/20"
          >
            {/* Using a video instead of static image for more life */}
             <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="https://res.cloudinary.com/dhedmpc0f/video/upload/v1771263803/SaveInsta.to_AQPyQGex4lZ0X74jfNw37Ig6OWXftplUSIt4b_IxZsGtOhn06AKdSqENsnSqr5dzpgxxKEtvGePY8etMu4h4NKc0_b8a3z3.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
            
            <div className="absolute bottom-10 left-10 right-10">
              <p className="text-[var(--color-cuba-gold)] font-serif italic text-3xl font-bold leading-tight">
                "El único lugar donde Belgrado suena a Caribe."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
