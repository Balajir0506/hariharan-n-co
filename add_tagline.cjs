const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const oldText = `<span className="text-[#C9A227] text-xs md:text-[14px] lg:text-[15px] font-medium tracking-[1px] leading-snug mt-1">
                Chartered Accountants
              </span>
            </div>`;

const newText = `<span className="text-[#C9A227] text-xs md:text-[14px] lg:text-[15px] font-medium tracking-[1px] leading-snug mt-1">
                Chartered Accountants
              </span>
              <span className="hidden md:block text-gray-500 text-[10px] md:text-[12px] font-light leading-none mt-1">
                Trusted Financial & Tax Advisors
              </span>
            </div>`;

content = content.replace(oldText, newText);
fs.writeFileSync('src/components/layout/Navbar.tsx', content);
