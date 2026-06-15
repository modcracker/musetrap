import React from 'react';
import { MOCK_ROOMS, MOCK_ROOM_TYPES, MOCK_STATS } from '../data/mockData';
import { ArenaCard, StatsBar } from '../components/ArenaCard';
import { Shield, Zap, Globe, Flame, Eye, Sparkles, Star, ExternalLink, Mail, Search, CheckCircle2, DollarSign } from 'lucide-react';
import { Layout } from '../components/Layout';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function DiscoverPage() {
  const [selectedType, setSelectedType] = React.useState('All');
  
  const [isVerificationOpen, setIsVerificationOpen] = React.useState(false);
  const [mathProblem, setMathProblem] = React.useState({ num1: 5, num2: 4, answer: 9 });
  const [userAnswer, setUserAnswer] = React.useState('');
  const [verificationError, setVerificationError] = React.useState(false);
  const [isVerified, setIsVerified] = React.useState(false);

  const openVerificationModal = () => {
    const num1 = Math.floor(Math.random() * 8) + 3;
    const num2 = Math.floor(Math.random() * 8) + 2;
    setMathProblem({ num1, num2, answer: num1 + num2 });
    setUserAnswer('');
    setVerificationError(false);
    setIsVerified(false);
    setIsVerificationOpen(true);
  };

  const handleVerifyAnswer = () => {
    if (parseInt(userAnswer.trim(), 10) === mathProblem.answer) {
      setIsVerified(true);
      setVerificationError(false);
    } else {
      setVerificationError(true);
    }
  };

  // Munged email components
  const emailUser = "info";
  const emailDomain = "musetrap.com";
  const contactEmail = `${emailUser}@${emailDomain}`;

  // Interactive audience reach simulation
  const [performerAFollowers, setPerformerAFollowers] = React.useState(250000);
  const [performerBFollowers, setPerformerBFollowers] = React.useState(450000);
  const [performerCFollowers, setPerformerCFollowers] = React.useState(150000);

  const filteredRooms = React.useMemo(() => {
    return MOCK_ROOMS.filter(room => {
      return selectedType === 'All' || room.type === selectedType;
    }).sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
  }, [selectedType]);

  // Seductive dynamic mathematics of verified audience co-streaming
  const collectiveBase = performerAFollowers + performerBFollowers + performerCFollowers;
  const synergyMultiplier = 4.2; // Group co-streaming drives viewer engagement up to 4x higher
  const estimatedSynergyReach = Math.round(collectiveBase * synergyMultiplier);
  const projectedNewSubscribers = Math.round(estimatedSynergyReach * 0.08);

  // Active verified rooms currently hosting live collaborations in Manhattan
  const activeCoStreams = [
    {
      arena: 'Collab Arena A (Floor 3)',
      title: 'MUSE SYNDICATE SET',
      performers: ['@Jade_Empire', '@Siren_Storm', '@Neo_Luxe'],
      viewers: 42910,
      genre: 'Co-Op Streaming Set',
      signupSurge: '+450% Subscriber Lift'
    },
    {
      arena: 'Skyline Live Deck (Penthouse)',
      title: 'MIDNIGHT LUXE BRIDGED SET',
      performers: ['@Vixen_Volt', '@Storm_Muse'],
      viewers: 28430,
      genre: 'Luxury Roof Broadcast',
      signupSurge: '+390% Subscriber Lift'
    }
  ];

  // Exact data from kataf.com
  const otherDomains = [
    { name: 'Jalh.com', category: 'Premium LLLL.com' },
    { name: 'subhauler.com', category: 'Commercial & Transport' },
    { name: 'fockstate.com', category: 'Physics & Engineering' },
    { name: 'boobclub.com', category: 'Adult & Community' },
    { name: 'linkwhore.com', category: 'Publishing & Networking' },
    { name: 'neaner.com', category: 'Brandable Short' },
    { name: 'beamspread.com', category: 'Optics & Lighting Technology' },
    { name: 'SmartPostureBraces.com', category: 'Health, Wellness & E-Commerce' }
  ];

  // Primary Domain details
  const primaryDomain = "musetrap.com";
  const godaddyPrimaryUrl = `https://www.godaddy.com/domainsearch/find?domainToCheck=${primaryDomain}`;

  return (
    <Layout>
      <div className="flex flex-col gap-16 md:gap-24">
        
        {/* PREMIUM DOMAIN FOR SALE ANNOUNCEMENT BANNER */}
        <div className="relative bg-brand-volt/5 border-2 border-brand-volt/35 p-6 md:p-12 text-brand-accent overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 p-8 text-brand-volt opacity-10 pointer-events-none">
             <DollarSign size={160} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-brand-volt font-mono text-[10px] uppercase tracking-[0.25em] bg-brand-volt/10 border border-brand-volt/20 px-3 py-1 font-bold">
                 Acquisition Notice
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tight">
                MUSETRAP.COM <br/>
                <span className="text-brand-volt italic font-normal">IS FOR SALE</span>
              </h2>
              <p className="text-brand-accent/75 text-xs md:text-sm leading-relaxed font-sans">
                This premium, category-defining exact-match domain name matches high-tier queries for entertainment hubs, creative collective portals, and co-streaming networks. Grab it instantly on GoDaddy.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4 shrink-0 w-full sm:w-auto md:w-full lg:w-auto">
              <a 
                href={godaddyPrimaryUrl} 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noopener noreferrer" 
                className="btn-primary text-center text-[10px] uppercase tracking-[0.2em] font-black px-8 py-4.5 bg-brand-accent text-white flex items-center justify-center gap-2 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <span>Buy it on GoDaddy</span>
                <ExternalLink size={14} className="text-brand-volt" />
              </a>
              <button 
                onClick={openVerificationModal}
                className="btn-secondary text-center text-[9px] uppercase tracking-[0.2em] font-black px-6 py-4 bg-white border border-border text-brand-accent hover:border-brand-volt flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer animate-pulse"
              >
                <Mail size={14} className="text-brand-accent/50" />
                <span>Inquire Privately</span>
              </button>
            </div>
          </div>
        </div>

        {/* SEO-Optimized Display Header */}
        <div className="relative py-16 md:py-24 px-6 overflow-hidden bg-white border border-border">
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-volt to-transparent opacity-40" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-volt/5 via-transparent to-transparent opacity-60 pointer-events-none" />
           
           <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
              <div className="inline-flex items-center gap-2 text-brand-volt font-mono text-[9px] uppercase tracking-[0.4em] bg-brand-volt/5 px-4 py-2 border border-brand-volt/10 font-bold">
                 <Sparkles size={11} />
                 Manhattan Co-Streaming Alliance
              </div>

              <h1 className="text-5xl md:text-8xl font-serif font-black tracking-tight uppercase leading-[0.9] text-brand-accent">
                Suck In <br />
                <span className="text-brand-volt italic font-normal">The Multitudes.</span>
              </h1>
              
              <p className="text-brand-accent/60 text-sm md:text-lg max-w-2xl font-sans leading-relaxed tracking-normal">
                Welcome to Musetrap Manhattan. The leading physical hub concept engineered exclusively for high-production live adult co-broadcasting. Stop streaming isolated in a bedroom. By sharing physical sets, players cross-pollinate fanbases, double concurrent watch-times, and trigger explosive subscriber growth.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                 <a href={godaddyPrimaryUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-[10px] tracking-[0.3em] font-black px-12 py-5 shadow-sm hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                    Acquire musetrap.com
                 </a>
                 <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] text-brand-accent/50 border border-border px-6 py-4.5 bg-neutral-50">
                    <span className="w-2 h-2 bg-brand-volt rounded-full" />
                    SEO Premium Authority Domain
                 </div>
              </div>
           </div>
        </div>

        {/* Dynamic Studio Stats Blueprint */}
        <StatsBar 
          models={MOCK_STATS.activeModels} 
          studios={MOCK_STATS.studiosAvailable} 
          hours={MOCK_STATS.hoursBookedToday}
          support={MOCK_STATS.supportLevel}
        />

        {/* OTHER DOMAINS MY PORTFOLIO (Exact Data from kataf.com with GoDaddy Links) */}
        <section className="bg-white border border-border p-8 md:p-14 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-volt/5 blur-[100px] pointer-events-none" />
          
          <div className="space-y-3 mb-10 border-b border-border pb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-volt flex items-center gap-1.5 font-mono">
               <Globe size={12} /> 
               OUR PREMIUM DOMAIN REGISTRY PORTFOLIO
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tight text-brand-accent">
               Other Premium <span className="text-brand-volt italic font-normal">Domains</span> for Sale
            </h2>
            <p className="text-brand-accent/65 text-xs md:text-sm leading-relaxed max-w-xl">
               See direct verified listings matching other premier search spaces. Each link transfers securely to GoDaddy for instant acquisition transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherDomains.map((domain) => {
              const godaddyLink = `https://www.godaddy.com/domainsearch/find?domainToCheck=${domain.name}`;
              return (
                <div key={domain.name} className="bg-neutral-50 border border-border p-6 flex flex-col justify-between hover:border-brand-volt/40 transition-all duration-300 group">
                  <div className="space-y-2 mb-6">
                    <div className="inline-flex text-[8px] font-mono font-bold text-brand-volt uppercase tracking-widest bg-brand-volt/5 border border-brand-volt/10 px-2.5 py-1">
                      {domain.category}
                    </div>
                    <p className="text-xl md:text-2xl font-mono font-bold text-brand-accent break-all tracking-tight group-hover:text-brand-volt transition-colors">
                      {domain.name}
                    </p>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <a 
                      href={godaddyLink} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 justify-center w-full bg-brand-accent text-white hover:bg-brand-volt py-3 text-[9px] font-black uppercase tracking-widest transition-all duration-300"
                    >
                      <span>Buy on GoDaddy</span>
                      <ExternalLink size={11} className="text-brand-volt" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* BRIGHT SCHOLARLY INTERACTIVE SIMULATION: Reach Multiplier Engine */}
        <section className="bg-white border border-border p-8 md:p-14 relative overflow-hidden shadow-sm">
           <div className="absolute top-0 right-0 w-80 h-80 bg-brand-volt/5 blur-[100px] pointer-events-none" />
           
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                 <div className="space-y-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-volt flex items-center gap-1.5 font-mono">
                       <Star size={12} className="fill-brand-volt" /> 
                       CO-STREAMING MULTIPLIER MODEL
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tight text-brand-accent">
                       Ensemble <span className="text-brand-volt italic font-normal">Reach</span> Simulator
                    </h2>
                    <p className="text-brand-accent/65 text-xs md:text-sm leading-relaxed max-w-xl">
                       Adult performers who collaborate physically capture exponential attention compared to streaming alone. Adjust subscriber ranges below to observe how aggregate social streams leverage mutual feed algorithms.
                    </p>
                 </div>

                 {/* Simulated user range sliders */}
                 <div className="space-y-6 pt-2">
                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-brand-accent/50">
                          <span>YOUR AUDIENCE SIZE</span>
                          <span className="text-brand-volt font-mono">{(performerAFollowers / 1000).toFixed(0)}K Subscribers</span>
                       </div>
                       <input 
                         type="range" 
                         min="10000" 
                         max="1000000" 
                         step="10000"
                         value={performerAFollowers} 
                         onChange={(e) => setPerformerAFollowers(Number(e.target.value))}
                         className="w-full h-1 accent-brand-volt bg-neutral-100 cursor-pointer"
                       />
                    </div>

                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-brand-accent/50">
                          <span>CO-STAR ONE AUDIENCE</span>
                          <span className="text-brand-volt font-mono">{(performerBFollowers / 1000).toFixed(0)}K Fans</span>
                       </div>
                       <input 
                         type="range" 
                         min="10000" 
                         max="1000000" 
                         step="10000"
                         value={performerBFollowers} 
                         onChange={(e) => setPerformerBFollowers(Number(e.target.value))}
                         className="w-full h-1 accent-brand-volt bg-neutral-100 cursor-pointer"
                       />
                    </div>

                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-brand-accent/50">
                          <span>CO-STAR TWO AUDIENCE</span>
                          <span className="text-brand-volt font-mono">{(performerCFollowers / 1000).toFixed(0)}K Fans</span>
                       </div>
                       <input 
                         type="range" 
                         min="10000" 
                         max="1000000" 
                         step="10000"
                         value={performerCFollowers} 
                         onChange={(e) => setPerformerCFollowers(Number(e.target.value))}
                         className="w-full h-1 accent-brand-volt bg-neutral-100 cursor-pointer"
                       />
                    </div>
                 </div>
              </div>

              {/* Multiplier visual box readout */}
              <div className="lg:col-span-5 bg-neutral-50 border border-border p-8 space-y-6 relative rounded-none">
                 <h3 className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-brand-accent/40 border-b border-border pb-3">CO-BROADCASTING INDEX</h3>
                 
                 <div className="space-y-5">
                    <div>
                       <span className="text-[9px] font-black text-brand-accent/40 uppercase tracking-widest block mb-1">AGGREGATE ALIENATED BASE</span>
                       <p className="text-2xl font-serif font-black text-brand-accent">{(collectiveBase / 1000).toFixed(0)}K <span className="text-xs text-brand-accent/30 uppercase tracking-widest font-sans font-normal">Active Fans</span></p>
                    </div>

                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-[9px] font-black text-brand-volt uppercase tracking-widest">ESTIMATED COMPOUND IMPRESSIONS</span>
                          <span className="bg-brand-volt text-white text-[8px] font-bold px-2 py-0.5 rounded-none tracking-widest">4.2X LIFT</span>
                       </div>
                       <p className="text-4xl md:text-5xl font-mono font-black text-brand-volt tracking-tight">{(estimatedSynergyReach / 1000000).toFixed(2)}M</p>
                       <p className="text-[8px] text-brand-accent/40 uppercase tracking-[0.2em] font-black mt-1">Projected group feed impact under physical synergy</p>
                    </div>

                    <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
                       <div>
                          <span className="text-[8px] font-black text-brand-accent/40 uppercase tracking-widest block">DAILY CONVERSION UP</span>
                          <p className="text-xl font-bold text-brand-accent">+{projectedNewSubscribers.toLocaleString()}</p>
                       </div>
                       <div>
                          <span className="text-[8px] font-black text-brand-accent/40 uppercase tracking-widest block">SUBSCRIBER SURGE</span>
                          <p className="text-xl font-bold text-brand-volt">+450%</p>
                       </div>
                    </div>
                 </div>

                 <a href={godaddyPrimaryUrl} target="_blank" rel="noopener noreferrer" className="w-full text-center block text-[10px] uppercase font-bold tracking-widest py-4 bg-brand-accent text-white hover:bg-brand-volt transition-colors">
                    Claim musetrap.com Now
                 </a>
              </div>
           </div>
        </section>

        {/* Live Active Sets in Manhattan Physical Hubs */}
        <section className="space-y-10 border-t border-border pt-16">
           <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-volt font-mono block mb-1.5">
                    Live Session Monitor
                 </span>
                 <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tight">
                    Active <span className="text-brand-volt italic font-normal">Collabs</span> Now Airing
                 </h2>
              </div>
              <p className="text-brand-accent/60 text-xs font-sans max-w-sm leading-relaxed">
                 Top verified performers are currently co-streaming live right now from Musetrap's physical Manhattan suites—boosting viewer counts.
              </p>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {activeCoStreams.map((stream, idx) => (
                <div key={idx} className="bg-white border border-border p-8 flex flex-col justify-between hover:border-brand-volt transition-all duration-300 group relative">
                   <div className="absolute top-0 left-0 w-1 h-full bg-brand-volt" />
                   
                   <div className="flex justify-between items-start mb-6">
                      <div className="space-y-1">
                         <span className="text-[9px] font-mono font-bold text-brand-accent/30 uppercase tracking-widest">{stream.arena}</span>
                         <h4 className="text-xl font-serif font-black uppercase tracking-normal text-brand-accent">{stream.title}</h4>
                      </div>
                      <div className="flex items-center gap-1.5 text-[8px] font-mono font-bold uppercase tracking-widest text-brand-accent/50 border border-border bg-neutral-50 px-2.5 py-1">
                         <Eye size={12} className="text-brand-volt" />
                         {(stream.viewers / 1000).toFixed(1)}K Watching
                      </div>
                   </div>

                   <div className="space-y-3 mb-6">
                      <span className="text-[9px] font-black text-brand-accent/30 uppercase tracking-[0.2em] block">PARTICIPATING CREATORS:</span>
                      <div className="flex flex-wrap gap-2">
                         {stream.performers.map((p, i) => (
                           <span key={i} className="text-[10px] font-bold font-mono tracking-wide text-brand-volt bg-brand-volt/5 border border-brand-volt/10 px-2.5 py-1">
                              {p}
                           </span>
                         ))}
                      </div>
                   </div>

                   <div className="border-t border-border pt-4 flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                      <span className="text-brand-accent/40">GENRE: <span className="text-brand-accent">{stream.genre}</span></span>
                      <span className="text-brand-volt font-mono font-bold">{stream.signupSurge}</span>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Premium Studio Spaces / Arenas Selection */}
        <div className="flex flex-col gap-10 border-t border-border pt-16">
            <div className="space-y-4">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-volt font-mono">Exclusive Production Sets</span>
              <h2 className="text-3xl md:text-5xl font-serif font-black uppercase tracking-tight">The <span className="text-brand-volt italic font-normal">Physical</span> Arenas</h2>
              <p className="text-brand-accent/65 text-xs md:text-sm max-w-xl leading-relaxed">
                 Equipped with high-definition multi-source switchboards, custom-tailored beauty lighting, soundproof chambers, and plush greenrooms for adult duo/trio broadcasts.
              </p>
            </div>

            {/* Area Filtering Tabs */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-border pb-6">
               <div className="flex items-center gap-3 overflow-x-auto pb-4 md:pb-0 scrollbar-hide max-w-full">
                  {MOCK_ROOM_TYPES.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`whitespace-nowrap px-6 py-2.5 text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                        selectedType === type 
                        ? 'bg-brand-accent text-white shadow-sm font-bold' 
                        : 'bg-neutral-100 text-brand-accent/50 hover:text-brand-accent border border-neutral-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
               </div>
               <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-brand-accent/30">
                  <span>SORT FEED:</span>
                  <select className="bg-transparent text-brand-accent focus:outline-none cursor-pointer hover:text-brand-volt transition-colors font-bold uppercase tracking-widest">
                     <option>Popularity</option>
                     <option>Price: Low-High</option>
                     <option>Capacity</option>
                  </select>
               </div>
            </div>

            {/* Arenas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {filteredRooms.map(room => (
                 <ArenaCard key={room.id} room={room} />
               ))}
            </div>

            {/* Premium Guild Alliance CTA */}
            <div className="mt-16 bg-white border border-border p-10 md:p-16 rounded-none relative overflow-hidden">
               <div className="absolute top-0 right-0 w-80 h-80 bg-brand-volt/5 blur-[80px] pointer-events-none" />
               <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-volt font-mono">Verified Adult Network</span>
                     <h2 className="text-4xl md:text-6xl font-serif font-black uppercase leading-[0.9] tracking-tight">Seductive <br /><span className="text-brand-volt italic font-normal">Multipliers.</span></h2>
                     <p className="text-brand-accent/60 leading-relaxed text-xs md:text-sm">
                       Musetrap is more than luxury real-estate in NYC. We hold strict, professional guidelines ensuring full compliance, physical safety, and technical shielding so you can concentrate purely on hosting and connecting high-tier broadcasts.
                     </p>
                     <ul className="space-y-4 pt-2">
                        {[
                          { text: 'Total Performer Privacy & Discreet Staffing' },
                          { text: 'Dedicated Soundproof Suites & Bulletproof IPs' },
                          { text: 'Exclusive physical campus in Midtown Manhattan' }
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wide text-brand-accent/70">
                             <Shield size={16} className="text-brand-volt" />
                             {item.text}
                          </li>
                        ))}
                     </ul>
                     <div className="pt-4">
                       <a href={godaddyPrimaryUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex text-[10px] uppercase font-bold tracking-widest px-10 py-4 font-sans bg-brand-accent text-white">
                          Examine on GoDaddy
                       </a>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=400" className="h-56 w-full object-cover border border-border" alt="" />
                     <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=400" className="h-56 w-full object-cover translate-y-8 border border-border" alt="" />
                  </div>
               </div>
            </div>
        </div>
      </div>

      {isVerificationOpen && (
        <div className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 text-brand-accent">
          <div className="bg-white border-2 border-brand-accent max-w-sm w-full p-6 md:p-8 relative shadow-2xl">
            <button 
              onClick={() => setIsVerificationOpen(false)}
              className="absolute top-4 right-4 text-brand-accent/40 hover:text-brand-volt font-mono text-[9px] uppercase font-bold tracking-widest cursor-pointer border border-border px-2 py-1 bg-transparent hover:bg-neutral-50"
            >
              Close <span>×</span>
            </button>

            <div className="space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-[7.5px] font-black uppercase tracking-[0.25em] text-brand-volt font-mono block">
                  Security Access
                </span>
                <h3 className="text-xl md:text-2xl font-serif font-black uppercase text-brand-accent tracking-tight">
                  Solve to Reveal Contact
                </h3>
              </div>

              <p className="text-brand-accent/60 text-[11px] leading-relaxed font-sans">
                Due to persistent crawl-bots scraping public data, we restrict plain-text email exposure. Please calculate this basic dynamic verification equation to unlock our inbox address.
              </p>

              {!isVerified ? (
                <div className="space-y-4 bg-neutral-50 p-5 border border-border">
                  <div className="flex justify-between items-center bg-white border border-border p-3">
                    <span className="text-[8px] font-mono text-brand-accent/45 uppercase tracking-widest font-black">Equation:</span>
                    <span className="text-sm font-mono font-black text-brand-accent">
                      {mathProblem.num1} + {mathProblem.num2} = ?
                    </span>
                  </div>

                  <div className="space-y-2">
                    <input 
                      type="text"
                      pattern="[0-9]*"
                      inputMode="numeric"
                      placeholder="Calculate result..."
                      value={userAnswer}
                      onChange={(e) => {
                        setUserAnswer(e.target.value);
                        setVerificationError(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleVerifyAnswer();
                        }
                      }}
                      className="w-full bg-white border border-border px-4 py-3 text-xs text-center font-mono focus:outline-none focus:border-brand-volt text-sm"
                    />
                    {verificationError && (
                      <p className="text-brand-volt text-[9px] font-mono uppercase tracking-wider text-center font-bold">
                        Calculated incorrectly. Please try again.
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleVerifyAnswer}
                    className="w-full bg-brand-accent hover:bg-brand-volt text-white text-[9px] uppercase font-black tracking-[0.18em] py-3.5 transition-colors duration-200 cursor-pointer font-mono"
                  >
                    Verify & Reveal Email
                  </button>
                </div>
              ) : (
                <div className="space-y-5 bg-neutral-50 p-5 border border-emerald-500/15 text-center">
                  <div className="flex justify-center mb-1">
                    <span className="text-[8px] font-mono font-black text-emerald-600 uppercase tracking-[0.2em] bg-emerald-50 border border-emerald-200 px-3 py-1 flex items-center gap-1.5 rounded-full">
                      <CheckCircle2 size={10} className="text-emerald-600 animate-pulse" /> Verified Humans Only
                    </span>
                  </div>

                  <div className="space-y-1 bg-white border border-border p-4">
                    <span className="text-[7.5px] font-black text-brand-accent/40 uppercase tracking-widest block font-mono">Primary Contact Address</span>
                    <span className="text-sm md:text-base font-mono font-black text-brand-volt select-all block py-1">
                      {contactEmail}
                    </span>
                  </div>

                  <p className="text-[10px] text-brand-accent/65 leading-normal max-w-xs mx-auto font-sans">
                    Transfer inquiries are processed promptly. Simply tap to copy or launch below.
                  </p>

                  <a 
                    href={`mailto:${contactEmail}?subject=Domain%20Portfolio%20Acquisition%20Inquiry`}
                    className="w-full inline-block bg-brand-accent hover:bg-brand-volt text-white text-center text-[9px] uppercase font-black tracking-[0.18em] py-3.5 transition-colors duration-200 font-mono"
                  >
                    Launch Email Client
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
