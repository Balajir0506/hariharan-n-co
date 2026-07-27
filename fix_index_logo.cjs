const fs = require('fs');
let index = fs.readFileSync('index.html', 'utf8');
index = index.replace('<img src="/logo.png" alt="CA INDIA Logo" class="loader-logo" />', '<img src="/logo.png" alt="CA INDIA Logo" class="loader-logo" onerror="this.src=\'/ca-logo.svg\'" />');
fs.writeFileSync('index.html', index);
