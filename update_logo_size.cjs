const fs = require('fs');

// Navbar
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');
navbar = navbar.replace(
  'className="h-[60px] md:h-[80px] lg:h-[90px] w-auto object-contain transition-all"',
  'className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-auto object-contain object-left transition-all"'
);
fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Navbar updated");

// Footer
let footer = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
footer = footer.replace(
  'className="h-16 w-auto object-contain bg-white p-2 rounded-lg inline-block" style={{ width: \'fit-content\' }}',
  'className="w-[250px] sm:w-[300px] h-auto object-contain bg-white p-2 rounded-lg inline-block object-left"'
);
fs.writeFileSync('src/components/layout/Footer.tsx', footer);
console.log("Footer updated");
