const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

html = html.replace('family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap', 'family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

fs.writeFileSync('index.html', html);
