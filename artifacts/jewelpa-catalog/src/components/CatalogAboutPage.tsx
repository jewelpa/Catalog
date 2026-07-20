// Total page: 1056×720px — matches all other catalog pages for consistent PDF output

const PAGE_H = 720;
const HEADER_H = 58;
const ACCENT_H = 1;
const FOOTER_H = 36;
const GRID_H = PAGE_H - HEADER_H - ACCENT_H - FOOTER_H; // 625px — 4 rows × 2 cols
const ROW_H = Math.floor(GRID_H / 4); // ~156px per row

const features = [
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <rect x="6" y="4" width="20" height="26" rx="2" stroke="#D4AF37" strokeWidth="1.3" fill="none"/>
        <path d="M10 11h12M10 15.5h12M10 20h7" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round"/>
        <circle cx="29" cy="29" r="6" fill="rgba(212,175,55,0.08)" stroke="#D4AF37" strokeWidth="1.1"/>
        <path d="M26.5 29l2 2 3.5-3.5" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'High-Quality Products',
    body: "Jewelpa's jewelry is handcrafted with high-end quality. Our natural and lab-grown diamonds are well-polished, sparkling, and lustrous, maintaining their brilliance for a lifetime. Each piece undergoes rigorous quality checks to meet international standards.",
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <circle cx="19" cy="19" r="12" stroke="#D4AF37" strokeWidth="1.3" fill="none"/>
        <circle cx="19" cy="19" r="5" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.08)"/>
        <path d="M19 7v3M19 28v3M7 19h3M28 19h3" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M16.5 19l2 2 3.5-3.5" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Customized Products',
    body: 'We at Jewelpa make customized products as per your requirements. You just need to provide the design and we will make it.',
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <polygon points="19,3 28,13 37,13 30,21 33,33 19,26 5,33 8,21 1,13 10,13" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <polygon points="19,9 25,16 31,16 26,21 28,29 19,24 10,29 12,21 7,16 13,16" stroke="#D4AF37" strokeWidth="0.5" fill="rgba(212,175,55,0.04)" strokeOpacity="0.5"/>
      </svg>
    ),
    title: 'Certified Diamonds',
    body: "Jewelpa's diamond jewelry and solitaires come with certificates of authenticity from top labs like IGI and GIA, along with local certificates for black diamonds and Moissanite. Each diamond passes 28 internal quality tests before being set in jewelry.",
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <path d="M19 3l13 5.5v9.5c0 7.5-5.5 13-13 15C11.5 31 6 25.5 6 18V8.5L19 3z" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <path d="M14 19l3 3 7-7" stroke="#D4AF37" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Return Policy',
    body: 'We offer a 14-day return policy, including for custom or personalized jewelry, only if defective. To return, email us with the original packaging, certificate, and paperwork in the same condition as received.',
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <rect x="5" y="7" width="26" height="22" rx="2.5" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <path d="M5 14h26" stroke="#D4AF37" strokeWidth="1.2"/>
        <path d="M11 21h4M11 25h6" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round"/>
        <text x="25" y="25" fontSize="6.5" fill="#D4AF37" fontFamily="serif" textAnchor="middle" fontWeight="bold">BIS</text>
      </svg>
    ),
    title: 'Hallmark Gold',
    body: 'All our jewelry carries the trusted BIS Hallmark, guaranteeing gold purity and fineness. The hallmark includes three symbols: the BIS logo, purity and fineness indication, and the HUID (Hallmark Unique Identification) for authenticity.',
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <circle cx="19" cy="19" r="12" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <path d="M7 19h4M27 19h4M19 7v4M19 27v4" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round"/>
        <path d="M19 13a6 6 0 0 0-6 6 6 6 0 0 0 6 6 6 6 0 0 0 6-6" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M23 9l2 2-2 2" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Worldwide Delivery',
    body: "Jewelpa is committed to providing top-quality jewelry and ensuring client satisfaction. We export to over 20 countries, including the USA, Japan, Switzerland, UK, and more. We've refined our shipping services to deliver items swiftly and efficiently.",
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <rect x="7" y="9" width="20" height="19" rx="2" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <path d="M11 17h12M11 21h8" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round"/>
        <circle cx="29" cy="27" r="6" fill="#0a1020" stroke="#D4AF37" strokeWidth="1.1"/>
        <path d="M27 27l1.5 1.5L31 26" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Insured Shipping',
    body: 'Customer satisfaction is our priority. All items undergo final inspection before shipment, which is typically through expedited, insured FEDEX shipping. Delivery takes 14 to 21 days, excluding holidays and weekends.',
  },
  {
    icon: (
      <svg viewBox="0 0 38 38" fill="none" width="38" height="38">
        <rect x="5" y="11" width="28" height="19" rx="2" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.07)"/>
        <circle cx="19" cy="20.5" r="4" stroke="#D4AF37" strokeWidth="1.1" fill="rgba(212,175,55,0.1)"/>
        <path d="M5 17h28" stroke="#D4AF37" strokeWidth="1.2"/>
        <path d="M15 11V8M23 11V8" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Payment Terms',
    body: 'We accept PayPal and bank transfer for payments. If payments fail due to insufficient balance, your order will be automatically canceled. Please double-check all details before placing your order to ensure smooth processing.',
  },
];

