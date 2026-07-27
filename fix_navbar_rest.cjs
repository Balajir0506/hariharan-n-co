const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace('bg-navy-900 text-white text-xs py-2', 'bg-[#0F172A] text-white text-xs py-2.5');

const contactBtnRegex = /<Link \s*to="\/contact" \s*className="bg-gradient-to-r from-navy-900 to-\[#0A2342\] text-white px-7 py-2\.5 rounded-xl text-sm font-medium hover:from-gold-600 hover:to-gold-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0\.5 duration-300"\s*>\s*Contact Us\s*<\/Link>/;

const newContactBtn = `<Link 
              to="/contact" 
              className="bg-[#0F172A] text-white px-7 py-2.5 rounded-lg text-sm font-medium hover:bg-[#1E293B] transition-all shadow-sm hover:shadow-md"
            >
              Contact Us
            </Link>`;

if (contactBtnRegex.test(navbar)) {
    navbar = navbar.replace(contactBtnRegex, newContactBtn);
    console.log("Updated contact button");
} else {
    console.log("Could not find contact button");
    // Fallback: simpler regex
    navbar = navbar.replace(/bg-gradient-to-r from-navy-900 to-\[#0A2342\] text-white px-7 py-2.5 rounded-xl text-sm font-medium hover:from-gold-600 hover:to-gold-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300/g, 'bg-[#0F172A] text-white px-7 py-2.5 rounded-lg text-sm font-medium hover:bg-[#1E293B] transition-all shadow-sm hover:shadow-md');
}

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Updated navbar rest!");
