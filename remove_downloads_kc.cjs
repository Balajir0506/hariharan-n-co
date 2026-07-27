const fs = require('fs');
let kcContent = fs.readFileSync('src/pages/KnowledgeCenter.tsx', 'utf8');

// Use string replacement
const toReplace = `    },
    {
      title: 'Forms & Downloads',
      description: 'Download essential tax forms, ROC forms, and checklists.',
      icon: <Download className="w-8 h-8 text-gold-500" />,
      path: '/downloads',
      links: [
        { name: 'Income Tax Forms', path: '/downloads?category=Income Tax Forms' },
        { name: 'GST Forms', path: '/downloads?category=GST Forms' },
        { name: 'Checklists', path: '/downloads?category=Checklists' }
      ]`;

kcContent = kcContent.replace(toReplace, "    ");
fs.writeFileSync('src/pages/KnowledgeCenter.tsx', kcContent);
