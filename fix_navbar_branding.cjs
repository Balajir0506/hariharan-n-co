const fs = require('fs');

let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regex = /<Link to="\/" className="flex items-center group.*?<\/Link>/s;

const newBranding = `<Link to="/" className="flex items-center group" style={{ gap: '18px' }}>
            <img 
              src="/ca-logo.svg" 
              alt="CA INDIA Logo" 
              loading="lazy"
              className="h-[42px] md:h-[50px] lg:h-[58px] w-auto object-contain transition-all" 
            />
            <div className="flex flex-col justify-center">
              <span 
                className="text-[#0A2342] font-semibold whitespace-nowrap"
                style={{ 
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(24px, 2.5vw, 32px)',
                  lineHeight: '1.15',
                  letterSpacing: '0px'
                }}
              >
                Hariharan N & Co
              </span>
              <span 
                className="text-[#C9A227] font-medium"
                style={{ 
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '15px',
                  letterSpacing: '1px'
                }}
              >
                Chartered Accountants
              </span>
            </div>
          </Link>`;

content = content.replace(regex, newBranding);

fs.writeFileSync('src/components/layout/Navbar.tsx', content);
