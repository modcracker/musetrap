import React from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../components/Layout';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = React.useState(true);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-deep flex flex-col items-center justify-center p-6">
      <div className="mb-12">
        <Logo />
      </div>

      <div className="w-full max-w-md bg-white border border-border p-8 md:p-14 rounded-none shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-volt" />
        
        <div className="text-center mb-10">
           <h1 className="text-3xl font-serif font-black mb-3 uppercase tracking-tight text-brand-accent">
             {isLogin ? 'Member Portal' : 'Vetting Desk'}
           </h1>
           <p className="text-[9px] text-brand-accent/40 font-bold uppercase tracking-widest leading-relaxed">
             {isLogin ? 'Access your Manhattan Creator Dashboard' : 'Initiate the member onboarding phase'}
           </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {!isLogin && (
            <div className="space-y-1.5">
               <label className="text-[9px] uppercase font-bold tracking-widest text-brand-accent/40 ml-1">Creator / Stage Name</label>
               <input 
                 required
                 type="text" 
                 placeholder="e.g. Amber Jade"
                 className="w-full bg-neutral-50 border border-border rounded-none py-4 px-5 text-xs font-semibold tracking-wide focus:outline-none focus:border-brand-volt text-brand-accent"
               />
            </div>
          )}
          
          <div className="space-y-1.5">
             <label className="text-[9px] uppercase font-bold tracking-widest text-brand-accent/40 ml-1">Registered Email Address</label>
             <div className="relative">
                <Mail size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-accent/20" />
                <input 
                  required
                  type="email" 
                  placeholder="name@platform.com"
                  className="w-full bg-neutral-50 border border-border rounded-none py-4 pl-12 pr-5 text-xs font-semibold tracking-wide focus:outline-none focus:border-brand-volt text-brand-accent"
                />
             </div>
          </div>

          <div className="space-y-1.5">
             <div className="flex justify-between items-center ml-1">
               <label className="text-[9px] uppercase font-bold tracking-widest text-brand-accent/40 font-bold">Password</label>
               {isLogin && <a href="#" className="text-[9px] text-brand-volt/70 uppercase font-black hover:text-brand-volt transition-colors">Reset Password</a>}
             </div>
             <div className="relative">
                <Lock size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-accent/20" />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-neutral-50 border border-border rounded-none py-4 pl-12 pr-5 text-xs font-mono font-bold focus:outline-none focus:border-brand-volt text-brand-accent"
                />
             </div>
          </div>

          <button className="w-full btn-primary py-4 text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-2 mt-8 bg-brand-accent text-white hover:bg-brand-volt transition-all duration-300">
             <span>{isLogin ? 'Sign In to Hub' : 'Send Application'}</span>
             <ArrowRight size={16} />
          </button>
        </form>

        <div className="my-8 flex items-center gap-4">
           <div className="h-[1px] bg-border flex-1" />
           <span className="text-[9px] uppercase font-bold text-brand-accent/20 tracking-widest">or continue with</span>
           <div className="h-[1px] bg-border flex-1" />
        </div>

        <button 
           onClick={() => navigate('/dashboard')}
           className="w-full bg-neutral-50 border border-border hover:bg-neutral-100 text-brand-accent/50 py-4 rounded-none text-[9px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
           <ShieldCheck size={16} className="text-brand-volt" />
           <span>Access Presaved Member Account</span>
        </button>

        <div className="mt-8 text-center">
           <p className="text-[10px] text-brand-accent/45 uppercase tracking-widest font-black italic">
              {isLogin ? "Need access?" : "Already verified?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-brand-volt font-bold hover:underline cursor-pointer"
              >
                {isLogin ? 'Request Vetting' : 'Login Here'}
              </button>
           </p>
        </div>
      </div>
      
      <div className="mt-12 flex items-center gap-2 text-[9px] text-brand-accent/25 uppercase tracking-widest text-center font-black">
        <span>© {new Date().getFullYear()} MUSETRAP Manhattan. Verified Creators Guild.</span>
      </div>
    </div>
  );
}
