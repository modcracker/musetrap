import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      {/* Top Banner */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex justify-between items-center text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>MUSETRAP CO. TERMS OF SALE AGREEMENT</span>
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
            Terms of <span className="text-red-600 italic font-medium">Sale</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Legal protocols governing digital property acquisition, payment processing, escrow lock periods, and domain delivery.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">1.</span> Transaction Legitimacy
            </h3>
            <p>
              By accessing our registry and initiating an acquisition inquiry or completing a direct purchase via GoDaddy Registry, you acknowledge that all domain names offered by Musetrap Co. are distinct, registered assets possessing pristine DNS history and zero administrative obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">2.</span> Escrow Conditions
            </h3>
            <p>
              To safeguard both buyer and registry capital, we utilize third-party verified escrow holding routes (Escrow.com) or official major registrar broker systems on all manual transactions. Real-time bank wire clearances are held securely in verified bank vaults and released to our accounts strictly after the domain has been verified on your name servers.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">3.</span> Delivery and Intercontinental Push Timeframes
            </h3>
            <p>
              Once a payment is certified, our registry administrator initiates deep registration pushes. Account-to-account (GoDaddy to GoDaddy) transfers are typically cleared in under 2 hours. Regional registrar transfers depend on receiving ICANN Auth-Codes and might require up to 48 hours relative to external registrar processing parameters.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide flex items-center gap-2">
              <span className="text-red-600">4.</span> Refund Boundaries
            </h3>
            <p>
              Due to the unique, non-duplicable structural nature of digital real estate assets, all confirmed acquisition pushes and registrar transfers are final, irreversible, and non-refundable. Buyers are encouraged to complete extensive trademark research prior to triggering settlement payouts.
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
            <Link to="/privacy" className="hover:text-red-600 transition-colors">PRIVACY POLICY</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
