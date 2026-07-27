/** * @license * SPDX-License-Identifier: Apache-2.0 */
import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Preloader } from './components/Preloader';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Services = lazy(() => import('./pages/Services').then(m => ({ default: m.Services })));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail').then(m => ({ default: m.ServiceDetail })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const Industries = lazy(() => import('./pages/Industries').then(m => ({ default: m.Industries })));
const DueDates = lazy(() => import('./pages/DueDates').then(m => ({ default: m.DueDates })));
const Search = lazy(() => import('./pages/Search').then(m => ({ default: m.Search })));
const Privacy = lazy(() => import('./pages/Legal').then(m => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Legal').then(m => ({ default: m.Terms })));
const Disclaimer = lazy(() => import('./pages/Legal').then(m => ({ default: m.Disclaimer })));
const KnowledgeCenter = lazy(() => import('./pages/KnowledgeCenter').then(m => ({ default: m.KnowledgeCenter })));
const CalculatorDetail = lazy(() => import('./pages/CalculatorDetail').then(m => ({ default: m.CalculatorDetail })));
const ActsRules = lazy(() => import('./pages/ActsRules').then(m => ({ default: m.ActsRules })));
const Faqs = lazy(() => import('./pages/Faqs').then(m => ({ default: m.Faqs })));

// Loading component
const PageLoader = () => (
  <div className="w-full min-h-[50vh] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-slate-100 border-t-navy-900 rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Preloader>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:id" element={<ServiceDetail />} />
              <Route path="industries" element={<Industries />} />
              <Route path="due-dates" element={<DueDates />} />
              <Route path="search" element={<Search />} />
              <Route path="privacy-policy" element={<Privacy />} />
              <Route path="terms-and-conditions" element={<Terms />} />
              <Route path="disclaimer" element={<Disclaimer />} />
              <Route path="contact" element={<Contact />} />

              <Route path="knowledge-center" element={<KnowledgeCenter />} />
              <Route path="calculators/:id" element={<CalculatorDetail />} />
              <Route path="acts-rules" element={<ActsRules />} />
              <Route path="faqs" element={<Faqs />} />

              {/* Catch-all to fallback gracefully */}
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </Suspense>
      </Preloader>
    </BrowserRouter>
  );
}
