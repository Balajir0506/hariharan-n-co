const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

// 1. Replace the Link logo part
const logoRegex = /<Link to="\/" className="flex items-center gap-\[18px\] flex-shrink-0 mr-8 lg:mr-12 w-auto lg:w-\[360px\]">[\s\S]*?<\/Link>/;
const newLogo = `<Link to="/" className="flex items-center gap-[16px] flex-shrink-0 w-auto max-w-[380px]">
            <img
              src="/logo.png"
              alt="Hariharan N & Co"
              loading="lazy"
              className="w-[70px] h-auto object-contain"
            />
            <div className="flex flex-col justify-center" style={{ gap: '4px' }}>
              <span className="text-[#0F172A] font-serif font-bold text-[30px]" style={{ fontFamily: '"Playfair Display", serif', letterSpacing: '-0.5px', lineHeight: '1.05', whiteSpace: 'nowrap' }}>
                Hariharan N & Co
              </span>
              <span className="text-[#6B7280] font-sans font-medium text-[16px]" style={{ fontFamily: '"Inter", sans-serif', letterSpacing: '0.5px', lineHeight: '1', whiteSpace: 'nowrap' }}>
                Chartered Accountants
              </span>
            </div>
          </Link>`;
navbar = navbar.replace(logoRegex, newLogo);

// 2. Adjust navigation and right buttons
// Let's replace the whole Desktop Menu container.
const desktopRegex = /<div className="hidden md:flex flex-1 justify-end items-center space-x-6 lg:space-x-8">([\s\S]*?)<Link to="\/search"[\s\S]*?<\/div>/;

// Wait, I need to match exactly up to the end of the div.
// Let's use a simpler regex or split by chunks.
