import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>MUSETRAP CO. EUROPEAN & SWISS DATA PROTECTION POLICY</span>
        </div>
        <Link to="/" className="text-slate-300 hover:text-white transition-colors duration-200">
          ← BACK TO PORTFOLIO
        </Link>
      </div>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-10">
        <div className="space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-600 hover:underline">
            <ArrowLeft size={14} /> Return Home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-900 leading-tight">
            Privacy <span className="text-red-600 italic font-medium">Policy</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Strict non-tracking parameters, browser state, security access verifications, and information handling rules.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">1.</span> Commitment to Non-Tracking
            </h3>
            <p>
              Consistent with our pure Swiss design code, this domain portfolio registry respects visitor autonomy. We do not integrate dark patterns, tracking beacons, pixel integrations, or continuous remote database sessions. Your browser footprint stays locally sandboxed in active memory.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">2.</span> Verification Access Security
            </h3>
            <p>
              To protect the registry’s contact addresses from crawler scrapers and algorithmic abuse, we check visitor legitimacy using visual equation gates. These calculations happen client-side and do not write permanent logs to any telemetry systems.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">3.</span> Third-Party Registrar Security APIs
            </h3>
            <p>
              We link out to verified direct acquirers (such as GoDaddy). When you query a listing using their paths, you coordinate your purchase according to GoDaddy's direct data protection covenants. We strongly encourage checking their privacy charters before triggering remote payments.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">4.</span> Contact Rights and Opt-Out
            </h3>
            <p>
              All acquisition emails received by our administration team are maintained securely in a restricted offline mail system. We delete correspondence upon completion of the registrar transfer protocols, unless corporate tax regulations necessitate periodic archive retention.
            </p>
          </section>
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
            <Link to="/terms" className="hover:text-red-600 transition-colors">TERMS OF SALE</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
