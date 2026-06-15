import React from 'react';
import { Layout } from '../components/Layout';
import { 
  Calendar, 
  Settings, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  Bell 
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { MOCK_ROOMS } from '../data/mockData';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function MemberDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'bookings';

  const myBookings = [
    { ...MOCK_ROOMS[0], date: '2026-06-15', time: '02:00 PM', status: 'Reserved' },
    { ...MOCK_ROOMS[1], date: '2026-05-10', time: '09:00 AM', status: 'Logged' }
  ];

  return (
    <Layout>
      <div className="flex flex-col gap-12 py-6">
        
        {/* Creator Header Panel */}
        <div className="flex flex-col lg:flex-row items-center gap-12 bg-white border border-border p-8 md:p-14 rounded-none relative overflow-hidden shadow-sm">
           <div className="absolute top-4 right-4 md:top-8 md:right-8 flex gap-4">
              <button className="text-brand-accent/30 hover:text-brand-volt transition-colors cursor-pointer">
                 <Bell size={20} />
              </button>
              <button className="text-brand-accent/30 hover:text-brand-volt transition-colors cursor-pointer">
                 <Settings size={20} />
              </button>
           </div>
           
           <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
                alt="Creator Avatar" 
                className="w-32 h-32 object-cover border border-brand-accent grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-brand-volt text-white text-[9px] font-bold tracking-widest px-4 py-1.5 whitespace-nowrap uppercase shadow-sm">
                 Verified Creator
              </div>
           </div>

           <div className="text-center lg:text-left flex-1 space-y-4">
              <div className="space-y-1">
                <span className="text-[9px] font-bold tracking-widest uppercase text-brand-volt font-mono bg-brand-volt/5 px-2 py-0.5 border border-brand-volt/10">Guild Alliance</span>
                <h1 className="text-3xl md:text-5xl font-serif font-black tracking-tight uppercase text-brand-accent">
                  Jade <span className="text-brand-volt italic font-normal">Empire</span>
                </h1>
                <p className="text-brand-accent/40 text-[9px] uppercase tracking-widest font-mono">Industry Handle: @jade_empire_live</p>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 md:gap-12 pt-2">
                 <div className="flex flex-col">
                    <span className="text-brand-accent/30 uppercase text-[9px] font-black tracking-widest mb-1">Total Set Hours</span>
                    <span className="text-brand-accent font-mono font-bold text-2xl">412 hr</span>
                 </div>
                 <div className="flex flex-col border-l border-border pl-8 md:pl-12">
                    <span className="text-brand-accent/30 uppercase text-[9px] font-black tracking-widest mb-1">Estimated Earnings</span>
                    <span className="text-brand-accent font-mono font-bold text-2xl">$9,850</span>
                 </div>
                 <div className="flex flex-col border-l border-border pl-8 md:pl-12">
                    <span className="text-brand-accent/30 uppercase text-[9px] font-black tracking-widest mb-1">Attendance Score</span>
                    <span className="text-brand-volt font-mono font-bold text-2xl">100%</span>
                 </div>
              </div>
           </div>

           <div className="w-full lg:w-auto">
              <Link to="/" className="w-full btn-primary flex items-center justify-center gap-2 py-4 px-10 text-[10px] uppercase font-bold tracking-widest bg-brand-accent text-white hover:bg-brand-volt">
                <Zap size={16} />
                <span>Book New Session</span>
              </Link>
           </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-10 border-b border-border">
           <button 
             onClick={() => setSearchParams({ tab: 'bookings' })}
             className={cn(
                "pb-4 text-[10px] font-bold uppercase tracking-widest transition-all relative cursor-pointer",
                activeTab === 'bookings' ? "text-brand-volt font-black" : "text-brand-accent/30 hover:text-brand-accent/60"
             )}
           >
             Reserved Studio Sessions
             {activeTab === 'bookings' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-volt" />}
           </button>
           <button 
             onClick={() => setSearchParams({ tab: 'credits' })}
             className={cn(
                "pb-4 text-[10px] font-bold uppercase tracking-widest transition-all relative cursor-pointer",
                activeTab === 'credits' ? "text-brand-volt font-black" : "text-brand-accent/30 hover:text-brand-accent/60"
             )}
           >
             Linked Accounts & Payouts
             {activeTab === 'credits' && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-volt" />}
           </button>
        </div>

        {/* Main Panel Content */}
        <div className="min-h-[400px]">
           <AnimatePresence mode="wait">
              {activeTab === 'bookings' ? (
                <motion.div 
                   key="bookings"
                   initial={{ opacity: 0, y: 12 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -12 }}
                   className="space-y-6"
                >
                   {myBookings.map((booking, i) => (
                     <div key={i} className="bg-white border border-border p-6 md:p-8 flex flex-col lg:flex-row items-center gap-8 group hover:border-brand-volt transition-all duration-300 shadow-sm">
                        <div className="w-full lg:w-48 h-32 overflow-hidden shrink-0 grayscale group-hover:grayscale-0 transition-all duration-1000 border border-border">
                           <img src={booking.imageUrl} alt="" className="w-full h-full object-cover" />
                        </div>
                        
                        <div className="flex-1 space-y-4 text-center lg:text-left">
                           <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                              <h3 className="text-xl font-serif font-black uppercase text-brand-accent">{booking.name}</h3>
                              <span className="text-[8px] uppercase font-bold tracking-widest px-3 py-1.5 border border-brand-volt/40 text-brand-volt bg-brand-volt/5 font-mono">
                                {booking.status}
                              </span>
                           </div>
                           
                           <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                              <div className="flex items-center gap-2 text-brand-accent/55 font-bold text-[9px] uppercase tracking-widest">
                                 <Calendar size={14} className="text-brand-volt" />
                                 {booking.date}
                              </div>
                              <div className="flex items-center gap-2 text-brand-accent/55 font-bold text-[9px] uppercase tracking-widest">
                                 <Clock size={14} className="text-brand-volt" />
                                 {booking.time}
                              </div>
                              <div className="flex items-center gap-2 text-brand-accent/55 font-bold text-[9px] uppercase tracking-widest">
                                 <MapPin size={14} className="text-brand-volt" />
                                 Musetrap Midtown Manhattan
                              </div>
                           </div>
                        </div>

                        <div className="flex gap-3 w-full lg:w-auto">
                           <button className="flex-1 lg:flex-none border border-border bg-white hover:bg-neutral-50 px-6 py-3.5 text-[9px] font-bold uppercase tracking-widest text-brand-accent/50 transition-all cursor-pointer">
                             Reschedule
                           </button>
                           <button className="flex-1 lg:flex-none btn-primary px-8 py-3.5 text-[9px] uppercase font-bold tracking-widest cursor-pointer bg-brand-accent text-white">
                             Enter Studio Console
                           </button>
                        </div>
                     </div>
                   ))}
                </motion.div>
              ) : (
                <div className="py-24 text-center bg-white border border-dashed border-border p-8 shadow-sm">
                   <ShieldCheck size={40} className="mx-auto mb-4 text-brand-volt" />
                   <p className="text-brand-accent/40 uppercase tracking-widest text-[10px] font-black italic">Your linked payment channels and accounts are fully verified & secure</p>
                </div>
              )}
           </AnimatePresence>
        </div>

      </div>
    </Layout>
  );
}
