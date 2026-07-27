import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Search as SearchIcon, ExternalLink } from 'lucide-react';
import knowledge from '../data/knowledge.json';

import { SEO } from "../components/SEO";

export function ActsRules() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category')!);
    }
  }, [searchParams]);

  const categories = ['All', ...knowledge.acts.map(a => a.title)];

  const filteredActs = useMemo(() => {
    return knowledge.acts.filter(act => {
      const matchesSearch = act.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             act.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || act.title === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="Acts & Rules | Statutory Compliance | Hariharan N & Co" description="Access important statutory acts, rules, and regulations governing business and taxation in India including Income Tax, GST, and Companies Act." url="https://hnca.in/acts-rules" />
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Acts & Rules
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Access important statutory acts, rules, and regulations governing business and taxation in India.
          </motion.p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filters and Search */}
        <div className="mb-10 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 border border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search acts and rules..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500 bg-slate-50"
            />
            <SearchIcon className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
          </div>
          
          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category 
                    ? 'bg-navy-900 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredActs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-2">No acts found</h3>
            <p className="text-slate-600">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredActs.map((act, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 border border-slate-100 flex flex-col md:flex-row gap-4 md:items-center justify-between group hover:border-gold-500 transition-colors"
              >
                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-lg mr-4 mt-1 group-hover:bg-gold-50 transition-colors">
                    <BookOpen className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">{act.title}</h3>
                    <p className="text-slate-600 text-sm">{act.description}</p>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-14 md:ml-0">
                  <a href={(act as any).url} target="_blank" rel="noopener noreferrer" className="flex items-center text-navy-800 hover:text-gold-600 font-medium text-sm transition-colors" >
                    View Act <ExternalLink className="w-4 h-4 ml-1.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
