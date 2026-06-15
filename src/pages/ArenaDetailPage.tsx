import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { MOCK_ROOMS } from '../data/mockData';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Camera, 
  Wifi, 
  Maximize, 
  Users, 
  Star 
} from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

export default function ArenaDetailPage() {
  const { id } = useParams();
  const room = MOCK_ROOMS.find(r => r.id === id);

  if (!room) return (
    <Layout>
      <div className="py-40 text-center">
         <h1 className="text-3xl font-serif font-black mb-6 uppercase">Studio Space Not Found</h1>
         <Link to="/" className="btn-primary">Back to Arenas</Link>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="flex flex-col gap-10">
        {/* Elegant Back Button */}
        <Link to="/" className="flex items-center gap-2 text-brand-accent/40 hover:text-brand-accent transition-colors w-fit group">
           <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
           <span className="text-[9px] font-bold uppercase tracking-widest">Back to Arenas</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden bg-white border border-border shadow-sm">
           
           {/* Left Column Content */}
           <div className="lg:col-span-8 p-6 md:p-14 space-y-12 border-b lg:border-b-0 lg:border-r border-border">
              <div className="space-y-6">
                 <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-volt font-mono bg-brand-volt/5 px-2.5 py-1 border border-brand-volt/10">{room.type}</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-brand-accent/30 font-sans">Verified Manhattan Set</span>
                 </div>
                 <h1 className="text-4xl md:text-6xl font-serif font-black uppercase tracking-tight text-brand-accent leading-none">{room.name}</h1>
              </div>

              {/* Display Image Frame */}
              <div className="relative h-[480px] bg-neutral-100 border border-border group overflow-hidden">
                 <img src={room.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt={room.name} />
                 <div className="absolute top-4 left-4 text-[9px] font-sans font-bold uppercase tracking-widest text-white bg-brand-accent px-3 py-1.5 shadow-md">Physical Set Overview</div>
              </div>

              {/* Specifications Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-y border-border">
                 {[
                   { icon: Users, label: 'Capacity', value: `Up to ${room.capacity} Creators` },
                   { icon: Camera, label: 'Stream Feed', value: 'Multi-Cam Setup' },
                   { icon: Wifi, label: 'Network', value: '1.2 Gbps Dedicated' },
                   { icon: Maximize, label: 'Dimensions', value: `${room.sqft} SQFT Site` },
                 ].map((stat, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <stat.icon size={14} className="text-brand-volt" />
                        <span className="text-[8px] uppercase tracking-wider text-brand-accent/40 font-black">{stat.label}</span>
                      </div>
                      <p className="text-md font-bold text-brand-accent">{stat.value}</p>
                   </div>
                 ))}
              </div>

              {/* Description */}
              <div className="space-y-6">
                 <h2 className="text-2xl font-serif font-black uppercase text-brand-accent">Production Quality</h2>
                 <p className="text-brand-accent/70 text-sm leading-relaxed max-w-2xl font-sans">
                    {room.description} Musetrap's professional suites are engineered precisely for live group adult interactions. Each room includes private co-star dressing spaces, high-density light panels, clear acoustic insulation, and stable, independent broadcast IPs.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                    <div className="space-y-4">
                       <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-volt font-mono">Premium Hardware</h3>
                       <ul className="space-y-3">
                          {room.equipment.map(item => (
                            <li key={item} className="flex items-center gap-2.5 text-xs text-brand-accent/60">
                               <div className="w-1.5 h-1.5 bg-brand-volt rounded-full" />
                               {item}
                            </li>
                          ))}
                       </ul>
                    </div>
                    <div className="space-y-4">
                       <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-volt font-mono">Arena Perks</h3>
                       <ul className="space-y-3">
                          {['Luxury Dressing Area', 'On-Site Hospitality & Lounge Desk', 'Secure Dual Entrances', 'Professional Beauty Filters'].map(item => (
                            <li key={item} className="flex items-center gap-2.5 text-xs text-brand-accent/60">
                               <div className="w-1.5 h-1.5 bg-brand-volt rounded-full" />
                               {item}
                            </li>
                          ))}
                       </ul>
                    </div>
                 </div>
              </div>
           </div>

           {/* Booking Side Panel */}
           <div className="lg:col-span-4 p-6 md:p-10 bg-neutral-50/50">
              <div className="sticky top-28 space-y-8">
                 <div className="space-y-8">
                    <div className="space-y-1 border-b border-border pb-6">
                       <span className="text-[9px] uppercase tracking-widest text-brand-accent/40 font-black block">Studio Booking Rate</span>
                       <div className="flex items-baseline gap-1.5">
                         <span className="text-3xl font-mono font-bold text-brand-accent">{formatCurrency(room.pricePerHour)}</span>
                         <span className="text-[10px] text-brand-accent/40 font-bold uppercase tracking-wider">/ HOUR</span>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <div className="p-4 bg-white border border-border space-y-2">
                          <label className="text-[9px] uppercase tracking-widest text-brand-accent/40 font-bold block">Session Date</label>
                          <input type="date" required className="bg-transparent w-full focus:outline-none text-brand-accent text-xs font-mono font-bold uppercase cursor-pointer" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-white border border-border space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-brand-accent/40 font-bold block">Start Time</label>
                             <select className="bg-transparent w-full focus:outline-none text-brand-accent text-xs font-semibold cursor-pointer">
                                <option>09:00 AM</option>
                                <option>01:00 PM</option>
                                <option>06:00 PM</option>
                                <option>10:00 PM</option>
                             </select>
                          </div>
                          <div className="p-4 bg-white border border-border space-y-2">
                             <label className="text-[9px] uppercase tracking-widest text-brand-accent/40 font-bold block">Duration</label>
                             <select className="bg-transparent w-full focus:outline-none text-brand-accent text-xs font-semibold cursor-pointer">
                                <option>2 Hours</option>
                                <option>4 Hours</option>
                                <option>8 Hours (Full Shift)</option>
                             </select>
                          </div>
                       </div>
                    </div>

                    <button className="w-full btn-primary py-4 text-[10px] uppercase font-bold tracking-widest bg-brand-accent text-white hover:bg-brand-volt">
                       Request Studio Reservation
                    </button>
                 </div>

                 {/* Information Notice */}
                 <div className="p-5 border border-border bg-white flex items-start gap-3">
                    <ShieldCheck size={18} className="text-brand-volt shrink-0 mt-0.5" />
                    <p className="text-[9px] text-brand-accent/50 leading-relaxed font-semibold">
                       All members must be pre-vetted prior to booking live set allocations. Guest co-stars require independent 18+ identity logs linked in your member profile.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
