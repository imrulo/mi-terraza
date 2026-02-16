'use client';

import { motion } from 'framer-motion';

const menuItems = [
  // Entradas y Tapas
  {
    category: "Para Picar & Entradas",
    items: [
      {
        name: "Croquetas Caseras",
        description: "El sabor de la abuela. Cremosas por dentro, crujientes por fuera.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263012/19._Kroketi_yyabqx.jpg",
        price: "450 RSD"
      },
      {
        name: "Tamales en Cazuela",
        description: "Maíz tierno molido con sazón criollo, servido caliente y reconfortante.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263007/4._Tamales_pw9n8v.jpg",
        price: "550 RSD"
      },
      {
        name: "Empanadas Criollas",
        description: "Masa dorada rellena de picadillo o queso, fritas al momento.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262993/20._Empanadas_yn17rt.jpg",
        price: "400 RSD"
      },
      {
        name: "Papas Fritas Caseras",
        description: "Corte clásico, doradas y crujientes.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262996/25._Pomfrit_sugtsv.jpg",
        price: "300 RSD"
      },
      {
        name: "Papas Gajo Rústicas",
        description: "Sazonadas con especias de la casa.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262997/17._Krompirici_rgsxhl.jpg",
        price: "350 RSD"
      },
      {
        name: "Dedos de Pollo",
        description: "Pechuga de pollo empanizada, ideal para compartir.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263006/1._Fingersi___Pollo_Empanizado_n7gjha.jpg",
        price: "600 RSD"
      }
    ]
  },
  // Tablas para Compartir
  {
    category: "Tablas para Compartir",
    items: [
      {
        name: "Tabla Cubana",
        description: "Un recorrido por la isla: masas de cerdo, tostones, yuca y tamal.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263008/3._Daska_Kubano_byss2v.jpg",
        price: "1800 RSD"
      },
      {
        name: "Tabla Mi Terraza",
        description: "La selección del chef: lo mejor de Cuba y los Balcanes en un solo plato.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263008/3._Daska_dol1vb.jpg",
        price: "2100 RSD"
      },
      {
        name: "Tabla Serbia",
        description: "Homenaje a nuestra casa en Belgrado: selección de ahumados y quesos locales.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262998/21._Daska_srbijana_fftdwx.jpg",
        price: "1900 RSD"
      }
    ]
  },
  // Platos Fuertes
  {
    category: "Platos Fuertes",
    items: [
      {
        name: "Vaca Frita",
        description: "Carne de res deshebrada, marinada en naranja agria y ajo, frita hasta quedar crujiente. Un clásico indiscutible.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263005/9._Vaca_Frita_tu5fce.jpg",
        price: "1200 RSD"
      },
      {
        name: "Pan con Lechón",
        description: "El rey de los sándwiches cubanos. Cerdo asado a fuego lento, mojo criollo y piel crujiente.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263002/14._Pan_con_lechon_voot5z.jpg",
        price: "850 RSD"
      },
      {
        name: "Hamburguesa Cubana",
        description: "Carne jugosa con sazón tropical, servida con papas.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263005/7._Burger_eop1jd.jpg",
        price: "950 RSD"
      },
      {
        name: "Filete de Pollo",
        description: "A la plancha, tierno y jugoso, acompañado de guarnición.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263002/12._Pilec%CC%81i_file_iayplo.jpg",
        price: "900 RSD"
      },
      {
        name: "Fajitas de Pollo",
        description: "Tiras de pollo salteadas con pimientos y cebolla, servidas chisporroteando.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263000/13._Fajitas_de_pollo_gcciqy.jpg",
        price: "980 RSD"
      },
      {
        name: "Ćevapi Fusión",
        description: "El clásico de los Balcanes con un toque caribeño secreto.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263004/6._C%CC%81evapi_rzfhlq.jpg",
        price: "850 RSD"
      },
      {
        name: "Club Sandwich",
        description: "Un clásico internacional bien ejecutado, perfecto para cualquier hora.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262993/28._Klub_sendvic_irqalp.jpg",
        price: "750 RSD"
      }
    ]
  },
  // Ensaladas
  {
    category: "Ensaladas Frescas",
    items: [
      {
        name: "Ensalada César",
        description: "Lechuga fresca, crutones, parmesano y nuestro aderezo especial.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262995/24._Cezar_wbbtks.jpg",
        price: "700 RSD"
      },
      {
        name: "Ensalada Šopska",
        description: "Frescura balcánica: tomate, pepino, pimiento y queso blanco rallado.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262999/23._S%CC%8Copska_ishnv7.jpg",
        price: "650 RSD"
      },
      {
        name: "Ensalada de Atún",
        description: "Ligera y nutritiva, con vegetales de temporada.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262992/27._Tuna_salata_iroz6r.jpg",
        price: "750 RSD"
      }
    ]
  },
  // Postres
  {
    category: "Dulce Final",
    items: [
      {
        name: "Flan de la Casa",
        description: "Receta tradicional cubana. Suave, cremoso y bañado en caramelo dorado.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262993/30._Flan_l1g6hx.jpg",
        price: "450 RSD"
      },
      {
        name: "Torrejas en Almíbar",
        description: "Pan dulce empapado en leche y vino, frito y cubierto de almíbar. Pura nostalgia.",
        image: "https://res.cloudinary.com/dhedmpc0f/image/upload/v1771262993/29._Torrejas_domac%CC%81e_euqxga.jpg",
        price: "500 RSD"
      }
    ]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-[var(--color-cuba-night)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-cuba-gold)] opacity-5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-cuba-red)] opacity-5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-[var(--color-cuba-gold)] mb-6"
          >
            Nuestra Carta
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-[var(--color-cuba-light)] max-w-2xl mx-auto font-light opacity-90"
          >
            Sabores que cuentan historias. Desde las calles de La Habana hasta tu mesa en Zemun.
          </motion.p>
          <div className="w-32 h-1 bg-[var(--color-cuba-red)] mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="space-y-24">
          {menuItems.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-serif font-bold text-[var(--color-cuba-green)] mb-10 border-b border-[var(--color-cuba-gold)]/30 pb-2 inline-block"
              >
                {section.category}
              </motion.h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {section.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="group bg-white/5 rounded-lg p-4 border border-white/10 hover:border-[var(--color-cuba-gold)]/50 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-64 mb-6 overflow-hidden rounded-md shadow-lg">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 z-10"></div>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    
                    <div className="flex justify-between items-baseline mb-3">
                      <h4 className="text-xl font-bold text-[var(--color-cuba-light)] group-hover:text-[var(--color-cuba-gold)] transition-colors font-serif">
                        {item.name}
                      </h4>
                      <span className="text-[var(--color-cuba-gold)] font-bold text-lg font-serif tracking-wide">{item.price}</span>
                    </div>
                    
                    <p className="text-[var(--color-cuba-light)]/80 text-sm leading-relaxed font-light">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
