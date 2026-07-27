import { motion } from 'framer-motion';
import { ArrowRight, Shield, Settings, FileText, Briefcase, BarChart3, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import servicesData from '../data/services.json';

const services = servicesData;

const iconMap: Record<string, any> = {
  Shield: Shield,
  Settings: Settings,
  FileText: FileText,
  Briefcase: Briefcase,
  BarChart3: BarChart3,
  Building: Building
};

import { SEO } from "../components/SEO";

export function Services() {
  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="CA Services | Tax, GST, Audit & Accounting | Hariharan N & Co" description="Explore professional Chartered Accountancy services including Auditing, Taxation, Business Advisory, and Financial Accounting in Chennai." url="https://hnca.in/services" />
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500 rounded-full blur-[100px] translate-y-1/2"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Our Services
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-[120px] h-1 bg-gold-500 mx-auto mb-6 rounded-full"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Delivering holistic, strategic, and innovative financial solutions designed to protect and enhance enterprise value.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Shield;
            return (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-8 lg:p-10 shadow-lg hover:shadow-xl border border-slate-100 hover:border-gold-500/30 transition-all duration-300 group hover:-translate-y-2 flex flex-col h-full"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-lg flex items-center justify-center mr-6 group-hover:bg-gold-50 transition-colors flex-shrink-0">
                    <IconComponent className="w-8 h-8 text-gold-500" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold font-serif text-navy-900 leading-tight">{service.title}</h3>
                </div>
                
                <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                  {service.shortDescription}
                </p>
                
                <div className="border-t border-slate-100 pt-8 mt-auto">
                  <h4 className="font-semibold text-navy-900 mb-4 uppercase tracking-wider text-sm">Key Offerings</h4>
                  <ul className="space-y-4 mb-8">
                    {service.subServices.slice(0, 4).map((sub, i) => (
                      <li key={i} className="flex items-start text-base font-medium text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-500 mr-4 mt-2 flex-shrink-0"></div>
                        <span className="leading-snug">{sub.name}</span>
                      </li>
                    ))}
                    {service.subServices.length > 4 && (
                      <li className="text-sm font-medium text-slate-400 italic mt-2 ml-5">
                        + {service.subServices.length - 4} more specialized services
                      </li>
                    )}
                  </ul>
                  <Link to={`/services/${service.id}`} className="text-navy-900 font-bold flex items-center group-hover:text-gold-600 transition-colors uppercase tracking-wider mt-4">
                    View Full Details <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
