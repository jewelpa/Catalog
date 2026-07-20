const features = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect x="6" y="4" width="22" height="28" rx="2" stroke="#D4AF37" strokeWidth="1.5" fill="none"/>
        <path d="M10 12h14M10 17h14M10 22h8" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="30" cy="30" r="7" fill="rgba(212,175,55,0.1)" stroke="#D4AF37" strokeWidth="1.3"/>
        <path d="M27 30l2 2 4-4" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'High-Quality Products',
    body: "Jewelpa's jewelry is handcrafted with high-end quality. Our natural and lab-grown diamonds are well-polished, sparkling, and lustrous, maintaining their brilliance for a lifetime. Each piece undergoes rigorous quality checks to meet international standards.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <circle cx="20" cy="20" r="13" stroke="#D4AF37" strokeWidth="1.5" fill="none"/>
        <circle cx="20" cy="20" r="6" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.08)"/>
        <path d="M20 7v4M20 29v4M7 20h4M29 20h4" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M17 20l2 2 4-4" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Customized Products',
    body: 'We at Jewelpa make customized products as per your requirements. You just need to provide the design and we will make it.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <polygon points="20,4 28,14 38,14 31,22 34,34 20,27 6,34 9,22 2,14 12,14" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <polygon points="20,10 25,17 32,17 27,22 29,30 20,25 11,30 13,22 8,17 15,17" stroke="#D4AF37" strokeWidth="0.6" fill="rgba(212,175,55,0.04)" strokeOpacity="0.5"/>
      </svg>
    ),
    title: 'Certified Diamonds',
    body: "Jewelpa's diamond jewelry and solitaires come with certificates of authenticity from top labs like IGI and GIA, along with local certificates for black diamonds and Moissanite. Each diamond passes 28 internal quality tests before being set in jewelry.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <path d="M20 4l14 6v10c0 8-6 14-14 16C12 34 6 28 6 20V10L20 4z" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <path d="M15 20l3 3 7-7" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Return Policy',
    body: 'We offer a 14-day return policy, including for custom or personalized jewelry, only if defective. To return, email us with the original packaging, certificate, and paperwork in the same condition as received.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect x="6" y="8" width="28" height="24" rx="3" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <path d="M6 15h28" stroke="#D4AF37" strokeWidth="1.3"/>
        <path d="M13 23h4M13 27h6" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
        <text x="23" y="27" fontSize="7" fill="#D4AF37" fontFamily="serif" textAnchor="middle">BIS</text>
      </svg>
    ),
    title: 'Hallmark Gold',
    body: 'All our jewelry carries the trusted BIS Hallmark, guaranteeing gold purity and fineness. The hallmark includes three symbols: the BIS logo, purity and fineness indication, and the HUID (Hallmark Unique Identification) for authenticity.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <circle cx="20" cy="20" r="13" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <path d="M8 20h4M28 20h4M20 8v4M20 28v4" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round"/>
        <path d="M20 14c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M24 10l2 2-2 2" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Worldwide Delivery',
    body: 'Jewelpa is committed to providing top-quality jewelry and ensuring client satisfaction. We export to over 20 countries, including the USA, Japan, Switzerland, UK, and more. We\'ve refined our shipping services to deliver items swiftly and efficiently.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect x="8" y="10" width="22" height="20" rx="2" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <path d="M12 18h14M12 22h10" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="30" cy="28" r="6" fill="rgba(8,14,29,1)" stroke="#D4AF37" strokeWidth="1.2"/>
        <path d="M28 28l1.5 1.5L32 27" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Insured Shipping',
    body: 'Customer satisfaction is our priority. All items undergo final inspection before shipment, which is typically through expedited, insured FEDEX shipping. Delivery takes 14 to 21 days, excluding holidays and weekends.',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
        <rect x="6" y="12" width="28" height="20" rx="2" stroke="#D4AF37" strokeWidth="1.3" fill="rgba(212,175,55,0.07)"/>
        <circle cx="20" cy="22" r="4" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.1)"/>
        <path d="M6 18h28" stroke="#D4AF37" strokeWidth="1.3"/>
        <path d="M16 12V9M24 12V9" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Payment Terms',
    body: 'We accept PayPal and bank transfer for payments. If payments fail due to insufficient balance, your order will be automatically canceled. Please double-check all details before placing your order to ensure smooth processing.',
  },
];

export function CatalogAboutPage() {
  return (
    <div
      className="w-[1056px] mx-auto overflow-hidden"
      style={{ background: '#fdf9f2' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-10 py-5"
        style={{ background: 'linear-gradient(90deg, #080e1d 0%, #0f1d35 100%)', borderBottom: '2px solid rgba(212,175,55,0.3)' }}
      >
        <div className="flex items-center gap-4">
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
            <polygon points="11,1 21,11 11,21 1,11" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.1)"/>
            <circle cx="11" cy="11" r="2.5" fill="#D4AF37" fillOpacity="0.9"/>
          </svg>
          <span className="font-serif tracking-[0.3em] text-lg font-light uppercase" style={{ color: '#F5F0E8' }}>Why Choose</span>
          <span className="font-serif tracking-[0.2em] text-xl font-light" style={{ color: '#D4AF37' }}>JEWELPA</span>
        </div>
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase" style={{ color: 'rgba(212,175,55,0.4)' }}>
          Our Promise to You
        </span>
      </div>

      {/* Gold accent */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, #D4AF37 0%, rgba(212,175,55,0.3) 60%, transparent 100%)' }} />

      {/* Features grid */}
      <div className="grid grid-cols-2 gap-0 p-0">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="flex gap-5 p-8 relative"
            style={{
              borderRight: i % 2 === 0 ? '1px solid rgba(212,175,55,0.15)' : 'none',
              borderBottom: i < features.length - 2 ? '1px solid rgba(212,175,55,0.12)' : 'none',
              background: i % 4 === 0 || i % 4 === 3 ? 'rgba(212,175,55,0.018)' : '#fdf9f2',
            }}
          >
            {/* Icon */}
            <div
              className="shrink-0 flex items-start justify-center mt-1"
              style={{ width: '48px' }}
            >
              <div
                className="flex items-center justify-center rounded"
                style={{
                  width: '44px', height: '44px',
                  background: 'rgba(8,14,29,0.04)',
                  border: '1px solid rgba(212,175,55,0.2)',
                }}
              >
                {f.icon}
              </div>
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <h3
                className="font-serif font-light mb-2 tracking-wide"
                style={{ fontSize: '15px', color: '#7a4d00' }}
              >
                {f.title}
              </h3>
              <p
                className="font-sans leading-relaxed"
                style={{ fontSize: '11px', color: '#3a3020', lineHeight: 1.75 }}
              >
                {f.body}
              </p>
            </div>

            {/* Decorative number */}
            <div
              className="absolute top-4 right-5 font-serif"
              style={{ fontSize: '28px', color: 'rgba(212,175,55,0.07)', fontWeight: 300, userSelect: 'none' }}
            >
              {String(i + 1).padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-center px-10 py-3 gap-3"
        style={{ background: '#0c1525', borderTop: '1px solid rgba(212,175,55,0.2)' }}
      >
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3))' }} />
        <span className="font-serif text-xs tracking-[0.35em] uppercase font-light" style={{ color: 'rgba(212,175,55,0.5)' }}>
          JEWELPA &nbsp;&bull;&nbsp; Committed to Excellence
        </span>
        <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.3), transparent)' }} />
      </div>
    </div>
  );
}
