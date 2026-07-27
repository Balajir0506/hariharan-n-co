import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F1E36] text-white pt-16 lg:pt-20 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="flex flex-col mb-6">
              <img src="/footer%20img.png" alt="Hariharan N & Co" loading="lazy" className="max-w-[220px] w-full h-auto object-contain mx-auto lg:mx-0" />
            </div>
            <p className="text-[#E5E7EB] text-[17px] leading-[1.8]">
              Delivering excellence in auditing, taxation, and advisory services. Partnering in your growth with integrity and professional expertise.
            </p>
            <div className="flex justify-center lg:justify-start space-x-4 pt-2 w-full">
              <a href="https://www.linkedin.com/in/ca-hariharan-nithiyanantham-73ba8014b/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-3 mt-4 flex flex-col items-center lg:items-start">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Insights', path: '/knowledge-center' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-all duration-300 flex items-center group transform hover:translate-x-2 w-fit">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-3 mt-4 flex flex-col items-center lg:items-start">
              {[
                { name: 'Auditing & Assurance Services', path: '/services/audit-assurance' },
                { name: 'Taxation Services', path: '/services/taxation-services' },
                { name: 'Advisory Services', path: '/services/advisory-services' },
                { name: 'Financial Accounting Services', path: '/services/financial-accounting-services' },
                { name: 'Company Law & Secretarial', path: '/services/company-law-secretarial' }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-all duration-300 flex items-center group transform hover:translate-x-2 w-fit">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-6 mt-4 flex flex-col items-center lg:items-start">
              <li className="flex flex-col lg:flex-row items-center lg:items-start">
                <MapPin className="w-5 h-5 text-[#D4AF37] mb-2 lg:mb-0 lg:mr-3 lg:mt-1 flex-shrink-0" />
                <span className="text-[#E5E7EB] text-[17px] leading-[1.8]">
                  Old No.10, New No.18, Ground Floor,<br />
                  West Tank Street,<br />
                  Thiruvanmiyur, Chennai – 600041.
                </span>
              </li>
              <li className="flex flex-col lg:flex-row items-center lg:items-start">
                <Phone className="w-5 h-5 text-[#D4AF37] mb-2 lg:mb-0 lg:mr-3 flex-shrink-0" />
                <a href="tel:+918838338283" className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-colors">
                  +91 8838338283
                </a>
              </li>
              <li className="flex flex-col lg:flex-row items-center lg:items-start">
                <Mail className="w-5 h-5 text-[#D4AF37] mb-2 lg:mb-0 lg:mr-3 flex-shrink-0" />
                <a href="mailto:ca.hariharann@outlook.com" className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-colors break-all">
                  ca.hariharann@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col items-center">
          <p className="text-[14px] text-white/70">
            &copy; 2026 Hariharan N & Co All Rights Reserved.
          </p>
          <div className="mt-1">
            <a 
              href="https://www.linkedin.com/in/balajir0506/"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-xs text-white/40 hover:text-[#D4AF37] transition-colors duration-300 relative inline-block cursor-pointer"
            >
              Designed & Developed by Balaji R
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap justify-center items-center gap-3 text-[15px]">
            <Link to="/privacy-policy" className="text-white/75 hover:text-[#D4AF37] transition-colors duration-300">
              Privacy Policy
            </Link>
            <span className="text-white/75">|</span>
            <Link to="/terms-and-conditions" className="text-white/75 hover:text-[#D4AF37] transition-colors duration-300">
              Terms & Conditions
            </Link>
            <span className="text-white/75">|</span>
            <Link to="/disclaimer" className="text-white/75 hover:text-[#D4AF37] transition-colors duration-300">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
