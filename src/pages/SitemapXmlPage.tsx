import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal, Copy, Download, Check, Shield } from 'lucide-react';

export default function SitemapXmlPage() {
  const [copied, setCopied] = React.useState(false);

  const sitemapXmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Core Structural Pages -->
  <url>
    <loc>https://musetrap.com/</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.00</priority>
  </url>
  <url>
    <loc>https://musetrap.com/registry</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.90</priority>
  </url>
  <url>
    <loc>https://musetrap.com/faq</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>https://musetrap.com/terms</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.50</priority>
  </url>
  <url>
    <loc>https://musetrap.com/privacy</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.50</priority>
  </url>
  <url>
    <loc>https://musetrap.com/robots.txt</loc>
    <lastmod>2026-06-15</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.30</priority>
  </url>

  <!-- Premium Domain Catalog index nodes mapped for search robots and AI crawler engines -->
  <url><loc>https://musetrap.com/registry?search=musetrap.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=ambeth.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=appliancecraft.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=aquaves.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=arkba.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=armycore.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=arogram.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=awesomedom.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=babeport.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=bakelet.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=battistas.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=beamspread.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=bluntgasm.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=caviz.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=cellbeep.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=chosenspot.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=fockstate.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=halfstash.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=houseofterra.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=jalh.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=kataf.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=linkwhore.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=medizer.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=omachines.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=palmheld.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=releafcanna.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=snackcore.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=subhauler.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=surfmatic.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=taijan.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=thrillport.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=vegginess.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=vehicraft.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=wikisonic.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=wimsic.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=zpewand.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://musetrap.com/registry?search=neaner.com</loc><priority>0.85</priority><changefreq>weekly</changefreq></url>
</urlset>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sitemapXmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([sitemapXmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner info bar */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>SITEMAP.XML SCHEMA & PROTOCOL METADATA ENGINE</span>
        </div>
        <Link to="/" className="text-slate-300 hover:text-white transition-colors duration-200">
          ← BACK TO PORTFOLIO
        </Link>
      </div>

      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-12">
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-600 hover:underline">
            <ArrowLeft size={14} /> Return Home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-900 leading-tight">
            Sitemap <span className="text-red-600 italic font-medium">XML Document</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            Machine-interpretable index structure formulated dynamically for high-frequency AI LLM indexer retrieval (GPTBot, ClaudeBot, Google-Extended) and search crawlers.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 p-5 rounded space-y-2.5 shadow-sm">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block font-sans">
              // SEARCH PRIORITY WIDGET
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              Main landing pages hold high Priority weighting (<code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-[10px]">1.00</code>), while mapped premium domains carry (<code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-[10px]">0.85</code>) indexation weight.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded space-y-2.5 shadow-sm">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block font-sans">
              // COLD AI SEARCH ENGINE SYNC
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              Expressly crafted to enable rapid lookup in retrieval augmented generation pipelines used by OpenAI, Anthropic, and Google search layers.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded space-y-2.5 shadow-sm">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block font-sans">
              // METADATA PARSING LEVEL
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              Valid schema coordinates conform fully to standard index configurations defined in the <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-[10px]">sitemaps.org</code> protocol specification.
            </p>
          </div>
        </div>

        {/* XML Raw Viewer Container */}
        <div className="bg-slate-900 text-slate-100 rounded border border-slate-850 overflow-hidden shadow-lg">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3 text-xs tracking-wider uppercase font-extrabold">
            <div className="flex items-center gap-2 text-slate-300">
              <Terminal size={14} className="text-red-500" />
              <span>SITEMAP.XML GRAPH SOURCE</span>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={handleCopy}
                className="text-slate-300 hover:text-white transition-colors duration-150 cursor-pointer text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 border border-slate-700 bg-slate-800/40 rounded flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-emerald-500" />
                    <span>COPIED CODE</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>COPY SOURCE</span>
                  </>
                )}
              </button>

              <button 
                onClick={handleDownload}
                className="text-red-400 hover:text-white transition-colors duration-150 cursor-pointer text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 border border-red-500/20 bg-red-500/5 rounded flex items-center gap-1.5"
              >
                <Download size={12} />
                <span>DOWNLOAD FILE</span>
              </button>
            </div>
          </div>
          
          <pre className="p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed text-slate-300 max-h-[460px] overflow-y-auto select-all font-mono">
            {sitemapXmlContent}
          </pre>
        </div>
      </main>

      <footer className="w-full bg-white border-t border-slate-200 py-10 px-6 shadow-inner">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6 text-xs sm:text-sm text-slate-500 font-semibold">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-slate-900 font-extrabold text-xl hover:text-red-600 transition-all duration-200">M</Link>
            <span>© {new Date().getFullYear()} MUSETRAP CO. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/sitemap" className="hover:text-red-600 transition-colors">SITEMAP DIRECTORY</Link>
            <span className="text-slate-300">|</span>
            <Link to="/robots.txt" className="hover:text-red-600 transition-colors">ROBOTS RULES</Link>
            <span className="text-slate-300">|</span>
            <Link to="/faq" className="hover:text-red-600 transition-colors">FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
