import React from 'react';
import { HelpCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FAQPage() {
  const faqs = [
    {
      q: "How does the domain transfer process work?",
      a: "All domain transactions are secured via authorized registrars (such as GoDaddy Registry) or Escrow.com. Upon receipt of payment, we trigger an immediate registrar push or provide an auth/EPP code. Transfer completion typically occurs within 1–12 business hours."
    },
    {
      q: "Which escrow and registrar platforms are supported?",
      a: "We support major accredited escrow platforms including Escrow.com, GoDaddy Brokerage, and Dan.com. These institutions secure the acquisition capital and release it to our administration only after you have confirmed full control and DNS routing of the domain."
    },
    {
      q: "Are the listed domain prices open to negotiation?",
      a: "While our valuation estimate is grounded in strict liquidity metrics, category-dominance, and search keyword performance, our brokers accept reasonable corporate acquisition offers. You can submit proposals for review by selecting the 'Inquire Privately' options."
    },
    {
      q: "Are there any administrative holds or trademark issues?",
      a: "No. Every digital asset listed in the Musetrap portfolio has been rigorously audited. They possess clean, unencumbered histories, premium DNS health, and zero active system alerts, ensuring immediate international trademark safety."
    },
    {
      q: "Why should I acquire a premium .com domain over alternative TLDs?",
      a: "Global dot-com addresses possess the highest baseline trust, automatic user navigation, brand weight, and search engine preference. Acquiring an industry-authoritative exact match substantially lowers ongoing paid-ad acquisition overhead."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse" />
          <span>PORTFOLIO FAQ & SECURE ESCROW PROTOCOLS</span>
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Acquisition <span className="text-red-600 italic font-medium">FAQ</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Everything you need to know about purchasing and routing premium digital brand names from our portfolio catalog securely.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-10 space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="space-y-4 bg-white border border-slate-200 p-6 md:p-8 hover:border-red-600/30 transition-all duration-200 rounded shadow-sm">
              <div className="flex items-start gap-3">
                <HelpCircle size={18} className="text-red-600 mt-0.5 shrink-0" />
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-slate-900">
                  {faq.q}
                </h3>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed pl-7.5">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic Verification Action */}
        <div className="bg-slate-900 text-white p-8 space-y-5 text-center rounded-lg shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-red-400 block">Have another domain question?</span>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Our expert domain brokers can handle alternative escrow queries, volume acquisitions, or multi-asset package proposals.
          </p>
          <div className="pt-2">
            <Link to="/" className="inline-block bg-white text-slate-950 hover:bg-red-600 hover:text-white text-xs sm:text-sm font-bold uppercase tracking-wide px-6 py-3 transition-colors duration-200 rounded shadow">
              Inquire Registry
            </Link>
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
            <Link to="/robots" className="hover:text-red-600 transition-colors">ROBOTS.TXT</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
