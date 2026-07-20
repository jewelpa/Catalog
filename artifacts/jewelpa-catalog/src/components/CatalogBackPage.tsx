export function CatalogBackPage() {
  return (
    <div
      className="w-[1056px] h-[720px] mx-auto relative overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(160deg, #080e1d 0%, #0c1525 60%, #0a1020 100%)' }}
      data-pdf-page
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)' }} />

      {/* Fine grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Corner ornaments */}
      {(['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'] as const).map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-16 h-16 pointer-events-none`}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            {i === 0 && <><line x1="0" y1="0" x2="0" y2="22" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/><line x1="0" y1="0" x2="22" y2="0" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/></>}
            {i === 1 && <><line x1="64" y1="0" x2="64" y2="22" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/><line x1="64" y1="0" x2="42" y2="0" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/></>}
            {i === 2 && <><line x1="0" y1="64" x2="0" y2="42" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/><line x1="0" y1="64" x2="22" y2="64" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/></>}
            {i === 3 && <><line x1="64" y1="64" x2="64" y2="42" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/><line x1="64" y1="64" x2="42" y2="64" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.6"/></>}
          </svg>
        </div>
      ))}

      {/* Top strip */}
      <div className="w-full h-px shrink-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5) 20%, rgba(212,175,55,0.5) 80%, transparent)' }} />

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-16 py-8 gap-16 z-10">

        {/* LEFT: Get In Touch */}
        <div className="flex-1 flex flex-col gap-7">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <polygon points="11,1 21,11 11,21 1,11" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.1)"/>
                <circle cx="11" cy="11" r="2.5" fill="#D4AF37" fillOpacity="0.9"/>
              </svg>
              <span className="font-sans text-[10px] tracking-[0.35em] uppercase" style={{ color: 'rgba(212,175,55,0.5)' }}>Reach Us</span>
            </div>
            <h2 className="font-serif font-light tracking-wide" style={{ fontSize: '42px', color: '#F5F0E8', lineHeight: 1.1 }}>
              Get In Touch
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, #D4AF37, transparent)' }} />
              <svg width="8" height="8" viewBox="0 0 8 8"><polygon points="4,0 8,4 4,8 0,4" fill="#D4AF37" fillOpacity="0.8"/></svg>
            </div>
          </div>

          {/* Contact details */}
          <div className="flex flex-col gap-4">
            {/* Proprietor */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="7" r="4" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.08)"/>
                  <path d="M3 18c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
                </svg>
              </div>
              <div>
                <p className="font-serif text-base font-light tracking-wide" style={{ color: '#F5F0E8' }}>Prakash Mayani</p>
                <p className="font-sans text-xs tracking-widest uppercase" style={{ color: 'rgba(212,175,55,0.5)' }}>Proprietor</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 3h4l2 5-2.5 1.5a11 11 0 005 5L13 12l5 2v4c0 1.1-.9 2-2 2C7.2 20 0 12.8 0 4c0-1.1.9-2 2-2h1z" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.08)" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="font-sans text-sm tracking-wide" style={{ color: 'rgba(245,240,232,0.75)' }}>
                +91 8043852488 &nbsp;/&nbsp; +91 73528 15367
              </p>
            </div>

            {/* Website */}
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.08)"/>
                  <path d="M10 2c-2.2 0-4 3.6-4 8s1.8 8 4 8 4-3.6 4-8-1.8-8-4-8z" stroke="#D4AF37" strokeWidth="1.2"/>
                  <path d="M2 10h16" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <p className="font-sans text-sm" style={{ color: '#D4AF37' }}>
                http://jewelpa.com/
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 1C7 1 4 3.6 4 7.2c0 5 6 11.8 6 11.8S16 12.2 16 7.2C16 3.6 13 1 10 1z" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.08)"/>
                  <circle cx="10" cy="7" r="2" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.15)"/>
                </svg>
              </div>
              <p className="font-sans text-xs leading-relaxed" style={{ color: 'rgba(245,240,232,0.65)', lineHeight: 1.8 }}>
                Plot-4, Ground Floor, Sy No. 442/1<br/>
                Vrundavan Dham Society, Gotalawadi,<br/>
                Near Peoples Bank, Surat-395004,<br/>
                Gujarat, India.
              </p>
            </div>

            {/* IndiaMART */}
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="2" y="4" width="16" height="12" rx="2" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.08)"/>
                  <path d="M6 10h8M6 13h5" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round"/>
                  <circle cx="6" cy="7.5" r="1" fill="#D4AF37" fillOpacity="0.7"/>
                </svg>
              </div>
              <p className="font-sans text-xs" style={{ color: 'rgba(245,240,232,0.5)' }}>
                https://www.indiamart.com/jewelpa
              </p>
            </div>
          </div>
        </div>

        {/* CENTER divider */}
        <div className="flex flex-col items-center self-stretch gap-0 justify-center" style={{ width: '1px' }}>
          <div className="flex-1" style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.25) 30%, rgba(212,175,55,0.25) 70%, transparent)' }} />
        </div>

        {/* RIGHT: Thank You + QR */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {/* THANK YOU */}
          <div className="text-center">
            <h2
              className="font-serif font-light tracking-[0.15em] uppercase"
              style={{ fontSize: '52px', color: '#D4AF37', lineHeight: 1.1 }}
            >
              Thank You
            </h2>
            <div className="flex items-center justify-center gap-3 mt-3 mb-1">
              <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6))' }} />
              <svg width="8" height="8" viewBox="0 0 8 8"><polygon points="4,0 8,4 4,8 0,4" fill="#D4AF37" fillOpacity="0.8"/></svg>
              <div className="h-px w-12" style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.6), transparent)' }} />
            </div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase" style={{ color: 'rgba(245,240,232,0.4)' }}>
              For Choosing JEWELPA
            </p>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="relative overflow-hidden"
              style={{
                width: '180px', height: '180px',
                border: '1px solid rgba(212,175,55,0.35)',
                background: '#fff',
                padding: '10px',
              }}
            >
              {/* Gold corner accents on QR box */}
              {[
                'top-1.5 left-1.5', 'top-1.5 right-1.5',
                'bottom-1.5 left-1.5', 'bottom-1.5 right-1.5',
              ].map((p, qi) => (
                <div key={qi} className={`absolute ${p} pointer-events-none`}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    {qi === 0 && <><line x1="0" y1="0" x2="0" y2="8" stroke="#D4AF37" strokeWidth="1.5"/><line x1="0" y1="0" x2="8" y2="0" stroke="#D4AF37" strokeWidth="1.5"/></>}
                    {qi === 1 && <><line x1="12" y1="0" x2="12" y2="8" stroke="#D4AF37" strokeWidth="1.5"/><line x1="12" y1="0" x2="4" y2="0" stroke="#D4AF37" strokeWidth="1.5"/></>}
                    {qi === 2 && <><line x1="0" y1="12" x2="0" y2="4" stroke="#D4AF37" strokeWidth="1.5"/><line x1="0" y1="12" x2="8" y2="12" stroke="#D4AF37" strokeWidth="1.5"/></>}
                    {qi === 3 && <><line x1="12" y1="12" x2="12" y2="4" stroke="#D4AF37" strokeWidth="1.5"/><line x1="12" y1="12" x2="4" y2="12" stroke="#D4AF37" strokeWidth="1.5"/></>}
                  </svg>
                </div>
              ))}
              <img
                src="/qr-whatsapp.png"
                alt="WhatsApp QR"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" fill="rgba(37,211,102,0.15)" stroke="rgba(37,211,102,0.5)" strokeWidth="0.8"/>
                <path d="M4 7c-.5-1 0-3 2-3.5s4 1 3.5 3-2.5 3-4 2L4 10" stroke="rgba(37,211,102,0.7)" strokeWidth="0.9" strokeLinecap="round" fill="none"/>
              </svg>
              <span className="font-sans text-[9px] tracking-widest uppercase" style={{ color: 'rgba(245,240,232,0.35)' }}>
                Scan for WhatsApp
              </span>
            </div>
          </div>

          {/* Diamond motif */}
          <div className="opacity-20">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <polygon points="18,2 34,18 18,34 2,18" stroke="#D4AF37" strokeWidth="1"/>
              <polygon points="18,8 28,18 18,28 8,18" stroke="#D4AF37" strokeWidth="0.5"/>
              <circle cx="18" cy="18" r="3" fill="#D4AF37"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="w-full shrink-0">
        <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4) 20%, rgba(212,175,55,0.4) 80%, transparent)' }} />
        <p className="font-sans tracking-[0.3em] text-xs text-center py-4" style={{ color: 'rgba(245,240,232,0.25)' }}>
          JEWELPA &nbsp;&bull;&nbsp; FINE DIAMOND JEWELRY &nbsp;&bull;&nbsp; SURAT, GUJARAT, INDIA
        </p>
      </div>
    </div>
  );
}
