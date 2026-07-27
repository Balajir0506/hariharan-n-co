export const defaultSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService", "Organization"],
  "name": "Hariharan N & Co",
  "url": "https://hnca.in",
  "logo": "https://hnca.in/logo.png",
  "image": "https://hnca.in/logo.png",
  "description": "Hariharan N & Co is a leading Chartered Accountancy firm in Chennai, offering expert services in Audit, Taxation, GST, Accounting, and Business Advisory.",
  "email": "ca.hariharann@outlook.com",
  "telephone": "+91 8838338283",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Old No.10, New No.18, Ground Floor, West Tank Street, Thiruvanmiyur",
    "addressLocality": "Chennai",
    "addressRegion": "Tamil Nadu",
    "postalCode": "600041",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:30",
    "closes": "18:30"
  },
  "priceRange": "$$"
};
