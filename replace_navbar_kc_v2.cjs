const fs = require('fs');
let content = fs.readFileSync('src/components/layout/Navbar.tsx', 'utf8');

const match = content.match(/\{\s*name:\s*'Knowledge Center',[\s\S]*?name:\s*'Contact',/);
if (match) {
  const newText = `{
    name: 'Knowledge Center',
    path: '/knowledge-center',
    dropdown: [
      { 
        name: 'Financial Calculators', 
        path: '/calculators',
        subItems: [
          { name: 'GST Calculator', path: '/calculators/gst' },
          { name: 'Income Tax Calculator', path: '/calculators/income-tax' },
          { name: 'TDS Calculator', path: '/calculators/tds' },
          { name: 'EMI Calculator', path: '/calculators/emi' },
          { name: 'HRA Calculator', path: '/calculators/hra' },
          { name: 'Home Loan Calculator', path: '/calculators/home-loan' },
          { name: 'SIP Calculator', path: '/calculators/sip' },
          { name: 'FD Calculator', path: '/calculators/fd' },
          { name: 'Net Worth Calculator', path: '/calculators/net-worth' },
          { name: 'Net Profit Calculator', path: '/calculators/net-profit' },
          { name: 'Compound Interest Calculator', path: '/calculators/compound-interest' },
          { name: 'Simple Interest Calculator', path: '/calculators/simple-interest' }
        ]
      },
      { 
        name: 'Government Portals', 
        path: '#',
        subItems: [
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
        name: 'Tax Utilities', 
        path: '#',
        subItems: [
          { name: 'PAN Apply', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
          { name: 'PAN Correction', path: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', external: true },
          { name: 'TAN Apply', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
          { name: 'TAN Correction', path: 'https://tin.tin.nsdl.com/tan/index.html', external: true },
          { name: 'PAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN', external: true },
          { name: 'TAN Verification', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/knowYourTan', external: true },
          { name: 'ITR Status', path: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/itrStatus', external: true },
          { name: 'Refund Status', path: 'https://tin.tin.nsdl.com/oltas/refundstatuslogin.html', external: true },
          { name: 'Form 26AS', path: 'https://www.incometax.gov.in', external: true },
          { name: 'AIS', path: 'https://www.incometax.gov.in', external: true },
          { name: 'TIS', path: 'https://www.incometax.gov.in', external: true }
        ]
      },
      { 
        name: 'Compliance Calendar', 
        path: '/due-dates',
        subItems: [
          { name: 'GST Due Dates', path: '/due-dates?category=GST Due Dates' },
          { name: 'Income Tax Due Dates', path: '/due-dates?category=Income Tax Due Dates' },
          { name: 'TDS Due Dates', path: '/due-dates?category=TDS Due Dates' },
          { name: 'ROC Due Dates', path: '/due-dates?category=ROC Due Dates' }
        ]
      },
      { 
        name: 'Acts & Rules', 
        path: '#',
        subItems: [
          { name: 'Income Tax Act', path: 'https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx', external: true },
          { name: 'GST Act', path: 'https://cbic-gst.gov.in/gst-acts.html', external: true },
          { name: 'Companies Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/companies-act-2013.html', external: true },
          { name: 'LLP Act', path: 'https://www.mca.gov.in/content/mca/global/en/acts-rules/llp-act-2008.html', external: true },
          { name: 'SEBI Regulations', path: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3&smid=0', external: true }
        ]
      },
      { 
        name: 'FAQs', 
        path: '/faqs'
      }
    ]
  },
  { name: 'Contact',`;
  content = content.replace(match[0], newText);
  fs.writeFileSync('src/components/layout/Navbar.tsx', content);
} else {
  console.log("No match found!");
}