export function CatalogAboutPage() {
  return (
    <div
      className="mx-auto overflow-hidden"
      style={{ width: '1056px', height: `${PAGE_H}px`, background: '#fdf9f2' }}
      data-pdf-page
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-10"
        style={{ height: `${HEADER_H}px`, background: 'linear-gradient(90deg, #080e1d 0%, #0f1d35 100%)', borderBottom: '2px solid rgba(212,175,55,0.25)' }}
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

      {/* Gold accent line */}
      <div style={{ height: `${ACCENT_H}px`, background: 'linear-gradient(90deg, #D4AF37 0%, rgba(212,175,55,0.3) 60%, transparent 100%)' }} />

      {/* Features grid — 4 rows × 2 cols, each row exactly ROW_H px */}
      <div style={{ height: `${GRID_H}px` }}>
        {Array.from({ length: 4 }).map((_, rowIdx) => (
          <div key={rowIdx} className="flex" style={{ height: `${ROW_H}px`, borderBottom: rowIdx < 3 ? '1px solid rgba(212,175,55,0.12)' : 'none' }}>
            {[0, 1].map((colIdx) => {
              const f = features[rowIdx * 2 + colIdx];
              return (
                <div
                  key={colIdx}
                  className="flex gap-4 overflow-hidden relative"
                  style={{
                    width: '528px',
                    padding: '18px 28px',
                    borderRight: colIdx === 0 ? '1px solid rgba(212,175,55,0.15)' : 'none',
                    background: (rowIdx + colIdx) % 2 === 0 ? 'rgba(212,175,55,0.018)' : '#fdf9f2',
                  }}
                >
                  {/* Icon */}
                  <div className="shrink-0 flex items-start justify-center pt-0.5">
                    <div
                      className="flex items-center justify-center rounded"
                      style={{ width: '42px', height: '42px', background: 'rgba(8,14,29,0.04)', border: '1px solid rgba(212,175,55,0.2)' }}
                    >
                      {f.icon}
                    </div>
                  </div>
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif font-light mb-1.5 tracking-wide" style={{ fontSize: '14px', color: '#7a4d00' }}>
                      {f.title}
                    </h3>
                    <p className="font-sans" style={{ fontSize: '10.5px', color: '#3a3020', lineHeight: 1.7 }}>
                      {f.body}
                    </p>
                  </div>
                  {/* Decorative number */}
                  <div className="absolute top-3 right-4 font-serif select-none" style={{ fontSize: '26px', color: 'rgba(212,175,55,0.06)', fontWeight: 300 }}>
                    {String(rowIdx * 2 + colIdx + 1).padStart(2, '0')}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="flex items-center justify-center gap-3"
        style={{ height: `${FOOTER_H}px`, background: '#0c1525', borderTop: '1px solid rgba(212,175,55,0.2)' }}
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
