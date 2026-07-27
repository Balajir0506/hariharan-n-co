const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

content = content.replace(
    'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-white py-3"',
    'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1" : "bg-white py-1.5"'
);

const oldBranding = `<Link to="/" className="flex items-center group" style={{ gap: '18px' }}>
            <img 
              src="/ca-logo.svg" 
              alt="CA INDIA Logo" 
              loading="lazy"
              className="h-[42px] md:h-[50px] lg:h-[58px] w-auto object-contain transition-all" 
            />
            <div className="flex flex-col justify-center">
              <span 
                className="text-[#0A2342] font-semibold whitespace-nowrap text-[24px] md:text-[28px] lg:text-[32px]"
                style={{ 
                  fontFamily: '"Playfair Display", serif',
                  lineHeight: '1.15',
                  letterSpacing: '0px'
                }}
              >
                Hariharan N & Co
              </span>
              <span 
                className="text-[#C9A227] font-medium text-[15px]"
                style={{ 
                  fontFamily: '"Inter", sans-serif',
                  letterSpacing: '1px'
                }}
              >
                Chartered Accountants
              </span>
            </div>
          </Link>`;

const newBranding = `<Link to="/" className="flex items-center group" style={{ gap: '12px' }}>
            <img 
              src="/ca-logo.svg" 
              alt="CA INDIA Logo" 
              loading="lazy"
              className="h-[36px] md:h-[42px] lg:h-[48px] w-auto object-contain transition-all" 
            />
            <div className="flex flex-col justify-center">
              <span 
                className="text-[#0A2342] font-medium whitespace-nowrap text-[20px] md:text-[23px] lg:text-[26px]"
                style={{ 
                  fontFamily: '"Playfair Display", serif',
                  lineHeight: '1.2',
                  letterSpacing: '0px'
                }}
              >
                Hariharan N & Co
              </span>
              <span 
                className="text-[#C9A227] font-medium text-[13px]"
                style={{ 
                  fontFamily: '"Inter", sans-serif',
                  letterSpacing: '0.8px'
                }}
              >
                Chartered Accountants
              </span>
            </div>
          </Link>`;

content = content.replace(oldBranding, newBranding);
fs.writeFileSync('src/components/layout/Navbar.tsx', content);
