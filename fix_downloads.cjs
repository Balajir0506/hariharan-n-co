const fs = require('fs');

let content = fs.readFileSync('src/pages/Downloads.tsx', 'utf8');

// Fix row download button
const oldRowDownload = `<button className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-navy-900 rounded hover:bg-gold-500 transition-colors">
                      <Download className="w-4 h-4 mr-1.5" />
                      Download
                    </button>`;
const newRowDownload = `<a href={file.url} download className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-navy-900 rounded hover:bg-gold-500 transition-colors">
                      <Download className="w-4 h-4 mr-1.5" />
                      Download
                    </a>`;
content = content.replace(oldRowDownload, newRowDownload);

// Fix modal download button
const oldModalDownload = `<button className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-navy-900 rounded hover:bg-gold-500 transition-colors mr-2">
                    <Download className="w-4 h-4 mr-1.5" />
                    Download
                  </button>`;
const newModalDownload = `<a href={previewFile.url} download className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-navy-900 rounded hover:bg-gold-500 transition-colors mr-2">
                    <Download className="w-4 h-4 mr-1.5" />
                    Download
                  </a>`;
content = content.replace(oldModalDownload, newModalDownload);

// Fix modal PDF preview
const oldPreview = `<div className="flex-grow bg-slate-200 p-8 overflow-y-auto flex items-center justify-center min-h-[50vh]">
                <div className="bg-white w-full max-w-2xl aspect-[1/1.414] shadow-lg flex items-center justify-center">
                  <p className="text-slate-400 font-medium">PDF Preview Placeholder</p>
                </div>
              </div>`;
const newPreview = `<div className="flex-grow bg-slate-200 overflow-hidden flex items-center justify-center min-h-[50vh]">
                <iframe src={previewFile.url} className="w-full h-full border-0" title={previewFile.name} />
              </div>`;
content = content.replace(oldPreview, newPreview);

fs.writeFileSync('src/pages/Downloads.tsx', content);
