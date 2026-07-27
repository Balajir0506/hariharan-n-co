const fs = require('fs');

// Navbar.tsx
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');
const navbarRegex = /<Link to="\/" className="flex items-center flex-shrink-0 mr-12 w-\[320px\] lg:w-\[360px\]">[\s\S]*?<\/Link>/;
const navbarReplacement = `<Link to="/" className="flex items-center gap-4 flex-shrink-0 mr-12">
            <img
              src="/ca-logo.svg"
              alt="Hariharan N & Co Logo"
              loading="lazy"
              className="h-[70px] w-auto object-contain"
            />
            <div className="flex flex-col justify-center">
              <span className="text-[#0F172A] font-serif text-xl sm:text-2xl font-bold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                Hariharan N & Co
              </span>
              <span className="text-slate-600 font-sans text-xs sm:text-sm font-medium tracking-wider" style={{ fontFamily: '"Inter", sans-serif' }}>
                Chartered Accountants
              </span>
            </div>
          </Link>`;
if (navbarRegex.test(navbar)) {
    navbar = navbar.replace(navbarRegex, navbarReplacement);
    fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
    console.log("Navbar updated");
} else {
    console.log("Navbar regex not matched");
}

// Footer.tsx
let footer = fs.readFileSync('src/components/layout/Footer.tsx', 'utf8');
const footerRegex = /<div className="flex flex-col">\s*<img src="\/logo\.png"[\s\S]*?<\/div>/;
const footerReplacement = `<div className="flex flex-col">
              <div className="flex items-center gap-4 bg-white p-3 rounded-lg inline-flex w-fit">
                <img src="/ca-logo.svg" alt="Hariharan N & Co. Logo" className="h-[60px] w-auto object-contain" />
                <div className="flex flex-col justify-center">
                  <span className="text-[#0F172A] font-serif text-xl font-bold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
                    Hariharan N & Co
                  </span>
                  <span className="text-slate-600 font-sans text-xs font-medium tracking-wider" style={{ fontFamily: '"Inter", sans-serif' }}>
                    Chartered Accountants
                  </span>
                </div>
              </div>
            </div>`;
if (footerRegex.test(footer)) {
    footer = footer.replace(footerRegex, footerReplacement);
    fs.writeFileSync('src/components/layout/Footer.tsx', footer);
    console.log("Footer updated");
} else {
    console.log("Footer regex not matched");
}

// index.html
let index = fs.readFileSync('index.html', 'utf8');
const indexRegex = /<div id="initial-loader">\s*<img src="\/logo\.png" alt="Hariharan N & Co" class="loader-logo" \/>/;
const indexReplacement = `<div id="initial-loader">
        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 24px;">
          <img src="/ca-logo.svg" alt="Hariharan N & Co Logo" class="loader-logo" />
          <div style="display: flex; flex-direction: column; justify-content: center; text-align: left;">
            <span style="color: #0F172A; font-family: 'Playfair Display', serif; font-size: 24px; font-weight: bold; line-height: 1.2;">Hariharan N & Co</span>
            <span style="color: #475569; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 0.05em;">Chartered Accountants</span>
          </div>
        </div>`;
if (indexRegex.test(index)) {
    index = index.replace(indexRegex, indexReplacement);
    fs.writeFileSync('index.html', index);
    console.log("index.html updated");
} else {
    console.log("index.html regex not matched");
}
