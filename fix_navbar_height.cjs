const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');
content = content.replace(/"text-sm font-medium transition-colors flex items-center py-4 relative group\/link"/g, '"text-sm font-medium transition-colors flex items-center py-2 relative group/link"');
fs.writeFileSync('src/components/layout/Navbar.tsx', content);
