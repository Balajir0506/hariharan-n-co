const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

if (!content.includes('ExternalLink')) {
  content = content.replace(
    "import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search as SearchIcon, ChevronRight } from 'lucide-react';",
    "import { Menu, X, ChevronDown, Phone, Mail, MapPin, Search as SearchIcon, ChevronRight, ExternalLink } from 'lucide-react';"
  );
}

const oldDesktopLink = `<a 
                                      key={subItem.name} 
                                      href={subItem.path} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                                    >
                                      {subItem.name}
                                    </a>`;

const newDesktopLink = `<a 
                                      key={subItem.name} 
                                      href={subItem.path} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="flex justify-between items-center px-4 py-2 text-sm text-gray-700 hover:bg-slate-50 hover:text-gold-600 transition-colors"
                                    >
                                      {subItem.name}
                                      <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                                    </a>`;

content = content.replace(oldDesktopLink, newDesktopLink);

const oldMobileLink = `<a 
                                key={subItem.name} 
                                href={subItem.path} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="block px-4 py-1.5 text-sm text-slate-600 hover:text-gold-600"
                              >
                                {subItem.name}
                              </a>`;

const newMobileLink = `<a 
                                key={subItem.name} 
                                href={subItem.path} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex justify-between items-center px-4 py-1.5 text-sm text-slate-600 hover:text-gold-600"
                              >
                                {subItem.name}
                                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                              </a>`;

content = content.replace(oldMobileLink, newMobileLink);

fs.writeFileSync('src/components/layout/Navbar.tsx', content);
