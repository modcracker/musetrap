import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe } from 'lucide-react';

export default function SitemapPage() {
  const domainsList = [
    { name: 'musetrap.com', value: '$15,000 - $25,000', tag: 'Creative Hubs & Media Portals' },
    { name: 'ambeth.com', value: '$3,500 - $6,000', tag: 'Premium Brandable female / Abstract' },
    { name: 'appliancecraft.com', value: '$2,800 - $4,800', tag: 'Home Goods & Smart Repair' },
    { name: 'aquaves.com', value: '$3,200 - $5,500', tag: 'Ecology & Hydration Innovation' },
    { name: 'arkba.com', value: '$4,500 - $7,000', tag: 'Abstract Short 5-Letter' },
    { name: 'armycore.com', value: '$3,800 - $6,500', tag: 'Military, Fitness & Gaming Lifestyle' },
    { name: 'arogram.com', value: '$2,500 - $4,200', tag: 'Aromatic & Lifestyle Technologies' },
    { name: 'awesomedom.com', value: '$2,000 - $3,800', tag: 'Web Real Estate & Tech Hub' },
    { name: 'babeport.com', value: '$6,000 - $11,500', tag: 'Adult Entertainment & High-Density Media' },
    { name: 'bakelet.com', value: '$3,000 - $5,200', tag: 'FoodTech & Smart Kitchenware' },
    { name: 'battistas.com', value: '$4,000 - $7,500', tag: 'Legacy Hospitality & Premium Food' },
    { name: 'beamspread.com', value: '$4,500 - $8,000', tag: 'Sensing & Optics Technology' },
    { name: 'bluntgasm.com', value: '$5,000 - $9,500', tag: 'Cannabis Lifestyle & Content' },
    { name: 'caviz.com', value: '$5,500 - $9,000', tag: 'Short Brandable Tech 5-Letter' },
    { name: 'cellbeep.com', value: '$2,800 - $4,500', tag: 'Telecom & Micro-Messaging' },
    { name: 'chosenspot.com', value: '$3,200 - $5,800', tag: 'Hyper-Local Discovery & Travel Guides' },
    { name: 'fockstate.com', value: '$3,500 - $6,000', tag: 'Physics & Advanced Engineering' },
    { name: 'halfstash.com', value: '$3,000 - $5,000', tag: 'FinTech & Micro-Saving Software' },
    { name: 'houseofterra.com', value: '$4,200 - $7,000', tag: 'Ecological Living & Premium Architecture' },
    { name: 'jalh.com', value: '$8,500 - $12,005', tag: 'Premium Short Brandable LLLL' },
    { name: 'kataf.com', value: '$5,000 - $8,000', tag: 'Symmetrical Short LLLLL' },
    { name: 'linkwhore.com', value: '$4,500 - $8,000', tag: 'Publishing & High-Density Networking' },
    { name: 'medizer.com', value: '$7,000 - $11,500', tag: 'MedTech & Digital Health' },
    { name: 'omachines.com', value: '$4,800 - $8,200', tag: 'Industrial Machinery & Automation' },
    { name: 'palmheld.com', value: '$3,500 - $5,800', tag: 'Hardware & Mobile Devices' },
    { name: 'releafcanna.com', value: '$3,800 - $6,400', tag: 'Medical Cannabis & Lifestyle' },
    { name: 'snackcore.com', value: '$2,500 - $4,500', tag: 'Direct Curation & Culinary Goods' },
    { name: 'subhauler.com', value: '$5,000 - $8,500', tag: 'Commercial Shipping & Transport' },
    { name: 'surfmatic.com', value: '$3,200 - $5,400', tag: 'Automated Analytics & Ocean Sports' },
    { name: 'taijan.com', value: '$6,000 - $9,500', tag: 'Short Abstract LLLLLL' },
    { name: 'thrillport.com', value: '$3,600 - $6,100', tag: 'Immersive Travel & High Adventure' },
    { name: 'vegginess.com', value: '$4,000 - $6,800', tag: 'Plant-Based & Healthy Living' },
    { name: 'vehicraft.com', value: '$4,500 - $7,800', tag: 'Smart Automotive & Electric Mobility' },
    { name: 'wikisonic.com', value: '$3,000 - $5,200', tag: 'Acoustics Knowledge & Sound Tech' },
    { name: 'wimsic.com', value: '$5,000 - $8,200', tag: 'Sophisticated Short Brandable' },
    { name: 'zpewand.com', value: '$2,400 - $4,000', tag: 'Alternative Technology & Medical Science' },
    { name: 'neaner.com', value: '$3,000 - $5,500', tag: 'Consumer Digital Goods' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>PORTFOLIO SITE INDEX & XML CRAWL GRAPH</span>
        </div>
        <Link to="/" className="text-slate-300 hover:text-white transition-colors duration-200">
          ← BACK TO PORTFOLIO
        </Link>
      </div>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-16">
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-600 hover:underline">
            <ArrowLeft size={14} /> Return Home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-900 leading-tight">
            System <span className="text-red-600 italic font-medium">Sitemap</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Index map containing search coordinates and live routing anchors for crawlers and registry analysts.
          </p>
        </div>

        {/* Structural Pages Section */}
        <section className="space-y-4 border-t border-slate-200 pt-10">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">Core Navigation Directories</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Link to="/" className="bg-white border border-slate-200 p-5 hover:border-red-600 transition-all duration-200 flex flex-col justify-between h-32 rounded shadow-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Path: /</span>
              <span className="text-sm font-bold text-slate-900 uppercase">Home Hub</span>
            </Link>

            <Link to="/registry" className="bg-white border border-slate-200 p-5 hover:border-red-600 transition-all duration-200 flex flex-col justify-between h-32 rounded shadow-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Path: /registry</span>
              <span className="text-sm font-bold text-slate-900 uppercase">Portfolio Directory</span>
            </Link>
            
            <Link to="/faq" className="bg-white border border-slate-200 p-5 hover:border-red-600 transition-all duration-200 flex flex-col justify-between h-32 rounded shadow-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Path: /faq</span>
              <span className="text-sm font-bold text-slate-900 uppercase">Acquisition FAQ</span>
            </Link>

            <Link to="/terms" className="bg-white border border-slate-200 p-5 hover:border-red-600 transition-all duration-200 flex flex-col justify-between h-32 rounded shadow-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Path: /terms</span>
              <span className="text-sm font-bold text-slate-900 uppercase">Terms of Sale</span>
            </Link>

            <Link to="/privacy" className="bg-white border border-slate-200 p-5 hover:border-red-600 transition-all duration-200 flex flex-col justify-between h-32 rounded shadow-sm">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Path: /privacy</span>
              <span className="text-sm font-bold text-slate-900 uppercase">Privacy Rules</span>
            </Link>
          </div>
        </section>

        {/* Domain Assets XML Graph List */}
        <section className="space-y-4">
          <div className="flex justify-between items-end border-b border-slate-250 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">Indexable Assets ({domainsList.length})</span>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">All Status: Verified Active</span>
          </div>

          <div className="bg-white border border-slate-200 divide-y divide-slate-100 rounded shadow-sm text-sm">
            {domainsList.map((d) => {
              const domainDirectLink = `https://${d.name}`;
              return (
                <div key={d.name} className="p-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-1">
                    <a 
                      href={domainDirectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="text-slate-950 font-bold text-base sm:text-lg block tracking-tight hover:text-red-600 hover:underline"
                    >
                      {d.name}
                    </a>
                    <span className="text-xs sm:text-sm text-slate-500 font-medium italic block">{d.tag}</span>
                  </div>
                  
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                    <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs rounded-full uppercase">
                      {d.value}
                    </span>
                    <a 
                      href={domainDirectLink} 
                      target="_blank" 
                      referrerPolicy="no-referrer"
                      rel="noopener noreferrer" 
                      className="text-red-600 hover:text-red-700 hover:underline font-bold text-xs tracking-wider uppercase flex items-center gap-1 shrink-0"
                    >
                      <span>VISIT DOMAIN →</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Dynamic Verification Action */}
        <div className="bg-slate-50 border border-slate-300 p-8 space-y-4 text-center rounded-lg">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">XML Static Integration Protocols</span>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            This sitemap auto-updates when properties are liquidated, cataloged, or routed to secure buyer transfer accounts.
          </p>
        </div>
      </main>

      <footer className="w-full bg-white border-t border-slate-200 py-10 px-6 shadow-inner">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-xs sm:text-sm text-slate-500 font-semibold">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-900 font-extrabold text-xl hover:text-red-600 transition-all duration-200">M</Link>
            <span>© {new Date().getFullYear()} MUSETRAP CO. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/faq" className="hover:text-red-600 transition-colors">FAQ</Link>
            <span className="text-slate-350">|</span>
            <Link to="/robots" className="hover:text-red-600 transition-colors">ROBOTS.TXT</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
