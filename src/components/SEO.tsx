import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  type?: string;
  url?: string;
  schema?: Record<string, any>;
}

export function SEO({ 
  title, 
  description, 
  type = 'website', 
  url = 'https://hnca.in',
  schema
}: SEOProps) {
  const currentUrl = typeof window !== 'undefined' ? window.location.href : url;

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="Chartered Accountant Chennai, CA Firm Chennai, GST Consultant Chennai, Income Tax Filing, Audit Services, ROC Compliance, Accounting Services, Business Advisory, Tax Consultant, Hariharan N & Co" />

      {/* Canonical Link */}
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content="https://hnca.in/logo.png" />
      <meta property="og:site_name" content="Hariharan N & Co" />

      {/* Twitter Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://hnca.in/logo.png" />

      {/* Structured Data */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
