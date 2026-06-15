import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function RobotsPage() {
  const robotsDirectives = `# robots.txt generated dynamically for MUSETRAP CO.
# Last updated: June 15, 2026

User-agent: *
Allow: /
Allow: /faq
Allow: /registry
Allow: /sitemap
Allow: /terms
Allow: /privacy
Disallow: /admin
Disallow: /login
Disallow: /*_verification
Disallow: /api/

# Sitemap location
Sitemap: https://musetrap.com/sitemap`;

  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(robotsDirectives);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>ROBOTS.TXT CRAWL CONTROL GRAPH RULES</span>
        </div>
        <Link to="/" className="text-slate-300 hover:text-white transition-colors duration-200">
          ← BACK TO PORTFOLIO
        </Link>
      </div>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-12">
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-600 hover:underline">
            <ArrowLeft size={14} /> Return Home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-900 leading-tight">
            Robots <span className="text-red-600 italic font-medium">Directives</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Standard directives indicating system indexing guidelines, exclusion mappings, and indexation coordinates for automated crawlers and AI aggregators.
          </p>
        </div>

        {/* Text Representation Block */}
        <div className="bg-slate-900 text-slate-100 rounded border border-slate-850 overflow-hidden shadow-lg">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex justify-between items-center text-xs tracking-wider uppercase font-extrabold">
            <div className="flex items-center gap-2 text-slate-300">
              <Terminal size={14} className="text-red-500" />
              <span>ROBOTS.TXT SYSTEM CODE</span>
            </div>
            <button 
              onClick={handleCopy}
              className="text-red-400 hover:text-white transition-colors duration-150 cursor-pointer text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 border border-red-500/20 bg-red-500/5 rounded"
            >
              {copied ? "COPIED ✅" : "COPY CODE"}
            </button>
          </div>
          <pre className="p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed text-slate-200 select-all font-mono">
            {robotsDirectives}
          </pre>
        </div>

        {/* Guidance block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="bg-white border border-slate-200 p-6 space-y-3 rounded shadow-sm">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Allowed Nodes</span>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We permit full indexing of domain listings, FAQ structures, sitemap nodes, and public secure transfer pages to help buyers locate premium naming solutions on search metrics.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-6 space-y-3 rounded shadow-sm">
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Scraper Protection</span>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To defend our team from aggressive address extraction bots and email scrapers, we explicitly block indexation of admin nodes, math security layers, and API response pathways.
            </p>
          </div>
        </div>
      </main>

      <footer className="w-full bg-white border-t border-slate-200 py-10 px-6 shadow-inner">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-xs sm:text-sm text-slate-500 font-semibold">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-900 font-extrabold text-xl hover:text-red-600 transition-all duration-200">M</Link>
            <span>© {new Date().getFullYear()} MUSETRAP CO. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/sitemap" className="hover:text-red-600 transition-colors">SITEMAP</Link>
            <span className="text-slate-300">|</span>
            <Link to="/faq" className="hover:text-red-600 transition-colors">FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
