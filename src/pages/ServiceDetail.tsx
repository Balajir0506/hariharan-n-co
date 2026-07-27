import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, FileText, Settings, Shield, Briefcase, ChevronDown, ChevronUp, BarChart3, Building } from 'lucide-react';
import servicesData from '../data/services.json';
import { useState } from 'react';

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

export function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-3xl font-bold text-navy-900 mb-4">Service Not Found</h2>
        <button onClick={() => navigate('/services')} className="text-gold-600 hover:text-gold-700 font-semibold flex items-center">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Services
        </button>
      </div>
    );
  }

  const IconComponent = iconMap[service.icon] || Shield;

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title={`${service.title} | Hariharan N & Co`} description={service.shortDescription} url={`https://hnca.in/services/${service.id}`} />
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Link to="/services" className="inline-flex items-center text-slate-300 hover:text-white transition-colors mb-8 font-medium">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to all services
          </Link>
          <div className="flex flex-col items-center justify-center text-center mb-6">
            <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center mb-4">
              <IconComponent className="w-8 h-8 text-gold-500" />
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
            >
              {service.title}
            </motion.h1>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            {service.shortDescription}
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold font-serif text-navy-900 mb-6 border-b border-slate-200 pb-4">Overview</h2>
              <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line">
                {service.fullDescription}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold font-serif text-navy-900 mb-6 border-b border-slate-200 pb-4">Our Sub-Services</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.subServices.map((sub, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 border border-slate-100"
                  >
                    <div className="flex items-start">
                      <CheckCircle2 className="w-6 h-6 text-gold-500 mr-4 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-bold text-navy-900 text-lg mb-2">{sub.name}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{sub.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold font-serif text-navy-900 mb-6 border-b border-slate-200 pb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 overflow-hidden border border-slate-100">
                    <button 
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full px-6 py-4 flex items-center justify-between font-bold text-navy-900 bg-white hover:bg-slate-50 transition-colors text-left"
                    >
                      {faq.question}
                      {openFaq === idx ? <ChevronUp className="w-5 h-5 text-gold-500" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-4 pt-2 text-slate-600 border-t border-slate-100 bg-slate-50/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-gold-500/30 hover:-translate-y-1 p-8 border border-slate-100 sticky top-24">
              <h3 className="text-2xl font-bold font-serif text-navy-900 mb-4">Need Expert Advice?</h3>
              <p className="text-slate-600 mb-8">
                Contact our specialized team to discuss how our {service.title} services can add value to your business.
              </p>
              <Link 
                to="/contact" 
                className="block w-full py-4 bg-navy-900 text-white text-center rounded text-sm font-bold uppercase tracking-wider hover:bg-gold-600 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
