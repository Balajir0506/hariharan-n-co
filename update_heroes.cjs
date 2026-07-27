const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  if (file === 'Home.tsx') continue;
  
  let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  let originalContent = content;

  // Replace heading classes
  content = content.replace(/className="text-(?:3|4)xl md:text-(?:4|5)xl font-bold font-serif(?: mb-\d+)?"/g, 
    'className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6"\n            style={{ fontFamily: \'"Cormorant Garamond", serif\', fontWeight: 700 }}');
    
  // Also for Legal.tsx, we need to add text-center to the wrapper if it is center aligned
  // The requirement says:
  // "Hero subtitle: Color: rgba(255,255,255,0.85), Font Size: 22px, Max Width: 850px, Center aligned"
  
  // Replace the subtitle. 
  // Let's identify subtitles by: className="text-xl text-slate-300 max-w-...
  content = content.replace(/className="text-xl text-slate-300 max-w-(?:2|3)xl(?: mx-auto)?"/g,
    'className="text-[22px] max-w-[850px] mx-auto text-center"\n            style={{ color: \'rgba(255,255,255,0.85)\' }}');

  // In Legal.tsx, subtitles are: <p className="text-slate-300">
  // Let's specifically target the hero <p> in Legal.tsx
  if (file === 'Legal.tsx') {
    content = content.replace(/<p className="text-slate-300">/g, 
      '<p className="text-[22px] max-w-[850px] mx-auto text-center"\n            style={{ color: \'rgba(255,255,255,0.85)\' }}>');
    
    // Also the wrapper might need text-center
    content = content.replace(/className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"/g,
      'className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"');
  }

  // Same text-center logic for ServiceDetail.tsx wrapper if needed:
  if (file === 'ServiceDetail.tsx') {
    // We already have 'className="text-xl text-slate-300 max-w-3xl"' which is replaced.
    // Ensure the wrapper is centered. 
    // Wait, let's look at ServiceDetail.tsx
  }

  if (content !== originalContent) {
    fs.writeFileSync(path.join(pagesDir, file), content);
    console.log(`Updated ${file}`);
  }
}
