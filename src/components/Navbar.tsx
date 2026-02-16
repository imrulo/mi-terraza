'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu as MenuIcon, X } from 'lucide-react';
import { clsx } from 'clsx';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Concepto', href: '#concepto' },
    { name: 'Menú', href: '#menu' },
    { name: 'Música', href: '#musica' },
    { name: 'Arte', href: '#arte' },
  ];

  return (
    <nav
      className={clsx(
        'fixed w-full z-50 transition-all duration-500 font-serif',
        scrolled 
          ? 'bg-[var(--color-cuba-night)]/95 shadow-md py-3 text-[var(--color-cuba-light)] backdrop-blur-md' 
          : 'bg-transparent py-6 text-[var(--color-cuba-light)]'
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="#" className="flex items-center">
          <img 
            src="https://res.cloudinary.com/dhedmpc0f/image/upload/v1771263711/SaveInsta.to_484964248_1289988738745720_6133056374270233393_n_gucgfg.jpg" 
            alt="Mi Terraza Logo" 
            className={clsx(
              "transition-all duration-500 rounded-full border-2 border-[var(--color-cuba-gold)] shadow-lg hover:scale-105",
              scrolled ? "w-12 h-12" : "w-20 h-20"
            )}
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 font-medium items-center text-lg tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-[var(--color-cuba-gold)] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-cuba-gold)] transition-all group-hover:w-full"></span>
            </Link>
          ))}
          <Link
            href="#contacto"
            className={clsx(
              "px-8 py-2 rounded-none border transition-colors shadow-sm hover:shadow-[var(--color-cuba-red)]/40 font-bold uppercase tracking-widest text-sm",
              scrolled 
                ? "bg-[var(--color-cuba-red)] text-white border-[var(--color-cuba-red)] hover:bg-[#b03a2e]" 
                : "bg-[var(--color-cuba-red)]/80 backdrop-blur-sm text-white border-transparent hover:bg-[var(--color-cuba-red)]"
            )}
          >
            Reservar
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none text-[var(--color-cuba-gold)]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <MenuIcon size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[var(--color-cuba-night)] border-t border-[var(--color-cuba-gold)]/20 absolute w-full shadow-2xl h-screen top-full left-0">
          <div className="flex flex-col px-8 py-12 space-y-8 font-serif text-3xl text-[var(--color-cuba-light)] text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block hover:text-[var(--color-cuba-gold)] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="block text-[var(--color-cuba-red)] font-bold mt-8"
              onClick={() => setIsOpen(false)}
            >
              Reservar
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
