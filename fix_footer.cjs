const fs = require('fs');
let footer = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
footer = footer.replace('<img src="/logo.png" alt="Hariharan N & Co." className="h-16 w-auto object-contain bg-white p-2 rounded-lg inline-block" style={{ width: \'fit-content\' }} />', '<img src="/logo.png" alt="Hariharan N & Co." onError={(e) => { e.currentTarget.src = "/ca-logo.svg"; }} className="h-16 w-auto object-contain bg-white p-2 rounded-lg inline-block" style={{ width: \'fit-content\' }} />');
fs.writeFileSync('src/components/layout/Footer.tsx', footer);
