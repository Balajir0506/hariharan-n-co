const fs = require('fs');
let content = fs.readFileSync('src/pages/KnowledgeCenter.tsx', 'utf8');

const oldTitle = `<a href={section.path} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 transition-colors">
                    {section.title}
                  </a>`;

const newTitle = `<a href={section.path} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600 transition-colors flex items-center">
                    {section.title}
                    <ExternalLink className="w-5 h-5 ml-2 text-slate-400" />
                  </a>`;

content = content.replace(oldTitle, newTitle);
fs.writeFileSync('src/pages/KnowledgeCenter.tsx', content);
