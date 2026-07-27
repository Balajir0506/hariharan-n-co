const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace(
  'className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-auto object-contain object-left transition-all"',
  'className="w-[280px] sm:w-[350px] md:w-[420px] lg:w-[480px] h-auto max-h-[120px] object-contain object-left transition-all"'
);

// We'll also adjust the padding of the navbar if needed to fit the larger logo height, 
// wait, the image will just scale.
fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Navbar logo size increased");
