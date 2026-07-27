const fs = require('fs');

const data = JSON.parse(fs.readFileSync('src/data/knowledge.json', 'utf8'));

data.acts = [
  { "id": "income-tax-act", "title": "Income Tax Act", "description": "Income Tax Act, 1961 regulations and sections.", "url": "https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx" },
  { "id": "gst-act", "title": "GST Act", "description": "CGST, SGST, IGST rules and regulations.", "url": "https://cbic-gst.gov.in/gst-acts.html" },
  { "id": "companies-act", "title": "Companies Act", "description": "Companies Act, 2013.", "url": "https://www.mca.gov.in/content/mca/global/en/acts-rules/companies-act/companies-act-2013.html" },
  { "id": "llp-act", "title": "LLP Act", "description": "Limited Liability Partnership Act, 2008.", "url": "https://www.mca.gov.in/content/mca/global/en/acts-rules/llp-act-2008.html" },
  { "id": "sebi-regulations", "title": "SEBI Regulations", "description": "Securities and Exchange Board of India guidelines.", "url": "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&ssid=3&smid=0" }
];

fs.writeFileSync('src/data/knowledge.json', JSON.stringify(data, null, 2));
