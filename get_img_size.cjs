const fs = require('fs');

function getDimensions(file) {
  const buffer = fs.readFileSync(file);
  // for png
  if (buffer.toString('ascii', 1, 4) === 'PNG') {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    return {width, height};
  }
  return null;
}
console.log(getDimensions('public/logo.png'));
