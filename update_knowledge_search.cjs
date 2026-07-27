const fs = require('fs');

let content = fs.readFileSync('src/pages/KnowledgeCenter.tsx', 'utf8');

// Ensure useNavigate and SearchIcon are imported
if (!content.includes('useNavigate')) {
  content = content.replace(
    "import { Link } from 'react-router-dom';",
    "import { Link, useNavigate } from 'react-router-dom';"
  );
  content = content.replace(
    "import { useState } from 'react';\n",
    ""
  ); // clean up if existing
  content = "import { useState } from 'react';\n" + content;
}

if (!content.includes('SearchIcon')) {
  content = content.replace(
    "import { Calculator, Globe, FileText, Download, Calendar, BookOpen, HelpCircle, ChevronRight } from 'lucide-react';",
    "import { Calculator, Globe, FileText, Download, Calendar, BookOpen, HelpCircle, ChevronRight, Search as SearchIcon } from 'lucide-react';"
  );
}

// Add state and navigate hook to the component
const componentStart = 'export function KnowledgeCenter() {';
const componentState = `
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(\`/search?q=\${encodeURIComponent(searchQuery)}\`);
    }
  };
`;

if (!content.includes('const [searchQuery, setSearchQuery] = useState(\'\');')) {
  content = content.replace(componentStart, componentStart + componentState);
}

// Add the search form below the subtitle
const subtitle = `</motion.p>
        </div>
      </section>`;

const searchForm = `</motion.p>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch} 
            className="relative max-w-2xl mx-auto mt-8"
          >
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search forms, calculators, acts, FAQs..." 
              className="w-full bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-full px-6 py-4 pl-14 focus:outline-none focus:ring-2 focus:ring-gold-500 transition-all text-lg"
            />
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold-500 text-white px-6 py-2 rounded-full font-bold hover:bg-gold-600 transition-colors">
              Search
            </button>
          </motion.form>
        </div>
      </section>`;

content = content.replace(subtitle, searchForm);

fs.writeFileSync('src/pages/KnowledgeCenter.tsx', content);
