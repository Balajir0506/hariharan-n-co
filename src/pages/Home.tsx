import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Shield, Award, Building2, ShieldCheck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

import { SEO } from "../components/SEO";
import { defaultSchema } from "../lib/seo-schema";

export function Home() {
  return (
    <div className="w-full">
      <SEO title="Hariharan N & Co | Chartered Accountants in Chennai" description="Hariharan N & Co is a leading Chartered Accountancy firm in Chennai offering expert services in Audit, Taxation, GST, Accounting, and Business Advisory." schema={defaultSchema} />
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img1.png" 
            alt="Hariharan N & Co Chartered Accountants Office" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-sm">
              <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Trusted Excellence Since 2023</span>
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-serif">
              Empowering Your <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Financial Future</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-base sm:text-lg lg:text-xl text-slate-300 mb-8 lg:mb-10 max-w-2xl leading-relaxed">
              We provide comprehensive audit, taxation, and advisory services with uncompromising integrity and professional excellence to help your business thrive.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link to="/contact" className="w-full sm:w-auto bg-gold-500 text-navy-900 hover:bg-gold-400 px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-gold-500/30 hover:-translate-y-1 min-h-[44px] lg:min-h-0">
                Consult With Us <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/services" className="w-full sm:w-auto bg-transparent text-white border border-white/30 hover:border-gold-500 hover:text-gold-500 px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center min-h-[44px] lg:min-h-0">
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white relative z-20 -mt-16 mx-4 sm:mx-8 lg:mx-auto max-w-7xl rounded-xl luxury-shadow">
        <div className="px-6 md:px-12 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4 font-serif">Why Choose Hariharan N & Co</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Committed to delivering trusted, ethical, and professional financial solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Professional Expertise",
                description: "Experienced Chartered Accountancy services tailored to your business needs.",
                icon: <Award className="w-8 h-8 text-gold-500" />
              },
              {
                title: "Integrity & Ethics",
                description: "We maintain the highest standards of transparency, confidentiality, and professional ethics.",
                icon: <ShieldCheck className="w-8 h-8 text-gold-500" />
              },
              {
                title: "Timely Compliance",
                description: "Helping businesses stay compliant with taxation, auditing, and statutory regulations.",
                icon: <Clock className="w-8 h-8 text-gold-500" />
              },
              {
                title: "Client-Centric Approach",
                description: "Providing personalized financial guidance and long-term business support.",
                icon: <Users className="w-8 h-8 text-gold-500" />
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-gold-500/30 group flex flex-col items-center text-center hover:-translate-y-2"
              >
                <div className="p-4 bg-slate-50 rounded-full mb-5 group-hover:bg-gold-50 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4 font-serif">Our Core Expertise</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mb-6"></div>
            <p className="text-slate-600 text-base lg:text-lg">
              Delivering specialized financial solutions tailored to your unique business requirements and industry challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8 text-gold-500" />,
                title: "Audit & Assurance",
                desc: "Independent, objective assurance and consulting designed to add value and improve your operations."
              },
              {
                icon: <TrendingUp className="w-8 h-8 text-gold-500" />,
                title: "Tax & Compliance",
                desc: "Strategic tax planning and strict compliance management to optimize your financial position."
              },
              {
                icon: <Building2 className="w-8 h-8 text-gold-500" />,
                title: "Corporate Advisory",
                desc: "Expert guidance on mergers, acquisitions, restructuring, and comprehensive business valuation."
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 lg:p-8 rounded-xl shadow-lg hover:shadow-xl group hover:-translate-y-2 transition-all duration-300 border border-slate-100 hover:border-gold-500/30"
              >
                <div className="w-14 h-14 lg:w-16 lg:h-16 bg-slate-50 rounded-lg flex items-center justify-center mb-5 lg:mb-6 group-hover:bg-gold-50 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-navy-900 mb-3 lg:mb-4 font-serif">{service.title}</h3>
                <p className="text-slate-600 mb-5 lg:mb-6 leading-relaxed text-sm lg:text-base">
                  {service.desc}
                </p>
                <Link to="/services" className="text-navy-900 font-semibold flex items-center group-hover:text-gold-500 transition-colors text-sm lg:text-base">
                  Learn more <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <img 
                  src="/img1.png" 
                  alt="Hariharan N & Co Chartered Accountants Office" 
                  loading="lazy"
                  className="rounded-xl shadow-xl z-10 relative object-cover object-center w-full"
                />
                <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl z-0 hidden lg:block"></div>
                <div className="absolute top-8 -left-8 w-32 h-32 bg-navy-900/10 rounded-full blur-2xl z-0 hidden lg:block"></div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4 lg:mb-6 font-serif">A Legacy of Trust & Excellence</h2>
              <p className="text-slate-600 text-base lg:text-lg mb-6 lg:mb-8">
                Founded in February 2023, Hariharan N & Co is a modern Chartered Accountancy firm committed to delivering professional, ethical, and client-focused financial services. Since our inception, we have been providing expert solutions in auditing, taxation, accounting, compliance, and business advisory to individuals, startups, and growing businesses.
              </p>
              
              <div className="space-y-3 lg:space-y-4 mb-8 lg:mb-8">
                {[
                  "Unmatched Professional Expertise",
                  "Client-Centric Approach",
                  "Strict Confidentiality & Integrity",
                  "Innovative Technological Solutions"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 lg:w-6 lg:h-6 text-gold-500 mr-3 flex-shrink-0" />
                    <span className="text-navy-800 font-medium text-sm lg:text-base">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="w-full sm:w-auto inline-flex justify-center items-center text-white bg-navy-900 hover:bg-navy-800 px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 min-h-[44px] lg:min-h-0">
                Discover Our History
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4 lg:mb-6 font-serif">Ready to elevate your financial strategy?</h2>
          <p className="text-navy-900/80 text-lg lg:text-xl mb-8 lg:mb-10 max-w-2xl mx-auto">
            Schedule a consultation with our experts to discuss how we can partner in your growth journey.
          </p>
          <Link to="/contact" className="inline-block w-full sm:w-auto bg-navy-900 text-white hover:bg-navy-800 px-8 py-3.5 rounded-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 min-h-[44px] lg:min-h-0">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
