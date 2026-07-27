const fs = require('fs');

const navbarCode = `import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search as SearchIcon, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const navLinks = [
  { name: 'Home', path: '/' },
  { 
    name: 'Our Firm', 
    path: '/about',
    dropdown: [
      { name: 'About Us', path: '/about' },
      { name: 'Partners', path: '/partners' },
      { name: 'Careers', path: '/careers' },
    ]
  },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/industries' },
  { 
    name: 'Knowledge Center', 
    path: '/knowledge-center',
    dropdown: [
      { 
        name: 'Financial Calculators', 
        path: '/calculators',
        subItems: [
          { name: 'GST Calculator', path: '/calculators/gst' },
          { name: 'GST MRP Calculator', path: '/calculators/gst-mrp' },
          { name: 'GST Rate Calculator', path: '/calculators/gst-rate' },
          { name: 'Income Tax Calculator', path: '/calculators/income-tax' },
          { name: 'TDS Calculator', path: '/calculators/tds' },
          { name: 'EMI Calculator', path: '/calculators/emi' },
          { name: 'HRA Calculator', path: '/calculators/hra' },
          { name: 'Home Loan Calculator', path: '/calculators/home-loan' },
          { name: 'Auto Loan Calculator', path: '/calculators/auto-loan' },
          { name: 'Net Profit Calculator', path: '/calculators/net-profit' },
          { name: 'Net Worth Calculator', path: '/calculators/net-worth' },
          { name: 'Effective Capital Calculator', path: '/calculators/effective-capital' },
          { name: 'NSC Calculator', path: '/calculators/nsc' },
          { name: 'Simple Interest Calculator', path: '/calculators/simple-interest' },
          { name: 'Compound Interest Calculator', path: '/calculators/compound-interest' },
          { name: 'SIP Calculator', path: '/calculators/sip' },
          { name: 'FD Calculator', path: '/calculators/fd' },
        ]
      },
      { 
        name: 'Government Portals', 
        path: '#',
        subItems: [
          { name: 'Income Tax Portal', path: 'https://www.incometax.gov.in', external: true },
          { name: 'GST Portal', path: 'https://www.gst.gov.in', external: true },
          { name: 'MCA Portal', path: 'https://www.mca.gov.in', external: true },
          { name: 'ICAI', path: 'https://www.icai.org', external: true },
          { name: 'NSDL PAN', path: 'https://www.onlineservices.nsdl.com', external: true },
          { name: 'UTI PAN', path: 'https://www.pan.utiitsl.com', external: true },
          { name: 'TRACES', path: 'https://www.tdscpc.gov.in', external: true },
          { name: 'EPFO', path: 'https://www.epfindia.gov.in', external: true },
          { name: 'ESIC', path: 'https://www.esic.nic.in', external: true },
          { name: 'Startup India', path: 'https://www.startupindia.gov.in', external: true },
          { name: 'Udyam Registration', path: 'https://udyamregistration.gov.in', external: true },
          { name: 'GeM Portal', path: 'https://gem.gov.in', external: true },
        ]
      },
      { 
        name: 'Tax Utilities', 
        path: '#',
        subItems: [
          { name: 'PAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN', external: true },
          { name: 'TAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/knowYourTan', external: true },
          { name: 'PAN Apply', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
          { name: 'PAN Correction', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
          { name: 'TAN Apply', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
          { name: 'TAN Correction', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
          { name: 'ITR Status', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/itrStatus', external: true },
          { name: 'Refund Status', path: 'https://tin.tin.nsdl.com/oltas/refundstatuslogin.html', external: true },
          { name: 'Challan Status', path: 'https://tin.tin.nsdl.com/oltas/index.html', external: true },
          { name: 'Form 26AS', path: 'https://www.incometax.gov.in', external: true },
          { name: 'AIS', path: 'https://www.incometax.gov.in', external: true },
          { name: 'TIS', path: 'https://www.incometax.gov.in', external: true },
        ]
      },
      { 
        name: 'Forms & Downloads', 
        path: '/downloads',
        subItems: [
          { name: 'Income Tax Forms', path: '/downloads?category=Income Tax Forms' },
          { name: 'GST Forms', path: '/downloads?category=GST Forms' },
          { name: 'ROC Forms', path: '/downloads?category=ROC Forms' },
          { name: 'MCA Forms', path: '/downloads?category=MCA Forms' },
          { name: 'PAN Forms', path: '/downloads?category=PAN Forms' },
          { name: 'TDS Forms', path: '/downloads?category=TDS Forms' },
          { name: 'Checklists', path: '/downloads?category=Checklists' },
        ]
      },
      { 
        name: 'Compliance Calendar', 
        path: '/due-dates',
        subItems: [
          { name: 'GST Due Dates', path: '/due-dates?category=GST Due Dates' },
          { name: 'TDS Due Dates', path: '/due-dates?category=TDS Due Dates' },
          { name: 'ROC Due Dates', path: '/due-dates?category=ROC Due Dates' },
          { name: 'Income Tax Due Dates', path: '/due-dates?category=Income Tax Due Dates' },
        ]
      },
      { 
        name: 'Acts & Rules', 
        path: '/acts-rules',
        subItems: [
          { name: 'Income Tax Act', path: '/acts-rules?category=Income Tax Act' },
          { name: 'GST Act', path: '/acts-rules?category=GST Act' },
          { name: 'Companies Act', path: '/acts-rules?category=Companies Act' },
          { name: 'LLP Act', path: '/acts-rules?category=LLP Act' },
          { name: 'SEBI Regulations', path: '/acts-rules?category=SEBI Regulations' },
        ]
      },
      { name: 'FAQs', path: '/faqs' },
    ]
  },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
  const [activeMobileSubDropdown, setActiveMobileSubDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMobileDropdown(null);
    setActiveMobileSubDropdown(null);
  }, [location.pathname]);

  const toggleMobileDropdown = (name) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
    setActiveMobileSubDropdown(null);
  };

  const toggleMobileSubDropdown = (name) => {
    setActiveMobileSubDropdown(activeMobileSubDropdown === name ? null : name);
  };

  return (
    <header className="fixed w-full top-0 z-50 transition-all duration-300">
      {/* Top Bar - Hidden on mobile */}
      <div className={cn(
        "bg-navy-900 text-white text-xs py-2 hidden md:block transition-all duration-300",
        isScrolled ? "h-0 py-0 overflow-hidden opacity-0" : "opacity-100"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex space-x-6">
            <a href="mailto:ca.hariharann@outlook.com" className="flex items-center hover:text-gold-500 transition-colors">
              <Mail className="w-3 h-3 mr-2" />
              ca.hariharann@outlook.com
            </a>
            <a href="tel:+918838338283" className="flex items-center hover:text-gold-500 transition-colors">
              <Phone className="w-3 h-3 mr-2" />
              +91 8838338283
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              Thiruvanmiyur, Chennai – 600041
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={cn(
        "transition-all duration-300 border-b border-gray-100/10",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-white py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img src="/logo.png" alt="Hariharan N & Co." className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors flex items-center py-4",
                    location.pathname === link.path || location.pathname.startsWith(link.path) && link.path !== '/' 
                      ? "text-gold-600" 
                      : "text-navy-800 hover:text-gold-500"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4 ml-1 opacity-70 group-hover:rotate-180 transition-transform" />}
                </Link>
                
                {/* Dropdown Menu */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 w-64 z-50">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 luxury-shadow relative">
                      {link.dropdown.map((dropItem) => (
                        <div key={dropItem.name} className="relative group/sub">
                          {dropItem.subItems ? (
                            <Link
                              to={dropItem.path}
                              className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                            >
                              {dropItem.name}
                              <ChevronRight className="w-4 h-4 opacity-70" />
                            </Link>
                          ) : (
                            <Link
                              to={dropItem.path}
                              className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                            >
                              {dropItem.name}
                            </Link>
                          )}
                          
                          {/* Nested Sub-Dropdown */}
                          {dropItem.subItems && (
                            <div className="absolute top-0 left-full pl-2 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200 w-64 -mt-2">
                              <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 luxury-shadow max-h-[70vh] overflow-y-auto">
                                {dropItem.subItems.map(subItem => (
                                  subItem.external ? (
                                    <a 
                                      key={subItem.name} 
                                      href={subItem.path} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                                    >
                                      {subItem.name}
                                    </a>
                                  ) : (
                                    <Link 
                                      key={subItem.name} 
                                      to={subItem.path}
                                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                                    >
                                      {subItem.name}
                                    </Link>
                                  )
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors">
              <SearchIcon className="w-5 h-5" />
            </Link>
            <Link 
              to="/contact" 
              className="bg-navy-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-500 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/search" className="text-navy-900">
              <SearchIcon className="w-5 h-5" />
            </Link>
            <button 
              className="p-2 text-navy-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-y-auto",
        mobileMenuOpen ? "max-h-[85vh] border-b border-gray-100" : "max-h-0"
      )}>
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.dropdown ? (
                <button
                  onClick={() => toggleMobileDropdown(link.name)}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-navy-900 hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                  <ChevronDown className={cn("w-5 h-5 transition-transform", activeMobileDropdown === link.name ? "rotate-180" : "")} />
                </button>
              ) : (
                <Link
                  to={link.path}
                  className="block px-4 py-3 text-base font-medium text-navy-900 hover:bg-slate-50 rounded-lg"
                >
                  {link.name}
                </Link>
              )}
              
              {link.dropdown && activeMobileDropdown === link.name && (
                <div className="pl-4 pb-2 space-y-1 bg-slate-50/50 rounded-lg mt-1">
                  {link.dropdown.map(drop => (
                    <div key={drop.name}>
                      {drop.subItems ? (
                        <button
                          onClick={() => toggleMobileSubDropdown(drop.name)}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-gold-600 rounded-md"
                        >
                          {drop.name}
                          <ChevronDown className={cn("w-4 h-4 transition-transform", activeMobileSubDropdown === drop.name ? "rotate-180" : "")} />
                        </button>
                      ) : (
                        <Link
                          to={drop.path}
                          className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-gold-600 rounded-md"
                        >
                          {drop.name}
                        </Link>
                      )}
                      
                      {drop.subItems && activeMobileSubDropdown === drop.name && (
                        <div className="pl-4 py-2 space-y-2 border-l border-slate-200 ml-4 mb-2">
                          {drop.subItems.map(subItem => (
                            subItem.external ? (
                              <a 
                                key={subItem.name} 
                                href={subItem.path} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="block px-4 py-1.5 text-sm text-slate-600 hover:text-gold-600"
                              >
                                {subItem.name}
                              </a>
                            ) : (
                              <Link 
                                key={subItem.name} 
                                to={subItem.path}
                                className="block px-4 py-1.5 text-sm text-slate-600 hover:text-gold-600"
                              >
                                {subItem.name}
                              </Link>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
`;

fs.writeFileSync('src/components/layout/Navbar.tsx', navbarCode);
