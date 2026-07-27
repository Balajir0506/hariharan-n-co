const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

// 1. Logo and Company Name fixes
const logoRegex = /<Link to="\/" className="flex items-center gap-\[18px\] flex-shrink-0 mr-8 lg:mr-12 w-auto lg:w-\[360px\]">[\s\S]*?<\/Link>/;
const newLogo = `<Link to="/" className="flex items-center gap-[16px] flex-shrink-0 mr-8 w-auto max-w-[380px]">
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
if (logoRegex.test(navbar)) {
    navbar = navbar.replace(logoRegex, newLogo);
    console.log("Logo updated");
} else {
    console.log("Logo regex not matched");
}

// 2. Desktop Menu wrapper
const desktopMenuRegex = /className="hidden md:flex flex-1 justify-end items-center space-x-6 lg:space-x-8"/;
if (desktopMenuRegex.test(navbar)) {
    navbar = navbar.replace(desktopMenuRegex, 'className="hidden lg:flex flex-1 justify-center items-center space-x-6 xl:space-x-8"');
    console.log("Desktop menu wrapper updated");
} else {
    console.log("Desktop menu wrapper regex not matched");
}

// 3. Desktop Menu link whitespace-nowrap
const linkClassRegex = /"text-sm font-medium transition-colors flex items-center py-2 relative group\/link",/g;
navbar = navbar.replace(linkClassRegex, '"text-sm font-medium transition-colors flex items-center py-2 relative group/link whitespace-nowrap",');
console.log("Link class updated");

// 4. Split Search/Contact into own wrapper
const buttonsRegex = /}\)\)}\s*<Link to="\/search"/;
if (buttonsRegex.test(navbar)) {
    navbar = navbar.replace(buttonsRegex, `}))}
          </div>
          {/* Desktop Right Buttons */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0 ml-8">
            <Link to="/search"`);
    console.log("Buttons split into new wrapper");
} else {
    console.log("Buttons split regex not matched");
}

// 5. Fix mobile menu button flex since we changed md to lg
const mobileMenuButtonRegex = /<div className="md:hidden flex items-center space-x-4">/;
if (mobileMenuButtonRegex.test(navbar)) {
    navbar = navbar.replace(mobileMenuButtonRegex, '<div className="lg:hidden flex items-center space-x-4">');
    console.log("Mobile menu button wrapper updated");
}

const mobileMenuRegex = /"md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-y-auto",/;
if (mobileMenuRegex.test(navbar)) {
    navbar = navbar.replace(mobileMenuRegex, '"lg:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-y-auto",');
    console.log("Mobile menu wrapper updated");
}

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
