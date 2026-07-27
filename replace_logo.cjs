const fs = require('fs');

let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');
navbar = navbar.replace(/src="\/ca-logo.svg"/g, 'src="/logo.png"');
fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);

let index = fs.readFileSync('index.html', 'utf8');
index = index.replace(/src="\/ca-logo.svg"/g, 'src="/logo.png"');
fs.writeFileSync('index.html', index);
