import { motion } from 'framer-motion';
import { SEO } from "../components/SEO";

export function Privacy() {
  return (
    <div className="w-full bg-white min-h-screen pb-24">
      <SEO title="Privacy Policy | Hariharan N & Co" description="Read the Privacy Policy of Hariharan N & Co, outlining our commitment to protecting your personal and financial information." url="https://hnca.in/privacy-policy" />
      <section className="bg-navy-900 text-white py-16 relative overflow-hidden mb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif">Privacy Policy</h1>
          <div className="w-[120px] h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-[22px] max-w-[850px] mx-auto text-center" style={{ color: 'rgba(255,255,255,0.85)' }}>Last updated: July 2026</p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
        <p>
          At Hariharan N & Co, we are committed to protecting the privacy and confidentiality of the personal and financial information entrusted to us by our clients and website visitors. This Privacy Policy outlines our practices regarding data collection, usage, and protection.
        </p>
        
        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">1. Information Collection</h3>
        <p>
          We collect information that you voluntarily provide to us when you use our website, subscribe to our newsletters, or engage our services. This may include your name, contact details, financial information, and business records necessary for the execution of our professional duties.
        </p>

        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">2. Use of Information</h3>
        <p>
          The information collected is strictly used for providing our professional services, communicating with you regarding updates or inquiries, and complying with statutory and regulatory obligations.
        </p>

        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">3. Data Security</h3>
        <p>
          We implement rigorous security measures, including encryption and secure server hosting, to protect your data from unauthorized access, alteration, or disclosure. Client confidentiality is the cornerstone of our profession.
        </p>
      </div>
    </div>
  );
}

export function Terms() {
  return (
    <div className="w-full bg-white min-h-screen pb-24">
      <SEO title="Terms of Service | Hariharan N & Co" description="Review the Terms of Service for using the Hariharan N & Co website and engaging our professional Chartered Accountancy services." url="https://hnca.in/terms-and-conditions" />
      <section className="bg-navy-900 text-white py-16 relative overflow-hidden mb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif">Terms of Service</h1>
          <div className="w-[120px] h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-[22px] max-w-[850px] mx-auto text-center" style={{ color: 'rgba(255,255,255,0.85)' }}>Last updated: July 2026</p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
        <p>
          Welcome to the Hariharan N & Co website. By accessing or using this website, you agree to be bound by these Terms of Service.
        </p>
        
        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">1. Acceptance of Terms</h3>
        <p>
          By accessing this website, you agree that you have read, understood, and agree to be bound by these Terms. If you do not agree to these terms, please do not use this website.
        </p>

        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">2. Intellectual Property</h3>
        <p>
          All content, design, graphics, and other intellectual property on this website belong to Hariharan N & Co Unauthorized use, reproduction, or distribution is strictly prohibited.
        </p>
      </div>
    </div>
  );
}

export function Disclaimer() {
  return (
    <div className="w-full bg-white min-h-screen pb-24">
      <SEO title="Disclaimer | Hariharan N & Co" description="Important legal notice and disclaimer regarding the use of the Hariharan N & Co website as per ICAI guidelines." url="https://hnca.in/disclaimer" />
      <section className="bg-navy-900 text-white py-16 relative overflow-hidden mb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif">Disclaimer</h1>
          <div className="w-[120px] h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-[22px] max-w-[850px] mx-auto text-center" style={{ color: 'rgba(255,255,255,0.85)' }}>Important legal notice regarding the use of this website.</p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">ICAI Guidelines</h3>
        <p>
          As per the rules of the Institute of Chartered Accountants of India (ICAI), we are not permitted to solicit work or advertise our services. By clicking on this website, the user acknowledges that:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from us or any of our members to solicit any work through this website.</li>
          <li>The user wishes to gain more information about us for their own information and use.</li>
          <li>The information about us is provided to the user only on their specific request.</li>
        </ul>

        <h3 className="text-xl font-bold font-serif text-navy-900 mt-8 mb-4">No Professional Advice</h3>
        <p>
          The information provided on this website is for general informational purposes only and should not be construed as professional financial, tax, or legal advice.
        </p>
      </div>
    </div>
  );
}
