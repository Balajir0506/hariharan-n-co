const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace('space-x-6 lg:space-x-8', 'space-x-4 lg:space-x-6 ml-auto');

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
