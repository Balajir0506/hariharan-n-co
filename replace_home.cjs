const fs = require('fs');
let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

content = content.replace(
  /Trusted Excellence Since 1990/g,
  'Trusted Excellence Since 2023'
);

content = content.replace(
  /{ label: 'Years of Experience', value: '30\+' }/g,
  "{ label: 'Founded In', value: '2023' }"
);

content = content.replace(
  /For over three decades, Hariharan N & Co has been the cornerstone of financial success for enterprises across the globe\. We combine deep industry knowledge with uncompromising standards\./g,
  'Founded in February 2023, Hariharan N & Co is a modern Chartered Accountancy firm committed to delivering professional, ethical, and client-focused financial services. Since our inception, we have been providing expert solutions in auditing, taxation, accounting, compliance, and business advisory to individuals, startups, and growing businesses.'
);

fs.writeFileSync('src/pages/Home.tsx', content);
