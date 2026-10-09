import { useLocation } from 'react-router-dom';

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    badge: '🔒 Data Protection',
    content: [
      {
        heading: '1. Information We Collect',
        text: 'Waris Digital Hub operates as a public directory and informational resource. We collect minimal information such as voluntary inquiries via our contact form, voluntary tool submissions, and standard anonymous server telemetry.'
      },
      {
        heading: '2. Use of Information',
        text: 'Information submitted through public contact and submission forms is used exclusively for evaluating directory submissions, responding to queries, and maintaining directory accuracy.'
      },
      {
        heading: '3. Third-Party Links & Trackers',
        text: 'Our directory links to third-party tools, applications, and official websites. We do not control their privacy practices. Visitors are advised to review the respective privacy terms of each external service.'
      },
      {
        heading: '4. Contact & Inquiries',
        text: 'For questions regarding data processing or privacy requests, please use our Contact page or submit a query.'
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    badge: '📜 Terms of Service',
    content: [
      {
        heading: '1. Acceptance of Terms',
        text: 'By accessing and using Waris Digital Hub, you accept and agree to be bound by these terms. If you do not agree to these terms, you should not access or use this directory.'
      },
      {
        heading: '2. Directory Listings & Accuracy',
        text: 'The listings, software specifications, and pricing tiers featured in this directory are curated for educational and comparison purposes. Features, pricing, and availability are subject to change by their respective official providers without notice.'
      },
      {
        heading: '3. Intellectual Property',
        text: 'All trademarks, logos, brand names, and software titles mentioned belong to their respective copyright holders. Reference to them does not imply endorsement or affiliation unless explicitly stated.'
      },
      {
        heading: '4. Limitation of Liability',
        text: 'Waris Digital Hub is provided on an "as is" and "as available" basis without warranties of any kind.'
      }
    ]
  },
  disclaimer: {
    title: 'Disclaimer',
    badge: '⚖️ General Disclaimer',
    content: [
      {
        heading: '1. General Educational Information',
        text: 'The information provided on Waris Digital Hub is for general educational, comparison, and informational purposes only. All information is provided in good faith.'
      },
      {
        heading: '2. Software & Tool Usage',
        text: 'We make no representation or warranty of any kind regarding the accuracy, adequacy, validity, reliability, or completeness of third-party software, applications, or games listed.'
      },
      {
        heading: '3. External Software Downloads',
        text: 'Any download, registration, or interaction with external third-party software is done entirely at your own discretion and risk.'
      }
    ]
  },
  affiliate: {
    title: 'Affiliate Disclosure',
    badge: '🤝 Transparency & Compliance',
    content: [
      {
        heading: '1. Affiliate Links Notice',
        text: 'Some of the links on Waris Digital Hub may be affiliate links. This means that at no additional cost to you, we may earn a small referral commission if you choose to make a purchase through these links.'
      },
      {
        heading: '2. Editorial Independence',
        text: 'Our reviews, comparisons, and directory rankings are determined independently based on software utility, features, and public community feedback.'
      },
      {
        heading: '3. FTC Compliance',
        text: 'We adhere to ethical disclosure principles and comply with regulatory guidelines regarding promotional links and sponsored placements.'
      }
    ]
  },
  refund: {
    title: 'Refund Policy',
    badge: '💳 Digital Marketplace Policy',
    content: [
      {
        heading: '1. Third-Party Products',
        text: 'For tools, software subscriptions, or services purchased through third-party provider websites, refunds are governed strictly by the refund policies of the individual vendor.'
      },
      {
        heading: '2. Digital Downloads & Assets',
        text: 'Due to the non-returnable nature of downloadable digital templates and code assets, purchases are generally final once downloaded, unless defective or otherwise mandated by applicable consumer protection laws.'
      },
      {
        heading: '3. Assistance & Support',
        text: 'If you encounter any issues with a verified template or asset purchased directly through our marketplace, contact our support team within 14 days for assistance.'
      }
    ]
  }
};

export default function Legal() {
  const { pathname } = useLocation();

  let docKey = 'privacy';
  if (pathname.includes('terms')) docKey = 'terms';
  else if (pathname.includes('disclaimer')) docKey = 'disclaimer';
  else if (pathname.includes('affiliate')) docKey = 'affiliate';
  else if (pathname.includes('refund')) docKey = 'refund';

  const doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.privacy;

  return (
    <main style={{ paddingTop: 100, paddingBottom: 80 }}>
      <div className="container" style={{ maxWidth: 780 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="hero-badge">{doc.badge}</div>
          <h1 className="section-title" style={{ marginTop: 12 }}>{doc.title}</h1>
          <p className="section-sub">Last updated: October 2026 · Waris Digital Hub</p>
        </div>

        <div className="card" style={{ padding: '36px 32px' }}>
          {doc.content.map((sec, i) => (
            <div key={i} style={{ marginBottom: i < doc.content.length - 1 ? 28 : 0 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-1)', marginBottom: 8 }}>
                {sec.heading}
              </h3>
              <p style={{ color: 'var(--text-3)', fontSize: 15, lineHeight: 1.8 }}>
                {sec.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
