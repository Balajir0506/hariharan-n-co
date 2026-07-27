const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace(
    'className="h-[80px] md:h-[100px] lg:h-[120px] w-auto object-contain transition-all py-2"',
    'className="h-[60px] md:h-[68px] lg:h-[74px] w-auto object-contain transition-all py-1"'
);

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Updated height!");
