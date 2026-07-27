import { motion, AnimatePresence } from 'framer-motion';
import { Factory, Laptop, HeartPulse, Building, ShoppingBag, Rocket, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const industries = [
  { 
    name: "Manufacturing", 
    icon: <Factory className="w-8 h-8" />,
    description: "Helping manufacturing businesses maintain financial accuracy, statutory compliance, and operational efficiency.",
    services: [
      "Statutory Audit",
      "Internal Audit",
      "GST Compliance",
      "Income Tax Filing",
      "Inventory & Cost Analysis",
      "Financial Reporting",
      "ROC Compliance"
    ]
  },
  { 
    name: "IT & Technology", 
    icon: <Laptop className="w-8 h-8" />,
    description: "Supporting software companies, startups, and technology businesses with finance and compliance solutions.",
    services: [
      "Startup Advisory",
      "Company Registration",
      "GST & Income Tax",
      "Payroll Compliance",
      "Financial Reporting",
      "Virtual CFO Services"
    ]
  },
  { 
    name: "Healthcare & Pharma", 
    icon: <HeartPulse className="w-8 h-8" />,
    description: "Providing specialized accounting and compliance services for hospitals, clinics, and pharmaceutical companies.",
    services: [
      "Hospital Accounting",
      "Statutory Audit",
      "GST Compliance",
      "TDS Compliance",
      "Tax Planning",
      "Financial Advisory"
    ]
  },
  { 
    name: "Construction & Real Estate", 
    icon: <Building className="w-8 h-8" />,
    description: "Helping builders and real estate businesses manage taxation, compliance, and project finances.",
    services: [
      "Project Accounting",
      "GST Compliance",
      "RERA-related Financial Support",
      "Tax Planning",
      "Statutory Audit",
      "Financial Reporting"
    ]
  },
  { 
    name: "Retail & E-Commerce", 
    icon: <ShoppingBag className="w-8 h-8" />,
    description: "Helping retailers and online businesses manage growth with proper accounting and tax compliance.",
    services: [
      "GST Filing",
      "Inventory Accounting",
      "Business Tax Planning",
      "Payroll Services",
      "Financial Statements"
    ]
  },
  { 
    name: "Startups & SMEs", 
    icon: <Rocket className="w-8 h-8" />,
    description: "Supporting startups and growing businesses with complete financial and compliance solutions.",
    services: [
      "Company Incorporation",
      "Startup Registration",
      "Accounting & Bookkeeping",
      "ROC Compliance",
      "Income Tax & GST",
      "Business Advisory"
    ]
  }
];

import { SEO } from "../components/SEO";

export function Industries() {
  const [selectedIndustry, setSelectedIndustry] = useState<typeof industries[0] | null>(null);

  // Prevent background scrolling when modal is open
  if (selectedIndustry) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'unset';
  }

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24 relative">
      <SEO title="Industries We Serve | Hariharan N & Co" description="Explore the diverse industries Hariharan N & Co serves, including Manufacturing, IT, Healthcare, Real Estate, Retail, and Startups in Chennai." url="https://hnca.in/industries" />
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Industries We Serve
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
            Specialized financial expertise tailored to the unique regulatory and operational demands of your sector.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedIndustry(ind)}
              className="bg-white rounded-xl p-8 text-center shadow-lg hover:shadow-xl hover:border-gold-500/30 hover:-translate-y-2 group transition-all duration-300 border border-slate-100 flex flex-col items-center cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto bg-slate-50 rounded-full flex items-center justify-center text-gold-500 mb-4 group-hover:bg-gold-50 transition-colors duration-300">
                {ind.icon}
              </div>
              <h3 className="font-semibold font-serif text-xl text-navy-900 mb-2">{ind.name}</h3>
              <p className="text-slate-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 hidden md:block">
                View Services →
              </p>
              <p className="text-gold-500 text-sm md:hidden mt-2 font-medium flex items-center">
                View Services <ArrowRight className="w-4 h-4 ml-1" />
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedIndustry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndustry(null)}
              className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="bg-slate-50 p-6 sm:p-8 flex items-start justify-between border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-gold-500 flex-shrink-0">
                    {selectedIndustry.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-900 mb-2">
                      {selectedIndustry.name}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {selectedIndustry.description}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedIndustry(null)}
                  className="p-2 text-slate-400 hover:text-navy-900 hover:bg-slate-100 rounded-full transition-colors flex-shrink-0"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto">
                <h3 className="text-lg font-bold text-navy-900 mb-4 flex items-center">
                  Services Offered
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {selectedIndustry.services.map((service, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + (idx * 0.05) }}
                      className="flex items-start bg-slate-50 p-3 rounded-lg border border-slate-100"
                    >
                      <CheckCircle2 className="w-5 h-5 text-gold-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium text-sm">{service}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center bg-navy-900 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-navy-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    Contact Us for {selectedIndustry.name}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

