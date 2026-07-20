import { useRef } from 'react';
import { Camera } from 'lucide-react';

interface CatalogCoverProps {
  coverImage: string | null;
  isPdfMode: boolean;
  onCoverImageChange: (dataUrl: string) => void;
}

export function CatalogCover({ coverImage, isPdfMode, onCoverImageChange }: CatalogCoverProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      if (ev.target?.result) onCoverImageChange(ev.target.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      className="w-[1056px] h-[720px] flex flex-col items-center justify-between relative overflow-hidden mx-auto"
      style={{ background: 'linear-gradient(160deg, #080e1d 0%, #0c1525 50%, #0a1020 100%)' }}
      data-pdf-page
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(212,175,55,0.08) 0%, transparent 70%)' }}
      />

      {/* Fine grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      {/* Corner ornaments */}
      {(['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'] as const).map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-20 h-20 pointer-events-none`}>
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {i === 0 && <><line x1="0" y1="0" x2="0" y2="28" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/><line x1="0" y1="0" x2="28" y2="0" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/></>}
            {i === 1 && <><line x1="80" y1="0" x2="80" y2="28" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/><line x1="80" y1="0" x2="52" y2="0" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/></>}
            {i === 2 && <><line x1="0" y1="80" x2="0" y2="52" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/><line x1="0" y1="80" x2="28" y2="80" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/></>}
            {i === 3 && <><line x1="80" y1="80" x2="80" y2="52" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/><line x1="80" y1="80" x2="52" y2="80" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.7"/></>}
          </svg>
        </div>
      ))}

      {/* Top strip */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.6) 20%, rgba(212,175,55,0.6) 80%, transparent)' }} />

      {/* Central content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-0 z-10">
        {/* Diamond motif */}
        <div className="mb-8">
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
            <polygon points="36,4 68,36 36,68 4,36" stroke="#D4AF37" strokeWidth="1" fill="none" strokeOpacity="0.9"/>
            <polygon points="36,14 58,36 36,58 14,36" stroke="#D4AF37" strokeWidth="0.5" fill="none" strokeOpacity="0.5"/>
            <polygon points="36,24 48,36 36,48 24,36" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.08)" strokeOpacity="0.8"/>
            <circle cx="36" cy="36" r="3" fill="#D4AF37" fillOpacity="0.9"/>
            <line x1="36" y1="0" x2="36" y2="72" stroke="#D4AF37" strokeWidth="0.4" strokeOpacity="0.25"/>
            <line x1="0" y1="36" x2="72" y2="36" stroke="#D4AF37" strokeWidth="0.4" strokeOpacity="0.25"/>
          </svg>
        </div>

        {/* Brand name */}
        <h1
          className="font-serif font-light tracking-[0.35em] uppercase"
          style={{ fontSize: '76px', color: '#F5F0E8', letterSpacing: '0.35em', lineHeight: 1 }}
        >
          JEWELPA
        </h1>

        {/* Gold rule */}
        <div className="flex items-center gap-4 mt-5 mb-5">
          <div className="h-px w-24" style={{ background: 'linear-gradient(90deg, transparent, #D4AF37)' }} />
          <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,0 10,5 5,10 0,5" fill="#D4AF37" /></svg>
          <div className="h-px w-24" style={{ background: 'linear-gradient(90deg, #D4AF37, transparent)' }} />
        </div>

        <p className="font-sans uppercase tracking-[0.5em] text-xs" style={{ color: 'rgba(245,240,232,0.55)' }}>
          Tennis Bracelet Collection
        </p>

        {/* Bracelet image area — clickable upload */}
        <div
          className="mt-12 relative flex items-center justify-center group"
          style={{ width: '560px', height: '200px' }}
        >
          {/* Outer frame */}
          <div className="absolute inset-0" style={{ border: '1px solid rgba(212,175,55,0.25)' }} />
          {/* Inner frame */}
          <div className="absolute" style={{ inset: '8px', border: '1px solid rgba(212,175,55,0.1)' }} />

          {coverImage ? (
            <>
              <img
                src={coverImage}
                alt="Bracelet cover"
                className="absolute inset-0 w-full h-full object-contain z-10"
                style={{ padding: '12px' }}
              />
              {!isPdfMode && (
                <div
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ background: 'rgba(8,14,29,0.8)' }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-7 h-7 mb-2" style={{ color: '#D4AF37' }} />
                  <span className="font-sans text-[10px] tracking-widest uppercase" style={{ color: 'rgba(245,240,232,0.8)' }}>
                    Change Image
                  </span>
                </div>
              )}
            </>
          ) : (
            <div
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
              onClick={!isPdfMode ? () => fileInputRef.current?.click() : undefined}
              style={{ cursor: isPdfMode ? 'default' : 'pointer' }}
            >
              {/* SVG bracelet illustration */}
              <svg width="460" height="70" viewBox="0 0 460 70" fill="none">
                <line x1="10" y1="35" x2="450" y2="35" stroke="rgba(212,175,55,0.2)" strokeWidth="1"/>
                {Array.from({ length: 18 }).map((_, i) => {
                  const x = 20 + i * 24;
                  return (
                    <g key={i} transform={`translate(${x},35)`}>
                      <polygon points="0,-8 6,0 0,8 -6,0" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.06)" strokeOpacity="0.6"/>
                      {i % 3 === 0 && <line x1="0" y1="-12" x2="0" y2="-15" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.4"/>}
                    </g>
                  );
                })}
                <rect x="2" y="27" width="16" height="16" rx="8" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
                <rect x="442" y="27" width="16" height="16" rx="8" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
              </svg>

              {!isPdfMode ? (
                <div className="flex items-center gap-2 opacity-40 group-hover:opacity-70 transition-opacity">
                  <Camera className="w-4 h-4" style={{ color: '#D4AF37' }} />
                  <span className="font-sans text-[10px] tracking-widest uppercase" style={{ color: '#D4AF37' }}>
                    Click to upload bracelet image
                  </span>
                </div>
              ) : (
                <span className="font-serif italic text-xs opacity-25" style={{ color: '#D4AF37' }}>
                  Image Coming Soon
                </span>
              )}
            </div>
          )}

          {!isPdfMode && (
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          )}
        </div>
      </div>

      {/* Bottom strip + footer */}
      <div className="w-full z-10 flex flex-col items-center gap-0">
        <div className="w-full h-px mb-4" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4) 20%, rgba(212,175,55,0.4) 80%, transparent)' }} />
        <p className="font-sans tracking-[0.35em] text-xs pb-6" style={{ color: 'rgba(245,240,232,0.35)' }}>
          JEWELPA &nbsp;&bull;&nbsp; FINE DIAMOND JEWELRY &nbsp;&bull;&nbsp; CONTACT@JEWELPA.COM
        </p>
      </div>
    </div>
  );
}
