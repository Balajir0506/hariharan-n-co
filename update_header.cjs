const fs = require('fs');

let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

// Replace Nav tag up to Desktop Menu
const oldNav = `<nav className={cn(
        "transition-all duration-300 border-b border-gray-100/10",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-white py-4"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img src="/logo.png" alt="Hariharan N & Co." className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Menu */}`;

const newNav = `<nav className={cn(
        "transition-all duration-300 border-b border-gray-100/10",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-white py-3"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center group gap-3 md:gap-4">
            <img 
              src="/logo.png" 
              alt="CA INDIA Logo" 
              loading="lazy"
              className="h-[42px] md:h-[50px] lg:h-[60px] w-auto object-contain transition-all" 
            />
            <div className="flex flex-col justify-center">
              <span className="text-[#0A2342] text-xl md:text-[26px] lg:text-[30px] font-bold font-serif leading-none tracking-tight">
                Hariharan N & Co.
              </span>
              <span className="text-[#C9A227] text-xs md:text-[14px] lg:text-[15px] font-medium tracking-[1px] leading-snug mt-1">
                Chartered Accountants
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}`;

content = content.replace(oldNav, newNav);

// Replace Link in Desktop Menu mapping
const oldLinkStr = `                <Link 
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors flex items-center py-4",
                    location.pathname === link.path || location.pathname.startsWith(link.path) && link.path !== '/' 
                      ? "text-gold-600" 
                      : "text-navy-800 hover:text-gold-500"
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-4 h-4 ml-1 opacity-70 group-hover:rotate-180 transition-transform" />}
                </Link>`;

const newLinkStr = `                <Link 
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors flex items-center py-4 relative group/link",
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
                </Link>`;

content = content.replace(oldLinkStr, newLinkStr);

// Replace Search and Contact Us buttons
const oldButtons = `                        <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors">
              <SearchIcon className="w-5 h-5" />
            </Link>
            <Link 
              to="/contact" 
              className="bg-navy-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-500 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
            >
              Contact Us
            </Link>`;

const newButtons = `            <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors p-2 rounded-full hover:bg-slate-50 group">
              <SearchIcon className="w-5 h-5 transform group-hover:scale-110 transition-transform" />
            </Link>
            <Link 
              to="/contact" 
              className="bg-gradient-to-r from-navy-900 to-[#0A2342] text-white px-7 py-2.5 rounded-xl text-sm font-medium hover:from-gold-600 hover:to-gold-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
            >
              Contact Us
            </Link>`;

content = content.replace(oldButtons, newButtons);

// Increase spacing between Desktop Menu items
const oldDesktopMenuDiv = `<div className="hidden md:flex items-center space-x-8">`;
const newDesktopMenuDiv = `<div className="hidden md:flex items-center space-x-6 lg:space-x-8">`;
content = content.replace(oldDesktopMenuDiv, newDesktopMenuDiv);

fs.writeFileSync('src/components/layout/Navbar.tsx', content);
