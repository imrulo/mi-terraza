'use client';

import { motion } from 'framer-motion';

// Generative Abstract Art Components
const AbstractCubanArt1 = () => (
  <div className="w-full h-full bg-[#E3DAC9] relative overflow-hidden group">
    {/* Base Layer - Warm Sand */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#E3DAC9] to-[#D4C5A9]" />
    
    {/* Shapes - Vibrant Cubism Influence */}
    <div className="absolute top-10 left-10 w-32 h-32 bg-[#CE1126] rounded-full mix-blend-multiply opacity-80 blur-xl animate-pulse" />
    <div className="absolute bottom-20 right-20 w-48 h-48 bg-[#002A8F] rounded-full mix-blend-multiply opacity-80 blur-xl" />
    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#FCD116] -translate-x-1/2 -translate-y-1/2 rotate-45 mix-blend-overlay opacity-60" />
    
    {/* Texture Overlay */}
    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')] mix-blend-overlay" />
    
    {/* Frame Effect */}
    <div className="absolute inset-4 border border-[#000000]/10" />
    
    {/* Interactive Hover */}
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
  </div>
);

const AbstractCubanArt2 = () => (
  <div className="w-full h-full bg-[#2C3E50] relative overflow-hidden group">
    {/* Base Layer - Deep Night */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-[#1E293B]" />
    
    {/* Shapes - Rhythm and Movement */}
    <div className="absolute top-0 left-0 w-full h-full">
      {[...Array(5)].map((_, i) => (
        <div 
          key={i}
          className="absolute h-full w-4 bg-[#FCD116]/20 transform -skew-x-12 blur-md"
          style={{ left: `${20 + i * 15}%` }}
        />
      ))}
    </div>
    
    <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#CE1126]/40 to-transparent" />
    
    {/* Texture Overlay */}
    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/rough-cloth.png')] mix-blend-overlay" />
    
    {/* Frame Effect */}
    <div className="absolute inset-4 border border-[#FCD116]/20" />
  </div>
);

const AbstractCubanArt3 = () => (
  <div className="w-full h-full bg-[#006B3C] relative overflow-hidden group">
    {/* Base Layer - Tropical Green */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#006B3C] to-[#004D2C]" />
    
    {/* Organic Shapes - Flora */}
    <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#FCD116] rounded-full mix-blend-soft-light blur-2xl opacity-60" />
    <div className="absolute bottom-10 left-10 w-40 h-40 bg-[#CE1126] rounded-full mix-blend-color-dodge blur-xl opacity-50" />
    
    {/* Geometric Contrast */}
    <div className="absolute top-1/2 left-1/2 w-40 h-40 border-4 border-white/20 -translate-x-1/2 -translate-y-1/2 rotate-12" />
    
    {/* Texture Overlay */}
    <div className="absolute inset-0 opacity-15 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] mix-blend-multiply" />
    
    {/* Frame Effect */}
    <div className="absolute inset-4 border border-white/10" />
  </div>
);

export { AbstractCubanArt1, AbstractCubanArt2, AbstractCubanArt3 };
