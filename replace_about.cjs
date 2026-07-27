const fs = require('fs');
let content = fs.readFileSync('src/pages/About.tsx', 'utf8');
content = content.replace(
  /<div className="space-y-4 text-slate-600 leading-relaxed text-lg">\s*<p>\s*Established in 1990, Hariharan N & Co has grown from a modest practice to a premier Chartered Accountancy firm\. We have consistently provided high-quality financial, taxation, and advisory services to a diverse clientele ranging from dynamic startups to large multinational corporations\.\s*<\/p>\s*<p>\s*Our journey is defined by a commitment to rigorous standards, innovative solutions, and a deep understanding of the evolving global economic landscape\. We don't just crunch numbers; we decode them to craft strategies that propel our clients toward sustainable success\.\s*<\/p>\s*<\/div>/g,
  `<div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>
                  Founded in February 2023, Hariharan N & Co is a modern Chartered Accountancy firm committed to delivering professional, ethical, and client-focused financial services. Since our inception, we have been providing expert solutions in auditing, taxation, accounting, compliance, and business advisory to individuals, startups, and growing businesses.
                </p>
                <p>
                  Our firm is built on integrity, professionalism, and a commitment to excellence. We focus on understanding each client's unique requirements and delivering practical, reliable, and value-driven financial solutions that support long-term growth and compliance.
                </p>
              </div>`
);
fs.writeFileSync('src/pages/About.tsx', content);
