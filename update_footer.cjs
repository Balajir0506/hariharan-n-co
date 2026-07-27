const fs = require('fs');

const footerCode = `import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F1E36] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex flex-col mb-6">
              <img src="/footer%20img.png" alt="Hariharan N & Co" className="max-w-[220px] w-full h-auto object-contain mx-auto md:mx-0" />
            </div>
            <p className="text-[#E5E7EB] text-[17px] leading-[1.8]">
              Delivering excellence in auditing, taxation, and advisory services. Partnering in your growth with integrity and professional expertise.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-white transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-white text-white transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-3 mt-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Partners', path: '/partners' },
                { name: 'Careers', path: '/careers' },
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
          <div>
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-3 mt-4">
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
          <div>
            <h4 className="font-serif text-[30px] font-bold mb-6 text-white relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#D4AF37]"></span>
            </h4>
            <ul className="space-y-6 mt-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-[#D4AF37] mr-3 mt-1 flex-shrink-0" />
                <span className="text-[#E5E7EB] text-[17px] leading-[1.8]">
                  Old No.10, New No.18, Ground Floor,<br />
                  West Tank Street,<br />
                  Thiruvanmiyur, Chennai – 600041.
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-[#D4AF37] mr-3 flex-shrink-0" />
                <a href="tel:+918838338283" className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-colors">
                  +91 8838338283
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-[#D4AF37] mr-3 flex-shrink-0" />
                <a href="mailto:ca.hariharann@outlook.com" className="text-[#E5E7EB] hover:text-[#D4AF37] text-[17px] transition-colors break-all">
                  ca.hariharann@outlook.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-[14px] text-white/70">
            &copy; 2026 Hariharan N & Co. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
`;

fs.writeFileSync('src/components/layout/Footer.tsx', footerCode);
