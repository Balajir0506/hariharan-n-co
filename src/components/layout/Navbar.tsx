import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search as SearchIcon, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '../../utils/cn';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Our Firm', path: '/about' },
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
        name: 'Government Portals', 
        path: '#',
        subItems: [
          { name: 'Income Tax Portal', path: 'https://eportal.incometax.gov.in/iec/foservices/#/login', external: true },
          { name: 'GST Portal', path: 'https://services.gst.gov.in/services/login', external: true },
          { name: 'MCA', path: 'https://www.mca.gov.in/content/mca/global/en/home.html', external: true },
          { name: 'ICEGATE', path: 'https://www.icegate.gov.in/', external: true },
          { name: 'DGFT', path: 'https://www.dgft.gov.in/', external: true },
          { name: 'ICAI', path: 'https://www.icai.org/', external: true },
          { name: 'HSN / SAC Search', path: 'https://services.gst.gov.in/services/searchhsnsac', external: true },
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
        name: 'Tax Utilities', 
        path: '#',
        subItems: [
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
        name: 'Compliance Calendar', 
        path: '/due-dates',
        subItems: [
          { name: 'GST Due Dates', path: '/due-dates?category=GST Due Dates' },
          { name: 'Income Tax Due Dates', path: '/due-dates?category=Income Tax Due Dates' },
          { name: 'TDS Due Dates', path: '/due-dates?category=TDS Due Dates' },
          { name: 'ROC Due Dates', path: '/due-dates?category=ROC Due Dates' }
        ]
      },
      { 
        name: 'Acts & Rules', 
        path: '#',
        subItems: [
          { name: 'Income Tax Act', path: 'https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx', external: true },
          { name: 'GST Act', path: 'https://cbic-gst.gov.in/gst-acts.html', external: true },
          { name: 'Companies Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/companies-act-2013.html', external: true },
          { name: 'LLP Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/llp-act-2008.html', external: true },
          { name: 'SEBI Regulations', path: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3&smid=0', external: true }
        ]
      },
      { 
        name: 'FAQs', 
        path: '/faqs'
      }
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
        "bg-[#0F172A] text-white text-xs py-2.5 hidden md:block transition-all duration-300",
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
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1 lg:py-2" : "bg-white py-3 lg:py-4 border-b border-gray-100"
      )}>
       <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between lg:justify-start">
  <Link
    to="/"
    className="flex items-center gap-2 flex-shrink-0 mr-4 lg:mr-10 py-1 lg:py-0 max-w-[75%] lg:max-w-[340px] lg:h-[72px]"
  >
    <img
      src="/logo.png"
      alt="Hariharan N & Co"
      
      className="w-[50px] h-[75px] sm:w-[70px] sm:h-[105px] lg:w-[100px] lg:h-[150px] object-contain flex-shrink-0"
    />

    <div
      className="flex flex-col justify-center"
      style={{
        gap: "2px",
        transform: "translateY(2px)"
      }}
    >
  <span
   className="text-[#0F172A] font-bold text-[18px] sm:text-[22px] lg:text-[25px] xl:text-[27px]"
   style={{
  fontFamily: ' serif',
  fontWeight: 700,
  letterSpacing: '-0.4px',
  lineHeight: '1',
  whiteSpace: 'nowrap'
}}
  >
    Hariharan N & Co
  </span>

  <span
    className="text-[#6B7280] font-medium text-[12px] sm:text-[13px] lg:text-[15px]"
    style={{
      fontFamily: '"Inter", sans-serif',
      letterSpacing: '0.3px',
      lineHeight: '1',
      whiteSpace: 'nowrap'
    }}
  >
    Chartered Accountants
  </span>
