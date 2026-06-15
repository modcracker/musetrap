/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DomainPortfolioPage from './pages/DomainPortfolioPage';
import RegistryPage from './pages/RegistryPage';
import FAQPage from './pages/FAQPage';
import SitemapPage from './pages/SitemapPage';
import SitemapXmlPage from './pages/SitemapXmlPage';
import RobotsPage from './pages/RobotsPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';

export default function App() {
  return (
    <Router>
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
    </Router>
  );
}
