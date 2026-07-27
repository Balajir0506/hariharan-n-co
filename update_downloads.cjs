const fs = require('fs');

let content = fs.readFileSync('src/pages/Downloads.tsx', 'utf8');

// Replace the imports and state to include useSearchParams
content = content.replace(
  "import { useState, useMemo } from 'react';",
  "import { useState, useMemo, useEffect } from 'react';\nimport { useSearchParams } from 'react-router-dom';"
);

// Replace selectedCategory state with URL parameter handling
const oldStateBlock = `  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');`;

const newStateBlock = `  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category')!);
    }
  }, [searchParams]);`;

content = content.replace(oldStateBlock, newStateBlock);

fs.writeFileSync('src/pages/Downloads.tsx', content);
