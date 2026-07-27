import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search as SearchIcon, FileText, User, Settings, Calculator, BookOpen } from 'lucide-react';
import services from '../data/services.json';
import knowledge from '../data/knowledge.json';

import { SEO } from "../components/SEO";

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = (q: string) => {
    const qLower = q.toLowerCase();
    const newResults: any[] = [];
    if (!qLower.trim()) {
      setResults([]);
      return;
    }

    // Search Services
    services.forEach(s => {
      if (s.title.toLowerCase().includes(qLower) || s.shortDescription.toLowerCase().includes(qLower) || s.fullDescription.toLowerCase().includes(qLower)) {
        newResults.push({ type: 'service', item: s });
      }
    });

    // Search Calculators
    knowledge.calculators.forEach(c => {
      if (c.title.toLowerCase().includes(qLower) || c.description.toLowerCase().includes(qLower)) {
        newResults.push({ type: 'calculator', item: c });
      }
    });
    
    // Search Acts
    knowledge.acts.forEach(a => {
      if (a.title.toLowerCase().includes(qLower) || a.description.toLowerCase().includes(qLower)) {
        newResults.push({ type: 'act', item: a });
      }
    });

    // Search FAQs
    knowledge.faqs.forEach(f => {
      if (f.question.toLowerCase().includes(qLower) || f.answer.toLowerCase().includes(qLower)) {
        newResults.push({ type: 'faq', item: { ...f, title: f.question, description: f.answer } });
      }
    });

    setResults(newResults);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query });
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'service': return <Settings className="w-5 h-5 text-gold-500" />;
      case 'calculator': return <Calculator className="w-5 h-5 text-green-500" />;
      case 'act': return <BookOpen className="w-5 h-5 text-purple-500" />;
      case 'faq': return <FileText className="w-5 h-5 text-orange-500" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getLink = (type: string, item: any) => {
    switch (type) {
      case 'service': return `/services/${item.id}`;
      case 'calculator': return `/calculators/${item.id}`;
      case 'act': return `/acts-rules?category=${encodeURIComponent(item.title)}`;
      case 'faq': return `/faqs`;
      default: return '#';
    }
  };

  const getTitle = (type: string, item: any) => {
    return item.title;
  };

  const getDescription = (type: string, item: any) => {
    if (type === 'service') return item.shortDescription;
    return item.description;
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="Search | Hariharan N & Co" description="Search for CA services, financial calculators, tax acts, and more on Hariharan N & Co." url="https://hnca.in/search" />
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Search
          </motion.h1>
          
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearchSubmit} 
            className="relative max-w-2xl mx-auto"
          >
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services, calculators, acts..." 
              className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-full px-6 py-4 pl-14 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all text-lg"
            />
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-gold-600 transition-all duration-300 hover:shadow-lg">
              Search
            </button>
          </motion.form>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {initialQuery && (
          <p className="text-slate-600 mb-8 font-medium">
            Showing {results.length} results for <span className="font-bold text-navy-900">"{initialQuery}"</span>
          </p>
        )}

        <div className="space-y-6">
          {results.map((result, idx) => (
            <motion.div
              key={`${result.type}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to={getLink(result.type, result.item)} className="block bg-white p-6 rounded-xl shadow-lg hover:shadow-xl border border-slate-100 hover:border-gold-500/30 hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex items-start mb-3">
                  <div className="mt-1 mr-4">
                    {getIcon(result.type)}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                      {result.type}
                    </span>
                    <h3 className="text-xl font-bold font-serif text-navy-900 group-hover:text-gold-600 transition-colors mb-2">
                      {getTitle(result.type, result.item)}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-2">
                      {getDescription(result.type, result.item)}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}

          {initialQuery && results.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
              <SearchIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-navy-900 mb-2">No results found</h3>
              <p className="text-slate-600">We couldn't find any matches for "{initialQuery}". Please try another search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