</div>
          </Link>

          {/* Desktop Menu */}
         <div className="hidden md:flex flex-1 justify-center items-center space-x-8 xl:space-x-12">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link 
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors flex items-center py-2 relative group/link whitespace-nowrap",
                    location.pathname === link.path || location.pathname.startsWith(link.path) && link.path !== '/' 
                      ? "text-gold-600" 
                      : "text-navy-800 hover:text-gold-600"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4 ml-1 opacity-70 group-hover:rotate-180 transition-transform" />}
                  <span className={cn("absolute bottom-0 left-0 h-0.5 bg-gold-500 transition-all duration-300", 
                    location.pathname === link.path || location.pathname.startsWith(link.path) && link.path !== '/' 
                      ? "w-full" : "w-0 group-hover/link:w-full"
                  )}></span>
                </Link>
                
                {/* Dropdown Menu */}
                {link.dropdown && (
                  <div className="absolute top-full left-0 pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 w-64 z-50">
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 shadow-xl relative">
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
                              <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2 shadow-xl max-h-[70vh] overflow-y-auto">
                                {dropItem.subItems.map(subItem => (
                                  subItem.external ? (
                                    <a 
                                      key={subItem.name} 
                                      href={subItem.path} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="flex justify-between items-center px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                                    >
                                      {subItem.name}
                                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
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
          </div>

          {/* Desktop Right Buttons */}
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0 ml-4 xl:ml-8">
            <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors p-2 rounded-full hover:bg-slate-50 group">
              <SearchIcon className="w-5 h-5 transform group-hover:scale-110 transition-transform" />
            </Link>
            <Link 
              to="/contact" 
              className="bg-[#0F172A] text-white px-7 py-2.5 rounded-lg text-sm font-medium hover:bg-[#1E293B] transition-all shadow-sm hover:shadow-md"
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
        "md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-y-auto rounded-b-xl border-t border-gray-100",
        mobileMenuOpen ? "max-h-[85vh]" : "max-h-0"
      )}>
        <div className="px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.dropdown ? (
                <button
                  onClick={() => toggleMobileDropdown(link.name)}
                  className="w-full flex items-center justify-between px-4 py-3 lg:py-2 text-base font-medium text-[#0F172A] hover:text-[#D4AF37] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.name}
                  <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", activeMobileDropdown === link.name ? "rotate-180" : "")} />
                </button>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full px-4 py-3 lg:py-2 text-base font-medium text-[#0F172A] hover:text-[#D4AF37] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
              )}
              
              <div className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                activeMobileDropdown === link.name ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
              )}>
                {link.dropdown && (
                  <div className="pl-4 pb-2 space-y-1 bg-slate-50/50 rounded-lg mt-1">
                    {link.dropdown.map(drop => (
                      <div key={drop.name}>
                        {drop.subItems ? (
                          <button
                            onClick={() => toggleMobileSubDropdown(drop.name)}
                            className="w-full flex items-center justify-between px-4 py-3 lg:py-2 text-sm font-medium text-[#0F172A] hover:text-[#D4AF37] rounded-md transition-colors min-h-[44px] lg:min-h-0"
                          >
                            {drop.name}
                            <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", activeMobileSubDropdown === drop.name ? "rotate-180" : "")} />
                          </button>
                        ) : (
                          <Link
                            to={drop.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block w-full px-4 py-3 lg:py-2 text-sm font-medium text-slate-600 hover:text-[#D4AF37] rounded-md transition-colors min-h-[44px] lg:min-h-0"
                          >
                            {drop.name}
                          </Link>
                        )}
                        
                        <div className={cn(
                          "overflow-hidden transition-all duration-300 ease-in-out",
                          activeMobileSubDropdown === drop.name ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        )}>
                          {drop.subItems && (
                            <div className="pl-4 py-2 space-y-2 border-l border-slate-200 ml-4 mb-2">
                              {drop.subItems.map(subItem => (
                                subItem.external ? (
                                  <a 
                                    key={subItem.name} 
                                    href={subItem.path} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex justify-between items-center px-4 py-3 lg:py-2 text-sm text-slate-600 hover:text-[#D4AF37] transition-colors min-h-[44px] lg:min-h-0"
                                  >
                                    {subItem.name}
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                                  </a>
                                ) : (
                                  <Link 
                                    key={subItem.name} 
                                    to={subItem.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full flex items-center px-4 py-3 lg:py-2 text-sm text-slate-600 hover:text-[#D4AF37] transition-colors min-h-[44px] lg:min-h-0"
                                  >
                                    {subItem.name}
                                  </Link>
                                )
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="px-4 py-4 mt-4 border-t border-gray-100">
            <Link 
              to="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex justify-center w-full bg-[#0F172A] text-white px-7 py-3 rounded-lg text-sm font-medium hover:bg-[#D4AF37] transition-all shadow-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
