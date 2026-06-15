import React from 'react';
import { Users, ArrowRight, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn, formatCurrency } from '../lib/utils';
import { Room } from '../data/mockData';

export const ArenaCard = ({ room }: { room: Room; key?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white border border-border group flex flex-col rounded-none relative overflow-hidden h-full hover:border-brand-volt transition-all duration-300 shadow-sm"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <img 
          src={room.imageUrl} 
          alt={room.name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-950/20 to-transparent opacity-90" />
        
        {room.featured && (
          <div className="absolute top-4 right-4 z-10">
            <span className="bg-brand-volt text-white text-[9px] uppercase font-bold tracking-[0.2em] px-3.5 py-1.5 shadow-md">
              HIGH CONVERTING
            </span>
          </div>
        )}

        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
           <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-[0.3em] text-brand-volt font-bold mb-1 italic font-sans">{room.type}</span>
              <h3 className="text-xl font-serif font-black text-white tracking-wide leading-none">{room.name}</h3>
           </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-8 space-y-6 flex flex-col flex-1 bg-white">
        <div className="grid grid-cols-2 gap-4 text-[10px] uppercase tracking-[0.2em] font-mono text-brand-accent/40 border-b border-border pb-4">
           <div className="flex items-center gap-2">
             <Users size={12} className="text-brand-volt" />
             Up to {room.capacity} Creators
           </div>
           <div className="flex items-center gap-2">
             <Camera size={12} className="text-brand-volt" />
             Multi-Angle Live
           </div>
        </div>

        <p className="text-xs text-brand-accent/60 leading-relaxed font-sans font-medium">
           {room.description}
        </p>

        <div className="mt-auto space-y-6 pt-4">
          <div className="flex justify-between items-baseline">
             <span className="text-[10px] uppercase tracking-widest text-brand-accent/30 font-black">Co-op Rate</span>
             <div className="text-right">
                <span className="text-xl font-mono font-bold text-brand-accent">{formatCurrency(room.pricePerHour)}</span>
                <span className="text-[9px] text-brand-accent/30 ml-1 font-bold">/ HOUR</span>
             </div>
          </div>
          <Link to={`/arena/${room.id}`} className="w-full btn-primary flex items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] py-4">
             <span>Explore Studio Space</span>
             <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export const StatsBar = ({ 
  models, 
  studios, 
  hours, 
  support 
}: { 
  models: number; 
  studios: number; 
  hours: number; 
  support: string;
}) => (
  <div className="w-full bg-white border-y border-border py-8 shadow-sm">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
       <div className="flex flex-col items-center">
          <span className="text-brand-volt font-serif font-black text-2xl md:text-3xl mb-1">{models}+</span>
          <span className="text-brand-accent/40 text-[9px] uppercase tracking-[0.3em] font-black">Vetted Creators</span>
       </div>
       <div className="hidden md:block w-px h-12 bg-border self-center justify-self-center" />
       
       <div className="flex flex-col items-center">
          <span className="text-brand-accent font-serif font-black text-2xl md:text-3xl mb-1">{studios}</span>
          <span className="text-brand-accent/40 text-[9px] uppercase tracking-[0.3em] font-black">Professional Arenas</span>
       </div>
       <div className="hidden md:block w-px h-12 bg-border self-center justify-self-center" />

       <div className="flex flex-col items-center col-span-2 md:col-span-1 border-t border-border pt-6 md:pt-0 md:border-t-0">
          <span className="text-brand-accent font-serif font-black text-2xl md:text-3xl mb-1">{hours} hr</span>
          <span className="text-brand-accent/40 text-[9px] uppercase tracking-[0.3em] font-black">Collective Sessions Today</span>
       </div>
    </div>
  </div>
);
