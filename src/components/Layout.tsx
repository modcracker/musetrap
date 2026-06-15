import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Home, Plus, Menu, X, Users, Camera, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" className={cn("flex items-center gap-3 group shrink-0", className)}>
    <div className="relative w-10 h-10 flex items-center justify-center border border-brand-accent rounded-none group-hover:bg-brand-volt group-hover:border-brand-volt transition-colors duration-300">
       <span className="text-[17px] font-serif font-black text-brand-accent group-hover:text-white transition-colors duration-300">m</span>
    </div>
    <div className="flex flex-col">
      <span className="text-[15px] font-black tracking-[0.2em] text-brand-accent font-sans">
        MUSETRAP
      </span>
      <span className="text-[9px] font-mono tracking-[0.3em] text-brand-volt -mt-1 font-bold">
        MANHATTAN
      </span>
    </div>
  </Link>
);

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Live Arenas', path: '/', icon: Home },
    { label: 'Apply Vetting', path: '/apply', icon: Users },
    { label: 'Guild Console', path: '/dashboard', icon: Camera },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-border px-4 md:px-8 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "nav-link flex items-center gap-2 uppercase tracking-widest text-[10px] font-bold transition-all",
                isActive ? "text-brand-volt border-b-2 border-brand-volt pb-1 font-black" : "text-brand-accent/60 hover:text-brand-accent"
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link to="/login" className="hidden lg:block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent/40 hover:text-brand-accent transition-colors">
            Portal Access
          </Link>
          <Link to="/apply" className="flex items-center gap-2 btn-primary px-6 py-2.5 text-[10px] uppercase font-bold tracking-widest cursor-pointer">
            <span>Get Vetted</span>
            <Plus size={14} />
          </Link>
          
          <button 
            className="md:hidden p-2 text-brand-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border p-4 space-y-2 shadow-lg"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => cn(
                  "flex items-center gap-3 p-3 text-xs uppercase font-bold tracking-widest transition-colors",
                  isActive ? "bg-brand-volt/5 text-brand-volt border-l-4 border-brand-volt" : "text-brand-accent/60 hover:bg-neutral-50"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
            <Link 
              to="/apply" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 btn-primary w-full py-3.5 mt-4 text-[10px] uppercase font-bold tracking-widest cursor-pointer"
            >
              <Plus size={16} />
              <span>Request Access</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="w-full bg-white border-t border-border py-16 px-6 mt-20">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <Logo />
        <p className="text-[10px] text-brand-accent/45 max-w-[240px] leading-relaxed uppercase tracking-widest font-bold">
          High-density co-production hubs for professional adult streaming. Verified creators only.
        </p>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-brand-volt">Broadcast</h4>
        <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-brand-accent/50">
          <li><Link to="/" className="hover:text-brand-accent transition-colors">The Arenas</Link></li>
          <li><Link to="/" className="hover:text-brand-accent transition-colors">Elite Decks</Link></li>
          <li><Link to="/" className="hover:text-brand-accent transition-colors">Production Gear</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-brand-volt">Collective</h4>
        <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-brand-accent/50">
          <li><a href="#" className="hover:text-brand-accent transition-colors">Performer Perks</a></li>
          <li><a href="#" className="hover:text-brand-accent transition-colors">Vetting Desk</a></li>
          <li><a href="#" className="hover:text-brand-accent transition-colors">Legal Framework</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-brand-volt">Location</h4>
        <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-brand-accent/50">
          <li className="text-brand-accent/80">Midtown Manhattan, NYC</li>
          <li><a href="#" className="hover:text-brand-accent transition-colors">System Verified</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-brand-accent/30 uppercase tracking-[0.3em] font-black">
      <span>© {new Date().getFullYear()} MUSETRAP Manhattan. Premium Broadcast Alliance.</span>
      <div className="flex gap-12">
        <a href="#" className="hover:text-brand-accent">Privacy</a>
        <a href="#" className="hover:text-brand-accent">Security</a>
      </div>
    </div>
  </footer>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-brand-deep font-sans antialiased text-brand-accent selection:bg-brand-volt/20">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};
