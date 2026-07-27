const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regex = /<Link to="\/" className="flex items-center group">[\s\S]*?<\/Link>/;

const newLink = `<Link to="/" className="flex items-center group" style={{ gap: '12px' }}>
            <img 
              src="/logo.png" 
              alt="CA INDIA Logo" 
              loading="lazy"
              onError={(e) => { e.currentTarget.src = "/ca-logo.svg"; }}
              className="h-[36px] md:h-[42px] lg:h-[48px] w-auto object-contain transition-all" 
            />
            <div className="flex flex-col justify-center">
              <span 
                className="text-[#0A2342] whitespace-nowrap text-[20px] md:text-[23px] lg:text-[26px]"
                style={{ 
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 500,
                  lineHeight: '1.2',
                  letterSpacing: '0px'
                }}
              >
                Hariharan N & Co
              </span>
              <span 
                className="text-[#C9A227] text-[13px]"
                style={{ 
                  fontFamily: '"Inter", sans-serif',
                  fontWeight: 500,
                  letterSpacing: '0.8px'
                }}
              >
                Chartered Accountants
              </span>
            </div>
          </Link>`;

if (regex.test(navbar)) {
    navbar = navbar.replace(regex, newLink);
    // Ensure navbar height is max 78px
    // The classes for the nav element
    navbar = navbar.replace(
        'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1" : "bg-white py-1.5"',
        'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1" : "bg-white py-2"'
    );
    // If it's missing the py-1.5 because of previous edits, let's just make sure it's not py-3 or py-4
    navbar = navbar.replace(/py-3/g, 'py-2').replace(/py-4/g, 'py-2');
    fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
    console.log("Navbar fixed!");
} else {
    console.log("Navbar regex not found!");
}
