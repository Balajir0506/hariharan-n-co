const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

if (!html.includes('fonts.googleapis.com')) {
    html = html.replace('</title>', `</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">`);
}

html = html.replace(/<img src="\/logo.png" alt="CA INDIA Logo" class="loader-logo" \/>/g, '<img src="/ca-logo.svg" alt="CA INDIA Logo" class="loader-logo" />');

fs.writeFileSync('index.html', html);
