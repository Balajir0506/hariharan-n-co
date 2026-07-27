const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

const oldLogo = `<img src="/logo.png" alt="Hariharan N & Co." class="loader-logo" />`;
const newLogo = `<img src="/logo.png" alt="CA INDIA Logo" class="loader-logo" />`;
content = content.replace(oldLogo, newLogo);

fs.writeFileSync('index.html', content);
