import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, AlertCircle, Search as SearchIcon, Filter } from 'lucide-react';
import dueDates from '../data/due-dates.json';

import { SEO } from "../components/SEO";

export function DueDates() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category')!);
    }
  }, [searchParams]);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    dueDates.forEach(monthGroup => {
      monthGroup.dates.forEach(date => cats.add(date.category));
    });
    return ['All', ...Array.from(cats)];
  }, []);

  // Filter logic
  const filteredDueDates = useMemo(() => {
    return dueDates.map(monthGroup => {
      const filteredDates = monthGroup.dates.filter(date => {
        const matchesSearch = date.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              date.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || date.category === selectedCategory;
        return matchesSearch && matchesCategory;
      });
      return { ...monthGroup, dates: filteredDates };
    }).filter(monthGroup => monthGroup.dates.length > 0);
  }, [searchTerm, selectedCategory]);

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="Tax & Statutory Due Dates | Hariharan N & Co" description="Stay updated with the latest Income Tax, GST, TDS, and ROC statutory due dates to avoid penalties." url="https://hnca.in/due-dates" />
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Compliance Calendar
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Stay compliant and never miss a deadline with our comprehensive statutory calendar.
          </motion.p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gold-50/50 border border-gold-200 p-4 rounded-lg mb-10 flex items-start">
          <AlertCircle className="w-6 h-6 text-gold-600 mr-3 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gold-900">
            <strong>Disclaimer:</strong> The due dates mentioned here are as per the normal provisions of law. 
            Government extensions or notifications may alter these dates. Please consult our team for specific applicability.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-10 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 border border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search due dates..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500 bg-slate-50"
            />
            <SearchIcon className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
          </div>
          
          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
            <Filter className="w-5 h-5 text-slate-400 mr-2 flex-shrink-0" />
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

        {filteredDueDates.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-2">No due dates found</h3>
            <p className="text-slate-600">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {filteredDueDates.map((monthGroup, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold font-serif text-navy-900 mb-6 flex items-center border-b border-slate-200 pb-4">
                  <Calendar className="w-6 h-6 text-gold-500 mr-3" />
                  {monthGroup.month}
                </h2>
                
                <div className="space-y-4">
                  {monthGroup.dates.map((date, i) => (
                    <div key={i} className="bg-white p-5 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 border-l-4 border-navy-900 hover:border-gold-500 transition-colors flex flex-col sm:flex-row gap-4 sm:items-center">
                      <div className="sm:w-24 flex-shrink-0 text-center sm:text-left sm:border-r border-slate-100 sm:pr-4">
                        <div className="text-3xl font-bold text-navy-900 leading-none">{date.day}</div>
                      </div>
                      <div className="flex-grow">
                        <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider rounded mb-2">
                          {date.category}
                        </span>
                        <p className="text-slate-700 font-medium">{date.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
