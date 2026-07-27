const fs = require('fs');

function addReactImport(file) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('React.') && !content.includes('import React')) {
    content = content.replace(/import \{ (.*?) \} from 'react';/, "import React, { $1 } from 'react';");
    if (!content.includes('import React')) {
      content = "import React from 'react';\n" + content;
    }
    fs.writeFileSync(file, content);
  }
}

addReactImport('src/pages/CalculatorDetail.tsx');
addReactImport('src/pages/KnowledgeCenter.tsx');
addReactImport('src/pages/Search.tsx');
