const fs = require('fs');

const path = 'src/pages/Contact.tsx';
let content = fs.readFileSync(path, 'utf8');

const target = `        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-96 rounded-2xl overflow-hidden luxury-shadow border border-slate-100"
        >
          <iframe 
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Thiruvanmiyur,%20Chennai+(Hariharan%20N%20%26%20Co)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location"
          ></iframe>
        </motion.div>`;

const replacement = `        {/* Map and Contact Card Section */}
        <div className="flex flex-col md:flex-row items-stretch gap-8 w-full">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-[70%] h-96 rounded-2xl overflow-hidden luxury-shadow border border-slate-100 order-1"
          >
            <iframe 
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Thiruvanmiyur,%20Chennai+(Hariharan%20N%20%26%20Co)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </motion.div>
          {/* Contact Card Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-[30%] bg-white rounded-[16px] shadow-md p-5 border border-slate-100 flex items-center justify-center order-2"
          >
            <img 
              src="/contact-card.png" 
              alt="Contact Card"
              className="w-full h-full object-contain max-h-96"
            />
          </motion.div>
        </div>`;

content = content.replace(target, replacement);
fs.writeFileSync(path, content);
