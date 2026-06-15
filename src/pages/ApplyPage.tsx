import React from 'react';
import { Layout } from '../components/Layout';
import { 
  Shield, 
  UserCheck, 
  MapPin, 
  FileText,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function ApplyPage() {
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
      setTimeout(() => navigate('/dashboard'), 2500);
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12">
        <div className="text-center mb-16 space-y-4">
           <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-volt font-mono bg-brand-volt/5 px-3 py-1.5 border border-brand-volt/10">Creator Vetting Board</span>
           <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight uppercase text-brand-accent">Join the <span className="text-brand-volt italic font-normal">Collective</span></h1>
           <p className="text-brand-accent/60 text-sm max-w-xl mx-auto font-sans leading-relaxed">
             Submit your details for exclusive access to Manhattan's physical co-streaming arenas. We review and verify all applications within 24 hours.
           </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 mb-16 max-w-md mx-auto">
            {[1, 2, 3].map(s => (
                <div key={s} className="flex items-center gap-4 flex-1 last:flex-none">
                    <div className={cn(
                        "w-10 h-10 border flex items-center justify-center text-xs font-bold transition-all duration-500 rounded-none",
                        step >= s ? "bg-brand-volt border-brand-volt text-white shadow-sm font-black" : "border-border text-brand-accent/30 bg-white"
                    )}>
                        0{s}
                    </div>
                    {s < 3 && <div className={cn(
                      "flex-1 h-[1px] transition-all duration-500",
                      step > s ? "bg-brand-volt" : "bg-border"
                    )} />}
                </div>
            ))}
        </div>

        <div className="bg-white border border-border p-8 md:p-16 rounded-none relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 p-12 text-zinc-100 opacity-20 pointer-events-none">
             <Shield size={240} />
          </div>

          {step === 1 && (
            <div className="space-y-12">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                     <div className="w-12 h-12 bg-brand-volt/5 border border-brand-volt/10 flex items-center justify-center text-brand-volt">
                        <UserCheck size={24} />
                     </div>
                     <h3 className="text-xl font-serif font-black uppercase text-brand-accent">Verification Vibe</h3>
                     <p className="text-xs text-brand-accent/60 leading-relaxed font-sans">
                        We prioritize absolute professionalism and safety. Performers must provide a valid ID and links to active fan-platform profiles (OnlyFans, Fansly, or verified streaming networks).
                     </p>
                     <div className="space-y-4 pt-4">
                        <div className="border border-border p-6 text-center hover:border-brand-volt transition-colors cursor-pointer group bg-neutral-50/50">
                           <FileText size={24} className="mx-auto mb-3 text-brand-accent/30 group-hover:text-brand-volt transition-colors" />
                           <span className="text-[10px] font-bold uppercase tracking-wider text-brand-accent/50 group-hover:text-brand-accent transition-colors">Upload Identification</span>
                        </div>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="w-12 h-12 bg-brand-volt/5 border border-brand-volt/10 flex items-center justify-center text-brand-volt">
                        <MapPin size={24} />
                     </div>
                     <h3 className="text-xl font-serif font-black uppercase text-brand-accent">Studio Requirements</h3>
                     <p className="text-xs text-brand-accent/60 leading-relaxed font-sans">
                        Musetrap Manhattan is an in-person physical hub. Out-of-state performers must specify travel dates for live space allocation and partner syncing sessions.
                     </p>
                     <div className="space-y-4 pt-4">
                        <select className="w-full bg-neutral-50 border border-border rounded-none py-4 px-5 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-volt cursor-pointer">
                           <option>NY Local Creator</option>
                           <option>Traveling Performer (Tri-state/National)</option>
                           <option>International Guest Broadcaster</option>
                        </select>
                     </div>
                  </div>
               </div>
               
               <button 
                  onClick={() => setStep(2)}
                  className="w-full btn-primary py-5 text-[10px] uppercase font-bold tracking-widest cursor-pointer text-white bg-brand-accent"
                >
                  Continue to Credentials
               </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
               <div className="space-y-8">
                  <h3 className="text-xl font-serif font-black uppercase text-brand-accent italic mb-2">Broadcaster Information</h3>
                  <div className="space-y-4">
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-brand-accent/40 uppercase tracking-widest">Industry Name</label>
                        <input required type="text" className="w-full bg-neutral-50 border border-border rounded-none py-3 px-4 text-xs focus:outline-none focus:border-brand-volt text-brand-accent" placeholder="e.g. Amber Jade" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-brand-accent/40 uppercase tracking-widest">Primary Platform Handle</label>
                        <input required type="text" className="w-full bg-neutral-50 border border-border rounded-none py-3 px-4 text-xs focus:outline-none focus:border-brand-volt text-brand-accent" placeholder="e.g. @amber_luxe" />
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-brand-accent/40 uppercase tracking-widest">Main Broadcaster Network</label>
                        <select className="w-full bg-neutral-50 border border-border rounded-none py-3 px-4 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-volt">
                           <option>OnlyFans (Verified Creator)</option>
                           <option>Fansly (Verified Creator)</option>
                           <option>Co-op Streamer (Indie Model Network)</option>
                           <option>Multiple Digital Fronts</option>
                        </select>
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-brand-accent/40 uppercase tracking-widest">Aggregate Audience Base</label>
                        <select className="w-full bg-neutral-50 border border-border rounded-none py-3 px-4 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-volt">
                           <option>Tier 3: 50K - 150K Fans / Subscribers</option>
                           <option>Tier 2: 150K - 500K Fans / Subscribers</option>
                           <option>Tier 1: 500K+ Ultimate Reach</option>
                        </select>
                     </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <h3 className="text-xl font-serif font-black uppercase text-brand-accent italic mb-2">Safety Compliance</h3>
                  <div className="space-y-4">
                     {[
                       'I verify I am at least 18 years of age and hold active legal identification.',
                       'I will only coordinate co-streams with other vetted, registered Musetrap members.',
                       'I agree to keep physical studio configurations and layout specs private.',
                       'I will follow default audio soundproofing and high-production standards.'
                     ].map((req, i) => (
                       <div key={i} className="flex gap-3 items-start p-3.5 bg-neutral-50 border border-border">
                          <div className="mt-0.5">
                             <input type="checkbox" required className="w-4 h-4 accent-brand-volt cursor-pointer" />
                          </div>
                          <p className="text-[9px] text-brand-accent/60 leading-relaxed font-bold uppercase tracking-wider">{req}</p>
                       </div>
                     ))}
                  </div>

                  <div className="flex gap-3 pt-6">
                     <button 
                       type="button"
                       onClick={() => setStep(1)}
                       className="flex-1 border border-border bg-white hover:bg-neutral-50 text-brand-accent/50 py-4 rounded-none transition-all uppercase text-[9px] font-black tracking-widest cursor-pointer"
                     >
                       Go Back
                     </button>
                     <button 
                       disabled={isSubmitting}
                       className="flex-[2] btn-primary py-4 uppercase text-[9px] font-bold tracking-widest flex items-center justify-center gap-2 cursor-pointer bg-brand-accent text-white"
                     >
                       {isSubmitting ? "Submitting..." : "Apply to Collective"}
                     </button>
                  </div>
               </div>
            </form>
          )}

          {step === 3 && (
            <div className="py-16 text-center flex flex-col items-center max-w-lg mx-auto">
               <motion.div
                 initial={{ scale: 0, rotate: -45 }}
                 animate={{ scale: 1, rotate: 0 }}
                 className="w-20 h-20 bg-brand-volt/5 border border-brand-volt/10 flex items-center justify-center text-brand-volt mb-8"
               >
                  <ShieldCheck size={40} />
               </motion.div>
               <h3 className="text-3xl font-serif font-black uppercase mb-4 text-brand-accent">Application Received</h3>
               <p className="text-brand-accent/60 mb-8 leading-relaxed font-sans text-sm">
                  Our guild vetting board is reviewing your details. We will reach out to you within 24 hours to schedule your physical studio tour and credential activation.
               </p>
               <div className="w-full bg-neutral-50 border border-border p-6 flex items-center gap-6">
                  <ShieldCheck size={32} className="text-brand-volt" />
                  <div className="text-left space-y-1">
                     <p className="font-bold text-xs uppercase tracking-wider text-brand-accent">Vetting Status: Priority Processing</p>
                     <p className="text-[9px] text-brand-accent/40 uppercase tracking-widest font-mono">Profile queue: Active</p>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
