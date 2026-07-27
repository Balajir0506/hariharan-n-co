const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const targetStr = `            ))}
            
            <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors p-2 rounded-full hover:bg-slate-50 group">`;

const replaceStr = `            ))}
          </div>

          {/* Desktop Right Buttons */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0 ml-4 xl:ml-8">
            <Link to="/search" className="text-navy-900 hover:text-gold-600 transition-colors p-2 rounded-full hover:bg-slate-50 group">`;

if (navbar.includes(targetStr)) {
    navbar = navbar.replace(targetStr, replaceStr);
    console.log("Replaced using string");
} else {
    console.log("String not found");
}

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
