const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regexLink = /<Link to="\/" className="flex items-center group" style={{ gap: '12px' }}>[\s\S]*?<\/Link>/;

const newLink = `<Link to="/" className="flex items-center group py-2">
            <img 
              src="/logo.png" 
              alt="Hariharan N & Co. Logo" 
              loading="lazy"
              onError={(e) => { e.currentTarget.src = "/ca-logo.svg"; }}
              className="h-[60px] md:h-[80px] lg:h-[90px] w-auto object-contain transition-all" 
            />
          </Link>`;

if (regexLink.test(navbar)) {
    navbar = navbar.replace(regexLink, newLink);
} else {
    console.log("Could not find regexLink!");
}

navbar = navbar.replace(
    'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1" : "bg-white py-2"',
    'isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-1" : "bg-white py-3 border-b border-gray-100"'
);

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Updated navbar!");
