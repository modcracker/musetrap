/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import DomainPortfolioPage from './pages/DomainPortfolioPage';
import RegistryPage from './pages/RegistryPage';
import FAQPage from './pages/FAQPage';
import SitemapPage from './pages/SitemapPage';
import SitemapXmlPage from './pages/SitemapXmlPage';
import RobotsPage from './pages/RobotsPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';

function CanonicalAndTitleManager() {
  const location = useLocation();

  useEffect(() => {
    // Correct the canonical element to tell bots which principal page is active
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    const cleanUrl = `https://musetrap.com${location.pathname}${location.search}`;
    canonicalLink.setAttribute('href', cleanUrl);

    // Set page title index structure corresponding to active node route
    let titleStr = "MUSETRAP CO. | Premium Digital Domain Assets Registry";
    switch (location.pathname) {
      case "/":
        titleStr = "MUSETRAP CO. | Premium Digital Domain Assets Portfolio";
        break;
      case "/registry":
        titleStr = "Premium Domain Registry & Search | MUSETRAP CO.";
        break;
      case "/faq":
        titleStr = "Frequently Asked Questions & Domain Escrow | MUSETRAP CO.";
        break;
      case "/terms":
        titleStr = "Terms of Service & Domain Escrow - Digital Sales | MUSETRAP CO.";
        break;
      case "/privacy":
        titleStr = "Privacy Policy & Compliance Directive | MUSETRAP CO.";
        break;
      case "/sitemap":
        titleStr = "Site Map & Directory | MUSETRAP CO.";
        break;
      case "/sitemap.xml":
        titleStr = "Machine-Readable XML Sitemap Index | MUSETRAP CO.";
        break;
      case "/robots":
      case "/robots.txt":
        titleStr = "Robots.txt Rules & Bot Crawler Map | MUSETRAP CO.";
        break;
    }
    document.title = titleStr;
  }, [location]);

  return null;
}

export default function App() {
  return (
    <Router>
      <CanonicalAndTitleManager />
      <Routes>
        <Route path="/" element={<DomainPortfolioPage />} />
        <Route path="/registry" element={<RegistryPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/sitemap.xml" element={<SitemapXmlPage />} />
        <Route path="/robots" element={<RobotsPage />} />
        <Route path="/robots.txt" element={<RobotsPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<DomainPortfolioPage />} />
      </Routes>
      <Analytics />
    </Router>
  );
}
