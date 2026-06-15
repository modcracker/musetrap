import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  ExternalLink, 
  Mail, 
  ShieldCheck, 
  ArrowRight,
  Info,
  CheckCircle2,
  Sparkles,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';

export default function DomainPortfolioPage() {
  const primaryDomain = "musetrap.com";
  
  const _emailUser = "info";
  const _emailHost = "musetrap.com";
  const contactEmail = `${_emailUser}@${_emailHost}`;

  // Teaser featured assets (subset of full collection)
  const featuredTeasers = [
    { name: 'ambeth.com', category: 'Premium Brandable female / Abstract', value: '$3,500 - $6,000', tag: 'Luxury / Cosmetics' },
    { name: 'medizer.com', category: 'MedTech & Digital Health', value: '$7,000 - $11,500', tag: 'Prescriptions / Telemedicine' },
    { name: 'fockstate.com', category: 'Physics & Advanced Engineering', value: '$3,500 - $6,000', tag: 'Quantum / Deep Tech' }
  ];

  const [isVerificationOpen, setIsVerificationOpen] = React.useState<boolean>(false);
  const [mathProblem, setMathProblem] = React.useState<{ num1: number; num2: number; answer: number }>({ num1: 5, num2: 4, answer: 9 });
  const [userAnswer, setUserAnswer] = React.useState<string>('');
  const [verificationError, setVerificationError] = React.useState<boolean>(false);
  const [isVerified, setIsVerified] = React.useState<boolean>(false);

  const openVerificationModal = () => {
    const num1 = Math.floor(Math.random() * 8) + 3; // 3 - 10
    const num2 = Math.floor(Math.random() * 8) + 2; // 2 - 9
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between overflow-x-hidden">
      
      {/* SECURE TOP BANNER */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex flex-wrap justify-between items-center gap-4 text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
          <span>Exclusive Domain Portfolio Hub</span>
        </div>
        <div className="flex items-center gap-6 text-slate-300">
          <span className="hidden md:inline">High Legibility Clean Layout</span>
          <button 
            onClick={openVerificationModal}
            className="text-red-400 hover:text-white transition-colors duration-200 font-bold uppercase tracking-wide cursor-pointer bg-transparent border-none py-1"
          >
            VERIFY HUMAN ACCESS
          </button>
        </div>
      </div>

      {/* SYSTEM HEADER AND ROUTER TABS */}
      <header className="w-full bg-white border-b border-slate-200 py-6 px-6 relative z-10 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <Link to="/" className="flex items-center gap-3 text-slate-900 font-bold text-3xl tracking-tight select-none">
            <span>MUSETRAP</span>
            <span className="text-xs font-bold uppercase bg-red-100 text-red-700 px-3 py-1 border border-red-200 rounded">PORTFOLIO</span>
          </Link>
          <nav className="flex flex-wrap justify-center items-center gap-2 sm:gap-6 text-sm md:text-base font-bold text-slate-600">
            <Link to="/" className="px-3.5 py-2 text-red-600 border-b-2 border-red-600">HOME</Link>
            <Link to="/registry" className="px-3.5 py-2 hover:text-slate-900 transition-colors">REGISTRY</Link>
            <Link to="/faq" className="px-3.5 py-2 hover:text-slate-900 transition-colors">FAQ</Link>
            <Link to="/terms" className="px-3.5 py-2 hover:text-slate-900 transition-colors">TERMS</Link>
            <Link to="/privacy" className="px-3.5 py-2 hover:text-slate-900 transition-colors">PRIVACY</Link>
          </nav>
        </div>
      </header>

      {/* MAIN LAYOUT CONTAINER */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 md:py-20 space-y-24 md:space-y-32">
        
        {/* HERO ANCHOR BLOCK */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto space-y-8 pt-4 relative"
        >
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent pointer-events-none" />

          <div className="inline-flex items-center gap-2 text-red-700 font-bold text-xs uppercase tracking-wide bg-red-50 border border-red-200 px-4 py-2 rounded">
            <Sparkles size={14} className="text-red-600" />
            <span>Premium Curated Digital Space</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-slate-900">
            MUSETRAP.COM<br />
            <span className="text-red-600 font-semibold text-2xl sm:text-3xl md:text-4xl tracking-normal block mt-2">is open for acquisition</span>
          </h1>
          
          <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Own the category-defining digital brand instantly. Highly pristine domain pedigree, organic recall, and optimized for global media, entertainment hubs, or tech networks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a 
              href={`https://www.godaddy.com/domainsearch/find?domainToCheck=${primaryDomain}`}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-slate-900 text-white hover:bg-red-600 px-8 py-4.5 text-base font-bold uppercase tracking-wide transition-all duration-200 flex items-center justify-center gap-2.5 rounded shadow"
            >
              <span>Instant Transfer GoDaddy</span>
              <ExternalLink size={16} />
            </a>
            
            <button 
              onClick={openVerificationModal}
              className="w-full sm:w-auto bg-white border border-slate-300 hover:border-red-600 px-8 py-4.5 text-base font-bold uppercase tracking-wide text-slate-800 hover:text-red-600 transition-all duration-200 flex items-center justify-center gap-2.5 rounded shadow"
            >
              <Mail size={16} />
              <span>Inquire Secretly</span>
            </button>
          </div>
        </motion.section>

        {/* TEASER 1: PRIMARY ASSET DETAILED TEASER CARD */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white border border-slate-200 p-8 md:p-12 relative overflow-hidden rounded-lg shadow-sm"
        >
          <div className="absolute top-0 left-0 w-2 h-full bg-red-600" />
          <div className="absolute -top-12 -right-12 text-slate-100 pointer-events-none select-none">
            <Globe size={220} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded">
                  Crown Property
                </span>
                <span className="text-sm text-slate-600 font-semibold flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded">
                  <ShieldCheck size={14} className="text-red-600" /> Full Escrow Security Guarantee
                </span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
                musetrap.com
              </h2>
              
              <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl">
                The ultimate brand umbrella for creative agencies, international design collectives, premium content ecosystems, or dynamic web properties. Unencumbered and ready for DNS mapping.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-md">
                <div className="bg-slate-50 p-4 border border-slate-200 rounded">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Valuation range</span>
                  <span className="text-base sm:text-lg font-bold text-slate-950">$15K - $25K</span>
                </div>
                <div className="bg-slate-50 p-4 border border-slate-200 rounded flex flex-col justify-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Push Speed</span>
                  <span className="text-sm font-bold text-red-600 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse" /> Immediate
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 md:p-8 space-y-6 text-center rounded">
              <span className="text-sm font-bold uppercase tracking-wider text-slate-500 block border-b border-slate-200 pb-3">
                Escrow Gateway
              </span>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Secure immediate registrar pushes through ICANN accredited transfers. Fully safe and guaranteed.
              </p>
              <div className="space-y-3 pt-2">
                <a 
                  href={`https://www.godaddy.com/domainsearch/find?domainToCheck=${primaryDomain}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="w-full text-center block bg-slate-900 hover:bg-red-600 text-white text-sm font-bold uppercase tracking-wide py-4 transition-colors duration-200 rounded shadow"
                >
                  Direct Secure Buyout
                </a>
                <button 
                  onClick={openVerificationModal}
                  className="w-full text-center block bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-sm font-bold uppercase tracking-wide py-4 transition-colors duration-200 cursor-pointer rounded"
                >
                  Propose Corporate Offer
                </button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* TEASER 2: ANIMATED CURATED REGISTRY CATALOG PREVIEW */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Registry Highlight</span>
              <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900">Features from <span className="text-red-600 italic font-medium">the Inventory</span></h3>
              <p className="text-slate-600 text-sm md:text-base max-w-sm">A brief window into our 37 active dot-com digital properties.</p>
            </div>
            <Link 
              to="/registry" 
              className="text-red-700 hover:text-slate-900 hover:border-slate-300 transition-colors text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0 bg-red-50 border border-red-200 px-4 py-2.5 rounded"
            >
              <span>VIRTUAL DIRECTORY (37 Total)</span>
              <ArrowRight size={14} className="animate-pulse" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featuredTeasers.map((t) => (
              <motion.div 
                whileHover={{ y: -5, borderColor: '#DC2626' }}
                key={t.name}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between min-h-[180px] transition-all duration-300 rounded"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold uppercase text-red-600">
                    <span>{t.tag}</span>
                    <Globe size={14} className="text-slate-400" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-900 lowercase tracking-tight break-all">
                    <a 
                      href={`https://${t.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="hover:text-red-700 hover:underline"
                    >
                      {t.name}
                    </a>
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 italic leading-tight">
                    {t.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* MASSIVE MOTION CTA LINK TO CATALOG */}
          <Link to="/registry" className="block relative group overflow-hidden border border-slate-300 bg-white hover:border-red-600 p-8 text-center transition-all duration-300 rounded">
            <div className="absolute inset-y-0 left-0 bg-red-50/50 transition-all duration-300 ease-out group-hover:w-full w-0" />
            <span className="relative z-10 text-sm sm:text-base font-bold uppercase tracking-wider text-slate-800 group-hover:text-red-700 transition-colors flex items-center justify-center gap-2">
              <span>EXPLORE THE COMPLETE 37-ASSET INDEX</span>
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>
        </motion.section>

        {/* TEASER 3: IMMERSIVE ESCROW PROTOCOL EXPLANATION */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-t border-slate-200 pt-16"
        >
          <div className="md:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Safe Transfer Protocols</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 leading-tight">Secured Escrow & Institutional Escrow Holding</h3>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              We leverage premium ICANN-accredited partners to completely defend buyers. Funds are placed into high-grade neutral custodian vaults prior to registries releasing Authorization Codes, creating a fully protected transfer environment.
            </p>
            <div className="flex gap-4 pt-1 text-sm font-bold">
              <Link to="/terms" className="text-red-600 hover:underline hover:text-red-700 uppercase tracking-light flex items-center gap-1">
                <span>View Escrow Conditions</span>
                <ArrowUpRight size={14} />
              </Link>
              <span className="text-slate-300">|</span>
              <Link to="/faq" className="text-slate-600 hover:text-red-600 hover:underline uppercase tracking-light flex items-center gap-1">
                <span>Domain transfer FAQ</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 bg-white border border-slate-200 p-8 space-y-5 rounded">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block border-b border-slate-200 pb-3">Supported Custodians</span>
            
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex justify-between items-center bg-slate-50 px-4 py-3 border border-slate-100 rounded">
                <span className="font-extrabold text-slate-700 uppercase">GODADDY REGISTRY</span>
                <span className="text-emerald-700 font-bold tracking-wider">IMMEDIATE</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 px-4 py-3 border border-slate-100 rounded">
                <span className="font-extrabold text-slate-700 uppercase">ESCROW.COM SECURE</span>
                <span className="text-red-600 font-bold tracking-wider">CUSTOM ROUTE</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 px-4 py-3 border border-slate-100 rounded">
                <span className="font-extrabold text-slate-700 uppercase">DAN.COM / HECHTER</span>
                <span className="text-slate-600 tracking-wider font-bold">ACCREDITED</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* TEASER 4: QUICK ACCESS KEY ACCESS ACCENT */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-slate-900 text-white p-8 md:p-14 relative overflow-hidden text-center space-y-6 rounded-lg shadow-md"
        >
          {/* Decorative background grid effect */}
          <div className="absolute inset-0 bg-[radial-gradient(#DC2626_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

          <div className="max-w-md mx-auto space-y-4 relative z-10">
            <div className="w-12 h-12 bg-red-600/15 border border-red-500/30 rounded-full flex items-center justify-center text-red-500 mx-auto animate-pulse">
              <Lock size={20} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-400 block">HUMAN VERIFIED REVELATION</span>
            <h3 className="text-xl md:text-3xl font-extrabold text-white uppercase tracking-tight leading-tight">Unlock direct registry coordinates</h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              To obstruct scraping aggregators and direct email sweepers, we deploy dynamic equations. Verify instantly to capture our inbox coordinates.
            </p>
            <div className="pt-2">
              <button 
                onClick={openVerificationModal}
                className="bg-white text-slate-950 hover:bg-red-600 hover:text-white px-8 py-4 text-sm font-bold uppercase tracking-wide transition-colors duration-200 cursor-pointer rounded"
              >
                Access verification gate
              </button>
            </div>
          </div>
        </motion.section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-white border-t border-slate-200 py-10 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* Main Footer Links & Brand Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-550 font-semibold text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <Link to="/" className="text-slate-900 font-extrabold text-xl hover:text-red-600 transition-all duration-200 uppercase">M</Link>
              <span>© {new Date().getFullYear()} MUSETRAP CO.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs uppercase text-slate-600">
              <Link to="/sitemap" className="hover:text-red-600 transition-colors">SITEMAP</Link>
              <span className="text-slate-200">/</span>
              <Link to="/sitemap.xml" className="hover:text-red-600 transition-colors">SITEMAP.XML</Link>
              <span className="text-slate-200">/</span>
              <Link to="/robots" className="hover:text-red-600 transition-colors">ROBOTS RULES</Link>
              <span className="text-slate-200">/</span>
              <Link to="/robots.txt" className="hover:text-red-600 transition-colors">ROBOTS.TXT</Link>
              <span className="text-slate-200">/</span>
              <Link to="/faq" className="hover:text-red-600 transition-colors">FAQ</Link>
              <span className="text-slate-200">/</span>
              <Link to="/terms" className="hover:text-red-600 transition-colors">TERMS</Link>
              <span className="text-slate-200">/</span>
              <Link to="/privacy" className="hover:text-red-600 transition-colors">PRIVACY</Link>
              <span className="text-slate-300">|</span>
              <button 
                onClick={openVerificationModal} 
                className="hover:text-red-600 transition-colors uppercase cursor-pointer text-xs font-bold bg-transparent border-none p-0 text-slate-705"
              >
                CONTACT OWNER
              </button>
            </div>
          </div>

          {/* FEELIZE AI PROMOTIONAL BUBBLE AT THE VERY BOTTOM */}
          <div className="flex justify-center pt-6 border-t border-slate-100">
            <a 
              href="https://feelize.com/start" 
              target="_blank" 
              rel="noopener noreferrer" 
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-x-3 px-5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-red-600/40 rounded-full transition-all duration-200 text-center shadow-sm group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">Website Created with Feelize AI</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-[11px] font-extrabold text-slate-500 group-hover:text-red-600 uppercase tracking-wider transition-colors">
                Start yours free →
              </span>
            </a>
          </div>

        </div>
      </footer>

      {/* VERIFICATION MODAL PORTAL */}
      {isVerificationOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-300 max-w-sm w-full p-6 md:p-8 relative shadow-2xl animate-fade-in text-slate-900 rounded-lg">
            <button 
              onClick={() => setIsVerificationOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-600 text-xs font-bold uppercase tracking-wide cursor-pointer border border-slate-200 px-3 py-1.5 bg-white hover:bg-slate-50 rounded"
            >
              Close ×
            </button>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">
                  Security Access
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold uppercase text-slate-900 tracking-tight">
                  Solve to Reveal Contact
                </h3>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Due to persistent crawl-bots scraping public data, we restrict plain-text email exposure. Please calculate this basic dynamic verification equation to unlock our inbox address.
              </p>

              {!isVerified ? (
                <div className="space-y-4 bg-slate-50 p-5 border border-slate-200 rounded">
                  <div className="flex justify-between items-center bg-white border border-slate-200 p-3.5 rounded">
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-extrabold">Equation:</span>
                    <span className="text-base font-bold text-slate-950">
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
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-center font-bold focus:outline-none focus:border-red-600 rounded"
                    />
                    {verificationError && (
                      <p className="text-red-600 text-xs text-center font-bold">
                        Calculated incorrectly. Please try again.
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleVerifyAnswer}
                    className="w-full bg-slate-900 hover:bg-red-600 text-white text-sm font-bold uppercase tracking-wide py-3.5 transition-colors duration-200 cursor-pointer rounded"
                  >
                    Verify & Reveal Email
                  </button>
                </div>
              ) : (
                <div className="space-y-5 bg-emerald-50 p-5 border border-emerald-200 text-center rounded">
                  <div className="flex justify-center mb-1">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 flex items-center gap-1.5 rounded-full">
                      <CheckCircle2 size={12} className="text-emerald-600 animate-pulse" /> Verified Human
                    </span>
                  </div>

                  <div className="space-y-1 bg-white border border-emerald-300 p-4 rounded shadow-sm">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Primary Contact Address</span>
                    <span className="text-base sm:text-lg font-bold text-red-600 select-all block py-1 font-sans">
                      {contactEmail}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                    Transfer inquiries are generally processed within 12 business hours. Simply tap to copy or launch below.
                  </p>

                  <a 
                    href={`mailto:${contactEmail}?subject=Domain%20Portfolio%20Acquisition%20Inquiry`}
                    className="w-full inline-block bg-slate-900 hover:bg-red-600 text-white text-center text-sm font-bold uppercase tracking-wide py-3.5 transition-colors duration-200 rounded"
                  >
                    Launch Email Client
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
