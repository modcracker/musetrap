import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { MOCK_ROOMS } from '../data/mockData';
import { ArenaCard } from '../components/ArenaCard';
import { Mail, Globe, Twitter, Users, Award, Zap } from 'lucide-react';

export default function PerformerProfilePage() {
  const rooms = MOCK_ROOMS;

  return (
    <Layout>
      <div className="flex flex-col gap-12 py-6">
        
        {/* Profile Card Header */}
        <div className="relative bg-white border border-border p-8 md:p-14 rounded-none overflow-hidden shadow-sm">
           <div className="absolute top-0 right-0 w-96 h-96 bg-brand-volt/5 blur-[100px] pointer-events-none" />

           <div className="relative flex flex-col lg:flex-row items-center lg:items-start gap-12">
             <div className="relative group shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250" 
                  alt="Storm Muse Performer Profile" 
                  className="w-48 h-48 object-cover border border-brand-accent grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-brand-volt text-white text-[9px] font-bold uppercase tracking-widest px-4 py-1.5 shadow-md">
                   Featured Creator
                </div>
             </div>

             <div className="flex-1 text-center lg:text-left space-y-6">
                <div className="space-y-3">
                  <span className="text-[9px] font-bold tracking-widest uppercase text-brand-volt font-mono bg-brand-volt/5 px-2.5 py-1 border border-brand-volt/10">Active Member</span>
                  <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight text-brand-accent leading-none">Amber <span className="text-brand-volt italic font-normal">Jade</span></h1>
                  <p className="text-sm text-brand-accent/60 max-w-xl font-sans leading-relaxed">
                     Co-streaming physical specialist, based out of Manhattan. Hosting premium ensemble broadcasts, dual-cam sets, and verified group subscription events.
                  </p>
                </div>
                
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                   <button className="flex items-center gap-2 px-6 py-3 bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-volt transition-colors cursor-pointer">
                      <Mail size={14} />
                      Send Direct Inquiry
                   </button>
                   <button className="p-3 border border-border hover:border-brand-volt transition-colors text-brand-accent/50 hover:text-brand-volt cursor-pointer bg-white shadow-sm">
                      <Twitter size={16} />
                   </button>
                   <button className="p-3 border border-border hover:border-brand-volt transition-colors text-brand-accent/50 hover:text-brand-volt cursor-pointer bg-white shadow-sm">
                      <Globe size={16} />
                   </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 max-w-xl">
                   {[
                     { label: 'Broadcast Hours', value: '1.2K Hr', icon: Zap },
                     { label: 'Combined Reach', value: '2.4M', icon: Users },
                     { label: 'Show Score', value: '100%', icon: Award },
                   ].map(stat => (
                     <div key={stat.label} className="p-4 bg-neutral-50/50 border border-border flex flex-col justify-between">
                        <div className="flex items-center gap-2 text-brand-accent/30 mb-2">
                           <stat.icon size={12} className="text-brand-volt" />
                           <span className="text-[9px] uppercase font-bold tracking-widest">{stat.label}</span>
                        </div>
                        <p className="text-xl font-bold font-mono text-brand-accent">{stat.value}</p>
                     </div>
                   ))}
                </div>
             </div>
           </div>
        </div>

        {/* Areas Broadcasted from */}
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
             <h2 className="text-2xl font-serif font-black uppercase text-brand-accent tracking-tight">Broadcast History</h2>
             <span className="text-[9px] font-bold uppercase tracking-widest text-brand-accent/30 font-sans">Verified Manhattan Hubs</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {rooms.map(room => (
                <ArenaCard key={room.id} room={room} />
             ))}
          </div>
        </section>

      </div>
    </Layout>
  );
}
