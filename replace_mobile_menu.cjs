const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const mobileMenuRegex = /\{\/\* Mobile Menu \*\/\}\s*<div className=\{cn\([\s\S]*?<\/header>/;

const newMobileMenu = `{/* Mobile Menu */}
      <div className={cn(
        "md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 overflow-y-auto rounded-b-xl border-t border-gray-100",
        mobileMenuOpen ? "max-h-[85vh]" : "max-h-0"
      )}>
        <div className="px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.dropdown ? (
                <button
                  onClick={() => toggleMobileDropdown(link.name)}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-[#0F172A] hover:text-[#D4AF37] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.name}
                  <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", activeMobileDropdown === link.name ? "rotate-180" : "")} />
                </button>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full px-4 py-3 text-base font-medium text-[#0F172A] hover:text-[#D4AF37] hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
              )}
              
              <div className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                activeMobileDropdown === link.name ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
              )}>
                {link.dropdown && (
                  <div className="pl-4 pb-2 space-y-1 bg-slate-50/50 rounded-lg mt-1">
                    {link.dropdown.map(drop => (
                      <div key={drop.name}>
                        {drop.subItems ? (
                          <button
                            onClick={() => toggleMobileSubDropdown(drop.name)}
                            className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:text-[#D4AF37] rounded-md transition-colors"
                          >
                            {drop.name}
                            <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", activeMobileSubDropdown === drop.name ? "rotate-180" : "")} />
                          </button>
                        ) : (
                          <Link
                            to={drop.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block w-full px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#D4AF37] rounded-md transition-colors"
                          >
                            {drop.name}
                          </Link>
                        )}
                        
                        <div className={cn(
                          "overflow-hidden transition-all duration-300 ease-in-out",
                          activeMobileSubDropdown === drop.name ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        )}>
                          {drop.subItems && (
                            <div className="pl-4 py-2 space-y-2 border-l border-slate-200 ml-4 mb-2">
                              {drop.subItems.map(subItem => (
                                subItem.external ? (
                                  <a 
                                    key={subItem.name} 
                                    href={subItem.path} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex justify-between items-center px-4 py-2 text-sm text-slate-600 hover:text-[#D4AF37] transition-colors"
                                  >
                                    {subItem.name}
                                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                                  </a>
                                ) : (
                                  <Link 
                                    key={subItem.name} 
                                    to={subItem.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full px-4 py-2 text-sm text-slate-600 hover:text-[#D4AF37] transition-colors"
                                  >
                                    {subItem.name}
                                  </Link>
                                )
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="px-4 py-4 mt-4 border-t border-gray-100">
            <Link 
              to="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex justify-center w-full bg-[#0F172A] text-white px-7 py-3 rounded-lg text-sm font-medium hover:bg-[#D4AF37] transition-all shadow-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}`;

if (mobileMenuRegex.test(navbar)) {
    navbar = navbar.replace(mobileMenuRegex, newMobileMenu);
    fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
    console.log("Mobile menu updated successfully");
} else {
    console.log("Mobile menu regex not matched");
}
