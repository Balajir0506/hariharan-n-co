const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'pdfs');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const files = [
  'income_tax_checklist.pdf', 'gst_registration_checklist.pdf', 'company_incorporation_checklist.pdf',
  'audit_checklist.pdf', 'payroll_checklist.pdf', 'roc_compliance_checklist.pdf',
  'form_15g.pdf', 'form_15h.pdf', 'form_10e.pdf',
  'gst_invoice_template.pdf', 'eway_bill_format.pdf', 'lut_format.pdf',
  'dir_2.pdf', 'dir_8.pdf',
  'mgt_7.pdf', 'aoc_4.pdf',
  'form_49a.pdf', 'form_49aa.pdf',
  'form_16.pdf', 'form_16a.pdf'
];

const template = (title) => `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >> >> >>
endobj
4 0 obj
<< /Length 100 >>
stream
BT /F1 24 Tf 50 700 Td (${title}) Tj ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000288 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
450
%%EOF`;

files.forEach(f => {
  fs.writeFileSync(path.join(dir, f), template(f));
});
