const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace(
    'className="h-[60px] md:h-[68px] lg:h-[74px] w-auto object-contain transition-all py-1"',
    'className="h-[50px] md:h-[60px] lg:h-[68px] w-auto object-contain transition-all"'
);

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
console.log("Updated height!");
