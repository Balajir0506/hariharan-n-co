const fs = require('fs');

let content = fs.readFileSync('src/pages/KnowledgeCenter.tsx', 'utf8');

// Ensure ExternalLink is imported
if (!content.includes('ExternalLink')) {
  content = content.replace(
    "import { Calculator, Globe, FileText, Download, Calendar, BookOpen, HelpCircle, ChevronRight, Search as SearchIcon } from 'lucide-react';",
    "import { Calculator, Globe, FileText, Download, Calendar, BookOpen, HelpCircle, ChevronRight, Search as SearchIcon, ExternalLink } from 'lucide-react';"
  );
}

// Replace the sections array entirely to update links
const oldSectionsMatch = content.match(/const sections = \[[\s\S]*?\];/);
if (oldSectionsMatch) {
  const newSections = `const sections = [
    {
      title: 'Financial Calculators',
      description: 'Calculate GST, Income Tax, EMI, SIP, and more with our interactive tools.',
      icon: <Calculator className="w-8 h-8 text-gold-500" />,
      path: '/calculators/gst',
      links: [
        { name: 'GST Calculator', path: '/calculators/gst' },
        { name: 'Income Tax Calculator', path: '/calculators/income-tax' },
        { name: 'EMI Calculator', path: '/calculators/emi' }
      ]
    },
    {
      title: 'Government Portals',
      description: 'Quick links to important government websites and compliance portals.',
      icon: <Globe className="w-8 h-8 text-gold-500" />,
      path: 'https://www.incometax.gov.in',
      external: true,
      links: [
        { name: 'Income Tax Portal', path: 'https://www.incometax.gov.in', external: true },
        { name: 'GST Portal', path: 'https://www.gst.gov.in', external: true },
        { name: 'MCA', path: 'https://www.mca.gov.in', external: true },
        { name: 'ICAI', path: 'https://www.icai.org', external: true },
        { name: 'EPFO', path: 'https://www.epfindia.gov.in', external: true },
        { name: 'ESIC', path: 'https://www.esic.nic.in', external: true },
        { name: 'Startup India', path: 'https://www.startupindia.gov.in', external: true },
        { name: 'Udyam Registration', path: 'https://udyamregistration.gov.in', external: true },
        { name: 'NSDL PAN', path: 'https://www.onlineservices.nsdl.com', external: true },
        { name: 'UTI PAN', path: 'https://www.pan.utiitsl.com', external: true },
        { name: 'TRACES', path: 'https://www.tdscpc.gov.in', external: true }
      ]
    },
    {
      title: 'Tax Utilities',
      description: 'Quick links for PAN/TAN verification and status checks.',
      icon: <FileText className="w-8 h-8 text-gold-500" />,
      path: 'https://eportal.incometax.gov.in',
      external: true,
      links: [
        { name: 'PAN Apply', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
        { name: 'PAN Correction', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
        { name: 'TAN Apply', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
        { name: 'TAN Correction', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
        { name: 'PAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN', external: true },
        { name: 'TAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/knowYourTan', external: true },
        { name: 'Refund Status', path: 'https://tin.tin.nsdl.com/oltas/refundstatuslogin.html', external: true },
        { name: 'ITR Status', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/itrStatus', external: true },
        { name: 'Form 26AS', path: 'https://www.incometax.gov.in', external: true },
        { name: 'AIS', path: 'https://www.incometax.gov.in', external: true },
        { name: 'TIS', path: 'https://www.incometax.gov.in', external: true }
      ]
    },
    {
      title: 'Forms & Downloads',
      description: 'Download essential tax forms, ROC forms, and checklists.',
      icon: <Download className="w-8 h-8 text-gold-500" />,
      path: '/downloads',
      links: [
        { name: 'Income Tax Forms', path: '/downloads?category=Income Tax Forms' },
        { name: 'GST Forms', path: '/downloads?category=GST Forms' },
        { name: 'Checklists', path: '/downloads?category=Checklists' }
      ]
    },
    {
      title: 'Compliance Calendar',
      description: 'Stay updated with important due dates for GST, TDS, and Income Tax.',
      icon: <Calendar className="w-8 h-8 text-gold-500" />,
      path: '/due-dates',
      links: [
        { name: 'GST Due Dates', path: '/due-dates?category=GST Due Dates' },
        { name: 'Income Tax Due Dates', path: '/due-dates?category=Income Tax Due Dates' }
      ]
    },
    {
      title: 'Acts & Rules',
      description: 'Browse through important acts and regulations.',
      icon: <BookOpen className="w-8 h-8 text-gold-500" />,
      path: '/acts-rules',
      links: [
        { name: 'Income Tax Act', path: '/acts-rules?category=Income Tax Act' },
        { name: 'Companies Act', path: '/acts-rules?category=Companies Act' }
      ]
    },
    {
      title: 'FAQs',
      description: 'Find answers to commonly asked questions about taxation and compliance.',
      icon: <HelpCircle className="w-8 h-8 text-gold-500" />,
      path: '/faqs',
      links: [
        { name: 'Browse all FAQs', path: '/faqs' }
      ]
    }
  ];`;
  content = content.replace(oldSectionsMatch[0], newSections);
}

// Replace the link rendering code to use ExternalLink for external links
const oldLinkRender = `<a href={link.path} target="_blank" rel="noopener noreferrer" className="text-sm text-navy-800 hover:text-gold-600 flex items-center">
                          <ChevronRight className="w-4 h-4 mr-1 text-gold-500" />
                          {link.name}
                        </a>`;

const newLinkRender = `<a href={link.path} target="_blank" rel="noopener noreferrer" className="text-sm text-navy-800 hover:text-gold-600 flex items-center justify-between">
                          <span className="flex items-center"><ChevronRight className="w-4 h-4 mr-1 text-gold-500" /> {link.name}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                        </a>`;

content = content.replace(oldLinkRender, newLinkRender);

fs.writeFileSync('src/pages/KnowledgeCenter.tsx', content);
