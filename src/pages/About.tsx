import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, CheckCircle2, BarChart3, PieChart, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

import { SEO } from "../components/SEO";
import { defaultSchema } from "../lib/seo-schema";

export function About() {
  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <SEO title="About Us | Hariharan N & Co" description="Learn about Hariharan N & Co, a trusted CA firm in Chennai providing reliable financial, taxation, and advisory solutions since 2023." url="https://hnca.in/about" schema={defaultSchema} />
      {/* Page Header */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-24 relative overflow-hidden">
        {/* Subtle radial glow for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,transparent_100%)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold text-white mb-6 font-serif"
          >
            About Our Firm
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
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Hariharan N & Co is a Chartered Accountancy firm established in February 2023, providing audit, taxation, accounting, GST, ROC compliance, and business advisory services with uncompromising integrity and professional excellence.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold text-navy-900 mb-6 font-serif">Our Story</h2>
              <div className="w-16 h-1 bg-gold-500 mb-6"></div>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  Founded in February 2023, Hariharan N & Co is a modern Chartered Accountancy firm committed to delivering professional, ethical, and client-focused financial services. Since our inception, we have been providing expert solutions in auditing, taxation, accounting, compliance, and business advisory to individuals, startups, and growing businesses.
                </p>
                <p>
                  Our firm is built on integrity, professionalism, and a commitment to excellence. We focus on understanding each client's unique requirements and delivering practical, reliable, and value-driven financial solutions that support long-term growth and compliance.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="/img2.png" 
                alt="Hariharan N & Co Office Interior" loading="lazy" 
                className="rounded-xl shadow-xl w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Leadership Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl font-bold text-navy-900 mb-4 font-serif">Leadership</h2>
            <div className="w-16 h-1 bg-gold-500 mx-auto rounded-full"></div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-xl luxury-shadow overflow-hidden max-w-5xl mx-auto flex flex-col md:flex-row border border-slate-100"
          >
            <div className="w-full md:w-[40%] bg-navy-50/30 p-8 flex items-center justify-center relative">
              {/* Subtle background element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-navy-900/5 rounded-tr-full"></div>
              
              <div className="relative w-full max-w-[250px] lg:max-w-[300px] aspect-[4/5] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-slate-200">
                <img 
                  src="/founder.png" 
                  alt="CA Hariharan N - Founder & Proprietor" loading="lazy" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            
            <div className="w-full md:w-[60%] p-6 lg:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="text-2xl lg:text-3xl font-bold text-navy-900 font-serif mb-2">CA Hariharan N</h3>
                <p className="text-base lg:text-lg text-gold-600 font-medium tracking-wide">Founder & Proprietor</p>
                <p className="text-xs lg:text-sm text-slate-500 font-medium mt-1">ACA, B.Com (Hons)</p>
              </div>
              
              <div className="w-12 h-1 bg-slate-200 mb-6 rounded-full"></div>
              
              <p className="text-slate-600 leading-relaxed mb-8 text-base lg:text-lg">
                CA Hariharan N is the Founder & Proprietor of Hariharan N & Co, a Chartered Accountancy firm established in February 2023. He is committed to delivering ethical, client-focused, and practical financial solutions with professionalism and integrity. His areas of practice include taxation, audit & assurance, accounting, GST compliance, ROC compliance, and business advisory services for individuals, startups, and growing businesses.
              </p>
              
              <div>
                <h4 className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-4">Core Expertise</h4>
                <div className="flex flex-wrap gap-2 lg:gap-3">
                  {[
                    "Income Tax", 
                    "GST Compliance", 
                    "Audit & Assurance", 
                    "Accounting & Bookkeeping", 
                    "ROC & MCA Compliance", 
                    "Business Advisory"
                  ].map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 lg:px-4 py-2 bg-slate-50 text-slate-700 rounded-full text-xs lg:text-sm font-medium border border-slate-200 flex items-center shadow-sm hover:border-gold-500 hover:bg-white transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-gold-500 mr-2 flex-shrink-0" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-navy-900"
            >
              <Target className="w-12 h-12 text-gold-500 mb-6" />
              <h3 className="text-2xl font-bold text-navy-900 mb-4 font-serif">Our Mission</h3>
              <p className="text-slate-600">
                To provide exceptional financial and professional services while maintaining the highest levels of integrity and professionalism, empowering our clients to achieve their business objectives.
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-gold-500"
            >
              <Eye className="w-12 h-12 text-navy-900 mb-6" />
              <h3 className="text-2xl font-bold text-navy-900 mb-4 font-serif">Our Vision</h3>
              <p className="text-slate-600">
                To be the most trusted and respected professional services firm globally, recognized for our commitment to excellence, innovation, and client success.
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-navy-900"
            >
              <ShieldCheck className="w-12 h-12 text-gold-500 mb-6" />
              <h3 className="text-2xl font-bold text-navy-900 mb-4 font-serif">Core Values</h3>
              <ul className="text-slate-600 space-y-2 font-medium">
                <li>• Uncompromising Integrity</li>
                <li>• Client-Centric Focus</li>
                <li>• Continuous Innovation</li>
                <li>• Professional Excellence</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
