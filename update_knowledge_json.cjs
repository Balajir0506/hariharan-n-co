const fs = require('fs');
let data = JSON.parse(fs.readFileSync('src/data/knowledge.json', 'utf8'));

const requiredIds = [
  'gst',
  'income-tax',
  'tds',
  'emi',
  'hra',
  'home-loan',
  'sip',
  'fd',
  'net-worth',
  'net-profit',
  'compound-interest',
  'simple-interest'
];

data.calculators = data.calculators.filter(c => requiredIds.includes(c.id));
fs.writeFileSync('src/data/knowledge.json', JSON.stringify(data, null, 2));
