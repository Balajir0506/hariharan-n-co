const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regex = /<Link to="\/" className="flex items-center gap-6 flex-shrink-0 mr-8 lg:mr-12">[\s\S]*?<\/Link>/;

const newLink = `<Link to="/" className="flex items-center gap-[18px] flex-shrink-0 mr-8 lg:mr-12 w-auto lg:w-[360px]">
            <img
              src="/logo.png"
              alt="Hariharan N & Co"
              loading="lazy"
              className="h-[70px] w-auto object-contain"
            />
            <div className="flex flex-col justify-center" style={{ gap: '4px' }}>
              <span className="text-[#0F172A] font-serif font-bold text-[22px] md:text-[24px] lg:text-[28px]" style={{ fontFamily: '"Playfair Display", serif', letterSpacing: '-0.5px', lineHeight: '1.05' }}>
                Hariharan N & Co
              </span>
              <span className="text-[#6B7280] font-sans font-medium text-[16px]" style={{ fontFamily: '"Inter", sans-serif', letterSpacing: '0.5px', lineHeight: '1' }}>
                Chartered Accountants
              </span>
            </div>
          </Link>`;

if (regex.test(navbar)) {
    navbar = navbar.replace(regex, newLink);
    fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
    console.log("Navbar updated with smaller typography");
} else {
    console.log("Regex not matched");
}
