const fs = require('fs');

// 1. App.tsx
let appContent = fs.readFileSync('src/App.tsx', 'utf8');
appContent = appContent.replace("import { Downloads } from './pages/Downloads';\n", "");
appContent = appContent.replace("          <Route path=\"downloads\" element={<Downloads />} />\n", "");
fs.writeFileSync('src/App.tsx', appContent);

// 2. Navbar.tsx
let navbarContent = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');
const navbarMatch = navbarContent.match(/\{\s*name:\s*'Forms & Downloads',\s*path:\s*'\/downloads',[\s\S]*?\]\s*\},/);
if (navbarMatch) {
  navbarContent = navbarContent.replace(navbarMatch[0], "");
  fs.writeFileSync('src/components/layout/Navbar.tsx', navbarContent);
}

// 3. KnowledgeCenter.tsx
let kcContent = fs.readFileSync('src/pages/KnowledgeCenter.tsx', 'utf8');
const kcMatch = kcContent.match(/\{\s*title:\s*'Forms & Downloads',[\s\S]*?\}\s*\},/);
if (kcMatch) {
  kcContent = kcContent.replace(kcMatch[0], "");
  fs.writeFileSync('src/pages/KnowledgeCenter.tsx', kcContent);
}
