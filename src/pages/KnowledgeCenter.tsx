import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, Globe, FileText, Download, Calendar, BookOpen, HelpCircle, ChevronRight, Search as SearchIcon, ExternalLink, FileSearch } from 'lucide-react';

import { SEO } from "../components/SEO";

export function KnowledgeCenter() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const sections = [
    {
      title: 'Financial Calculators',
      description: 'Calculate GST, Income Tax, EMI, SIP, and more with our interactive tools.',
      icon: <Calculator className="w-8 h-8 text-gold-500" />,
      path: '/calculators/gst',
      links: [
        { name: 'GST Calculator', path: '/calculators/gst' },
        { name: 'Income Tax Calculator', path: '/calculators/income-tax' },
        { name: 'TDS Calculator', path: '/calculators/tds' },
        { name: 'EMI Calculator', path: '/calculators/emi' },
        { name: 'HRA Calculator', path: '/calculators/hra' },
        { name: 'Home Loan Calculator', path: '/calculators/home-loan' },
        { name: 'SIP Calculator', path: '/calculators/sip' },
        { name: 'FD Calculator', path: '/calculators/fd' },
        { name: 'Net Worth Calculator', path: '/calculators/net-worth' },
        { name: 'Net Profit Calculator', path: '/calculators/net-profit' },
        { name: 'Compound Interest Calculator', path: '/calculators/compound-interest' },
        { name: 'Simple Interest Calculator', path: '/calculators/simple-interest' }
      ]
    },
    {
      title: 'Government Portals',
      description: 'Quick links to important government websites and compliance portals.',
      icon: <Globe className="w-8 h-8 text-gold-500" />,
      path: 'https://www.india.gov.in/',
      external: true,
      links: [
        { name: 'Income Tax Portal', path: 'https://eportal.incometax.gov.in/iec/foservices/#/login', external: true },
        { name: 'GST Portal', path: 'https://services.gst.gov.in/services/login', external: true },
        { name: 'MCA', path: 'https://www.mca.gov.in/content/mca/global/en/home.html', external: true },
        { name: 'ICEGATE', path: 'https://www.icegate.gov.in/', external: true },
        { name: 'DGFT', path: 'https://www.dgft.gov.in/', external: true },
        { name: 'ICAI', path: 'https://www.icai.org/', external: true },
        { name: 'EPFO', path: 'https://unifiedportal-mem.epfindia.gov.in/memberinterface/', external: true },
        { name: 'ESIC', path: 'https://www.esic.in/ESICInsurance1/ESICInsurancePortal/PortalLogin.aspx', external: true },
        { name: 'Startup India', path: 'https://www.startupindia.gov.in/', external: true },
        { name: 'Udyam Registration', path: 'https://udyamregistration.gov.in/Udyam_Login.aspx', external: true },
        { name: 'GeM Portal', path: 'https://gem.gov.in/', external: true },
        { name: 'FSSAI', path: 'https://foscos.fssai.gov.in/', external: true },
        { name: 'NSDL PAN', path: 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html', external: true },
        { name: 'UTI PAN', path: 'https://www.pan.utiitsl.com/PAN/index.jsp', external: true },
        { name: 'TRACES', path: 'https://www.tdscpc.gov.in/app/login.xhtml', external: true }
      ]
    },
    {
      title: 'Tax Utilities',
      description: 'Quick links for PAN/TAN verification and status checks.',
      icon: <FileText className="w-8 h-8 text-gold-500" />,
      path: 'https://eportal.incometax.gov.in/iec/foservices/#/login',
      external: true,
      links: [
        { name: 'PAN Apply', path: 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html', external: true },
        { name: 'PAN Correction', path: 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html', external: true },
        { name: 'TAN Apply', path: 'https://tin.tin.proteantech.in/tan/index.html', external: true },
        { name: 'TAN Correction', path: 'https://tin.tin.proteantech.in/tan/index.html', external: true },
        { name: 'PAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN', external: true },
        { name: 'TAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/knowYourTan', external: true },
        { name: 'ITR Status', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/itrStatus', external: true },
        { name: 'Refund Status', path: 'https://onlineservices.proteantech.in/paam/endUserRegisterContact.html', external: true },
        { name: 'Form 26AS', path: 'https://eportal.incometax.gov.in/iec/foservices/#/login', external: true },
        { name: 'AIS', path: 'https://eportal.incometax.gov.in/iec/foservices/#/login', external: true },
        { name: 'TIS', path: 'https://eportal.incometax.gov.in/iec/foservices/#/login', external: true }
      ]
    },
    {
      title: 'Compliance Calendar',
      description: 'Stay updated with important due dates for GST, TDS, and Income Tax.',
      icon: <Calendar className="w-8 h-8 text-gold-500" />,
      path: '/due-dates',
      links: [
        { name: 'GST Due Dates', path: '/due-dates?category=GST Due Dates' },
        { name: 'Income Tax Due Dates', path: '/due-dates?category=Income Tax Due Dates' },
        { name: 'TDS Due Dates', path: '/due-dates?category=TDS Due Dates' },
        { name: 'ROC Due Dates', path: '/due-dates?category=ROC Due Dates' }
      ]
    },
    {
      title: 'Acts & Rules',
      description: 'Browse through important acts and regulations.',
      icon: <BookOpen className="w-8 h-8 text-gold-500" />,
      path: '/acts-rules',
      links: [
        { name: 'Income Tax Act', path: 'https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx', external: true },
        { name: 'GST Act', path: 'https://cbic-gst.gov.in/gst-acts.html', external: true },
        { name: 'Companies Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/companies-act-2013.html', external: true },
        { name: 'LLP Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/llp-act-2008.html', external: true },
        { name: 'SEBI Regulations', path: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3&smid=0', external: true }
      ]
    },
    {
      title: 'FAQs',
      description: 'Find answers to commonly asked questions about taxation and compliance.',
      icon: <HelpCircle className="w-8 h-8 text-gold-500" />,
      path: '/faqs',
      links: [
        { name: 'Browse all FAQs', path: '/faqs' }
      ]
    },
    {
      title: 'HSN / SAC Code Search',
      description: 'Search official GST HSN and SAC codes.',
      icon: <FileSearch className="w-8 h-8 text-gold-500" />,
      path: 'https://services.gst.gov.in/services/searchhsnsac',
      external: true,
      links: [
        { name: 'Search HSN/SAC Portal', path: 'https://services.gst.gov.in/services/searchhsnsac', external: true }
      ]
    }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="Knowledge Center | Financial Resources | Hariharan N & Co" description="Access useful financial calculators, acts and rules, due dates, and tax resources provided by Hariharan N & Co." url="https://hnca.in/knowledge-center" />
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            CA Resource Center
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
            Your comprehensive hub for financial calculators, government portals, and compliance updates.
          </motion.p>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch} 
            className="relative max-w-2xl mx-auto mt-8"
          >
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search calculators, acts, FAQs..." 
              className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-full px-6 py-4 pl-14 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all text-lg"
            />
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-gold-600 transition-all duration-300 hover:shadow-lg">
              Search
            </button>
          </motion.form>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl p-8 border border-slate-100 hover:border-gold-500/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-50 transition-colors">
                {section.icon}
              </div>
              <h3 className="text-2xl font-bold text-navy-900 mb-4 font-serif">
                {section.external ? (
                  <a href={section.path} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 transition-colors flex items-center">
                    {section.title}
                    <ExternalLink className="w-5 h-5 ml-2 text-slate-400" />
                  </a>
                ) : (
                  <Link to={section.path} className="hover:text-gold-600 transition-colors">
                    {section.title}
                  </Link>
                )}
              </h3>
              <p className="text-slate-600 mb-6 flex-grow">
                {section.description}
              </p>
              
              <div className="border-t border-slate-100 pt-4 mt-auto">
                <ul className="space-y-3 mb-6">
                  {section.links.map(link => (
                    <li key={link.name}>
                      {link.external ? (
                        <a href={link.path} target="_blank" rel="noopener noreferrer" className="text-sm text-navy-800 hover:text-gold-600 flex items-center justify-between py-2 min-h-[44px] lg:min-h-0">
                          <span className="flex items-center"><ChevronRight className="w-4 h-4 mr-1 text-gold-500" /> {link.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                        </a>
                      ) : (
                        <Link to={link.path} className="text-sm text-navy-800 hover:text-gold-600 flex items-center py-2 min-h-[44px] lg:min-h-0">
                          <ChevronRight className="w-4 h-4 mr-1 text-gold-500" />
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
