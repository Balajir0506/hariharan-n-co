const fs = require('fs');

let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const searchRegex = /<Link to="\/search" className="text-navy-900 hover:text-gold-600 transition-colors">\s*<SearchIcon className="w-5 h-5" \/>\s*<\/Link>/g;

const searchReplacement = `<Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors p-2 rounded-full hover:bg-slate-50 group">
              <SearchIcon className="w-5 h-5 transform group-hover:scale-110 transition-transform" />
            </Link>`;

content = content.replace(searchRegex, searchReplacement);

const contactRegex = /<Link \s*to="\/contact" \s*className="bg-navy-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-500 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"\s*>\s*Contact Us\s*<\/Link>/g;

const contactReplacement = `<Link 
              to="/contact" 
              className="bg-gradient-to-r from-navy-900 to-[#0A2342] text-white px-7 py-2.5 rounded-xl text-sm font-medium hover:from-gold-600 hover:to-gold-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
            >
              Contact Us
            </Link>`;

content = content.replace(contactRegex, contactReplacement);

fs.writeFileSync('src/components/layout/Navbar.tsx', content);
