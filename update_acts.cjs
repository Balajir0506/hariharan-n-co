const fs = require('fs');

let content = fs.readFileSync('src/pages/ActsRules.tsx', 'utf8');

// Replace button with a link
const oldButton = `<button className="flex items-center text-navy-800 hover:text-gold-600 font-medium text-sm transition-colors " >
                    View Act <ExternalLink className="w-4 h-4 ml-1.5" />
                  </button>`;

const newLink = `<a href={(act as any).url} target="_blank" rel="noopener noreferrer" className="flex items-center text-navy-800 hover:text-gold-600 font-medium text-sm transition-colors" >
                    View Act <ExternalLink className="w-4 h-4 ml-1.5" />
                  </a>`;

content = content.replace(oldButton, newLink);

fs.writeFileSync('src/pages/ActsRules.tsx', content);
