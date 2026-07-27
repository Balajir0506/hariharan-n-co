const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

navbar = navbar.replace(
    'className="text-[#6B7280] font-sans font-medium text-[20px]"',
    'className="text-[#6B7280] font-sans font-medium text-[16px] lg:text-[20px]"'
);

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
