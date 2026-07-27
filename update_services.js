const fs = require('fs');

const services = [
  {
    "id": "audit-assurance",
    "title": "Auditing & Assurance Services",
    "icon": "Shield",
    "shortDescription": "Independent and objective assurance services to enhance your operational efficiency and ensure statutory compliance.",
    "fullDescription": "Our Auditing & Assurance practice provides rigorous financial statement verification and integrated audit services. We go beyond statutory requirements to offer insights that improve business processes and build stakeholder trust.",
    "subServices": [
      { "id": "statutory-audit", "name": "Statutory Audit", "desc": "Rigorous financial statement audits in compliance with the Companies Act and Indian GAAP/Ind AS." },
      { "id": "internal-audit", "name": "Internal Audit", "desc": "Evaluating and improving the effectiveness of risk management, control, and governance processes." },
      { "id": "tax-audit", "name": "Tax Audit", "desc": "Audits conducted under Section 44AB of the Income Tax Act." },
      { "id": "gst-audit", "name": "GST Audit", "desc": "Comprehensive audits under the Goods and Services Tax act." },
      { "id": "process-audit", "name": "Process Audit", "desc": "Reviewing business processes to identify inefficiencies and recommend improvements." },
      { "id": "certification", "name": "Certification", "desc": "Providing various certificates required under different statutes and regulations." },
      { "id": "concurrent-audit", "name": "Concurrent Audit", "desc": "Real-time examination of financial transactions to ensure accuracy and compliance." }
    ],
    "faqs": [
      { "question": "What is the primary objective of a statutory audit?", "answer": "The primary objective is to determine whether an organization provides a fair and accurate representation of its financial position by examining information such as bank balances, bookkeeping records, and financial transactions." }
    ]
  },
  {
    "id": "taxation-services",
    "title": "Taxation Services",
    "icon": "FileText",
    "shortDescription": "Comprehensive tax advisory, planning, and representation services to optimize your financial position and maintain strict compliance.",
    "fullDescription": "Navigating the complex and ever-changing landscape of tax regulations is a significant challenge for businesses. Our Taxation Services practice provides strategic advice and compliance services to help you manage your tax obligations effectively.",
    "subServices": [
      { "id": "direct-tax", "name": "Direct Tax (Income Tax)", "desc": "Corporate and individual income tax planning, compliance, and advisory." },
      { "id": "indirect-tax", "name": "Indirect Tax (GST)", "desc": "End-to-end GST advisory, registration, return filing, and compliance." },
      { "id": "international-taxation", "name": "International Taxation", "desc": "Advisory services for cross-border transactions, DTAA, and expatriate taxation." },
      { "id": "transfer-pricing", "name": "Transfer Pricing", "desc": "Assisting with transfer pricing documentation, planning, and controversy management." },
      { "id": "tax-planning", "name": "Tax Planning & Advisory", "desc": "Strategic planning to optimize tax liabilities within the legal framework." },
      { "id": "representation", "name": "Representation before Tax Authorities", "desc": "Representing clients in assessments, appeals, and litigation before tax authorities." }
    ],
    "faqs": [
      { "question": "What is transfer pricing?", "answer": "Transfer pricing refers to the rules and methods for pricing transactions within and between enterprises under common ownership or control." }
    ]
  },
  {
    "id": "advisory-services",
    "title": "Advisory Services",
    "icon": "Briefcase",
    "shortDescription": "Strategic counsel on business restructuring, valuations, and due diligence to drive sustainable corporate growth.",
    "fullDescription": "Our Advisory practice provides strategic insights and actionable recommendations to help you overcome business challenges and achieve your growth objectives.",
    "subServices": [
      { "id": "business-valuation", "name": "Business Valuation", "desc": "Determining the economic value of a business, company, or intangible assets." },
      { "id": "due-diligence", "name": "Due Diligence", "desc": "Conducting comprehensive financial, tax, and legal investigations before entering into a transaction or agreement." },
      { "id": "mergers-acquisitions", "name": "Mergers & Acquisitions", "desc": "End-to-end support for M&A transactions including structuring and execution." },
      { "id": "corporate-restructuring", "name": "Corporate Restructuring", "desc": "Advising on demergers, slump sales, and other restructuring activities." },
      { "id": "fema-advisory", "name": "FEMA Advisory", "desc": "Advisory and compliance services related to the Foreign Exchange Management Act and RBI regulations." }
    ],
    "faqs": [
      { "question": "When is a business valuation required?", "answer": "Business valuations are typically required for mergers and acquisitions, financial reporting, taxation, shareholder disputes, and strategic planning." }
    ]
  },
  {
    "id": "financial-accounting-services",
    "title": "Financial Accounting Services",
    "icon": "BarChart3",
    "shortDescription": "End-to-end accounting and financial outsourcing to help you focus on your core competencies.",
    "fullDescription": "In today's fast-paced business environment, organizations need to focus on their core competencies while ensuring that their support functions operate efficiently. Our accounting solutions provide timely and accurate financial information for decision-making.",
    "subServices": [
      { "id": "bookkeeping", "name": "Bookkeeping and Accounting", "desc": "Maintaining day-to-day books of accounts in compliance with accounting standards." },
      { "id": "payroll-processing", "name": "Payroll Processing", "desc": "End-to-end payroll processing and associated statutory compliance management." },
      { "id": "mis-reporting", "name": "Management Information Systems (MIS)", "desc": "Designing and generating customized financial reports for management decision-making." },
      { "id": "virtual-cfo", "name": "Virtual CFO Services", "desc": "Providing outsourced CFO capabilities for strategic financial leadership and planning." }
    ],
    "faqs": [
      { "question": "What are the benefits of outsourcing payroll?", "answer": "Outsourcing payroll ensures compliance with complex tax laws, reduces the risk of errors, saves time, and allows your team to focus on strategic initiatives." }
    ]
  },
  {
    "id": "company-law-secretarial",
    "title": "Company Law & Secretarial Services",
    "icon": "Building",
    "shortDescription": "Ensuring seamless corporate governance and compliance with the Companies Act and other regulatory frameworks.",
    "fullDescription": "Our Secretarial Services practice ensures that your organization stays compliant with the myriad of corporate laws, from incorporation to winding up, facilitating smooth business operations.",
    "subServices": [
      { "id": "company-incorporation", "name": "Company Incorporation", "desc": "Assisting with the formation of new Private Limited, Public Limited, and Section 8 companies." },
      { "id": "llp-formation", "name": "LLP Formation", "desc": "Incorporating and structuring Limited Liability Partnerships." },
      { "id": "roc-compliances", "name": "ROC Compliances", "desc": "Filing of annual returns, forms, and maintaining statutory registers." },
      { "id": "secretarial-audit", "name": "Secretarial Audit", "desc": "Independent verification of compliance with corporate laws and regulations." },
      { "id": "winding-up", "name": "Winding Up of Company", "desc": "Navigating the legal procedures for striking off or winding up a corporate entity." }
    ],
    "faqs": [
      { "question": "What is the difference between a Private Limited Company and an LLP?", "answer": "While both offer limited liability protection, a Private Limited Company has a more rigid compliance structure suitable for raising funding, whereas an LLP offers operational flexibility and fewer compliance requirements." }
    ]
  }
];

fs.writeFileSync('src/data/services.json', JSON.stringify(services, null, 2));
console.log('Services updated');
