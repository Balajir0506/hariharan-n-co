const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regex = /<Link to="\/" className="flex items-center group" style={{ gap: '12px' }}>\s*<img\s*src="\/logo\.png"\s*alt="CA INDIA Logo"\s*loading="lazy"\s*className="h-\[36px\] md:h-\[42px\] lg:h-\[48px\] w-auto object-contain transition-all"\s*\/>\s*<div className="flex flex-col justify-center">[\s\S]*?<\/div>\s*<\/Link>/;

const newLink = `<Link to="/" className="flex items-center group">
            <img 
              src="/logo.png" 
              alt="Hariharan N & Co. Logo" 
              loading="lazy"
              className="h-[80px] md:h-[100px] lg:h-[120px] w-auto object-contain transition-all py-2" 
            />
          </Link>`;

if (regex.test(navbar)) {
    navbar = navbar.replace(regex, newLink);
    fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
    console.log("Replaced successfully!");
} else {
    console.log("Could not find the regex match.");
}
