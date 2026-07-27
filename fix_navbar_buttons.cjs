const fs = require('fs');
let navbar = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const regex = /\}\)\)\}\s*<Link to="\/search"/;
if (regex.test(navbar)) {
    navbar = navbar.replace(regex, `}))}
          </div>
          {/* Desktop Right Buttons */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0 ml-4 xl:ml-8">
            <Link to="/search"`);
    console.log("Buttons updated");
} else {
    console.log("Regex not matched");
    // let's print a snippet to see what's there
    const match = navbar.match(/}\)\)}[\s\S]{0,100}<Link to="\/search"/);
    if(match) console.log(match[0]);
}

fs.writeFileSync('src/components/layout/Navbar.tsx', navbar);
