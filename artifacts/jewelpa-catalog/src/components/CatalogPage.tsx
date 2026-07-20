import { useRef } from 'react';
import { TableRow, BraceletLength } from '@/data/braceletData';
import { EditableCell } from './EditableCell';
import { RotateCcw, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CatalogPageProps {
  length: BraceletLength;
  data: TableRow[];
  originalData: TableRow[];
  image: string | null;
  isPdfMode: boolean;
  onUpdate: (length: BraceletLength, id: string, field: keyof TableRow, value: string) => void;
  onResetTable: (length: BraceletLength) => void;
  onImageChange: (length: BraceletLength, dataUrl: string) => void;
}

// Fixed dimensions so every page is exactly 1056×720px for the PDF
const PAGE_H = 720;
const HEADER_H = 56;   // h-14
const ACCENT_H = 1;
const BODY_H = PAGE_H - HEADER_H - ACCENT_H; // 663px
const GROUP_H = 32;
const SUBH_H = 34;
const FOOTER_H = 36;
const ROW_H = Math.floor((BODY_H - GROUP_H - SUBH_H - FOOTER_H) / 10); // ~56px

const GRID = '1fr 1fr 1fr 1fr 1.2fr 1.2fr 1.2fr 1.2fr';

export function CatalogPage({
  length, data, originalData, image, isPdfMode,
  onUpdate, onResetTable, onImageChange,
}: CatalogPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const checkIsEdited = (id: string, field: keyof TableRow) =>
    data.find(r => r.id === id)?.[field] !== originalData.find(r => r.id === id)?.[field];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      if (ev.target?.result) onImageChange(length, ev.target.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      className="mx-auto overflow-hidden"
      style={{ width: '1056px', height: `${PAGE_H}px`, background: '#fff' }}
      data-pdf-page
    >
      {/* ── Header Bar ── */}
      <div
        className="flex items-center justify-between px-8"
        style={{
          height: `${HEADER_H}px`,
          background: 'linear-gradient(90deg, #080e1d 0%, #0f1d35 100%)',
        }}
      >
        <div className="flex items-center gap-5">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <polygon points="11,1 21,11 11,21 1,11" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.08)"/>
            <polygon points="11,5 17,11 11,17 5,11" stroke="#D4AF37" strokeWidth="0.5" fill="none" strokeOpacity="0.5"/>
            <circle cx="11" cy="11" r="2" fill="#D4AF37" fillOpacity="0.9"/>
          </svg>
          <span className="font-serif font-light tracking-[0.25em] uppercase text-xl" style={{ color: '#F5F0E8' }}>
            Tennis Bracelet
          </span>
          <div className="h-5 w-px" style={{ background: 'rgba(212,175,55,0.35)' }} />
          <span className="font-serif tracking-[0.2em] text-2xl font-light" style={{ color: '#D4AF37' }}>
            {length} Inch
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase" style={{ color: 'rgba(212,175,55,0.4)' }}>
            JEWELPA Fine Diamonds
          </span>
          {!isPdfMode && (
            <button
              onClick={() => onResetTable(length)}
              className="flex items-center gap-1.5 text-[10px] font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
              style={{ color: '#D4AF37' }}
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* ── Gold accent line ── */}
      <div style={{ height: `${ACCENT_H}px`, background: 'linear-gradient(90deg, #D4AF37 0%, rgba(212,175,55,0.3) 60%, transparent 100%)' }} />

      {/* ── Body: Image Left + Table Right ── */}
      <div className="flex" style={{ height: `${BODY_H}px` }}>

        {/* Left image panel */}
        <div
          className="relative flex flex-col items-center justify-center shrink-0"
          style={{ width: '260px', background: 'linear-gradient(160deg, #080e1d 0%, #0c1525 100%)' }}
        >
          <div className="absolute pointer-events-none opacity-[0.045]" style={{ inset: 0, backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="absolute" style={{ inset: '14px', border: '1px solid rgba(212,175,55,0.2)' }} />
          <div className="absolute" style={{ inset: '18px', border: '1px solid rgba(212,175,55,0.07)' }} />

          {/* Image or placeholder */}
          <div
            className="relative z-10 flex items-center justify-center overflow-hidden group"
            style={{ width: '210px', height: '380px' }}
          >
            {image ? (
              <>
                <img src={image} alt={`Tennis bracelet ${length} inch`} className="w-full h-full object-contain" />
                {!isPdfMode && (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    style={{ background: 'rgba(8,14,29,0.75)' }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="w-7 h-7 mb-2" style={{ color: '#D4AF37' }} />
                    <span className="font-sans text-[10px] tracking-widest uppercase" style={{ color: 'rgba(245,240,232,0.8)' }}>Change Image</span>
                  </div>
                )}
              </>
            ) : (
              <div
                className={cn("flex flex-col items-center justify-center gap-4 w-full h-full", !isPdfMode && "cursor-pointer group/empty")}
                onClick={!isPdfMode ? () => fileInputRef.current?.click() : undefined}
              >
                <svg width="190" height="55" viewBox="0 0 190 55" fill="none">
                  <line x1="5" y1="27" x2="185" y2="27" stroke="rgba(212,175,55,0.25)" strokeWidth="1"/>
                  {Array.from({ length: 10 }).map((_, i) => {
                    const x = 14 + i * 17;
                    return (
                      <g key={i} transform={`translate(${x},27)`}>
                        <polygon points="0,-7 5,0 0,7 -5,0" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.07)" strokeOpacity="0.6"/>
                        {i % 2 === 0 && <circle cx="0" cy="0" r="1.5" fill="rgba(212,175,55,0.3)"/>}
                      </g>
                    );
                  })}
                  <rect x="0" y="20" width="12" height="14" rx="7" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
                  <rect x="178" y="20" width="12" height="14" rx="7" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
                </svg>
                {!isPdfMode ? (
                  <>
                    <Camera className="w-5 h-5 opacity-30 group-hover/empty:opacity-60 transition-opacity" style={{ color: '#D4AF37' }} />
                    <span className="font-sans text-[9px] tracking-widest uppercase text-center leading-loose opacity-40 group-hover/empty:opacity-70 transition-opacity" style={{ color: '#D4AF37' }}>
                      Click to upload<br/>bracelet image
                    </span>
                  </>
                ) : (
                  <span className="font-serif italic text-xs opacity-25" style={{ color: '#D4AF37' }}>Image Coming Soon</span>
                )}
              </div>
            )}
          </div>

          <div className="z-10 mt-3 flex flex-col items-center gap-1">
            <div className="h-px w-14" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)' }} />
            <span className="font-sans text-[9px] tracking-[0.4em] uppercase mt-1" style={{ color: 'rgba(212,175,55,0.4)' }}>
              Length {length}"
            </span>
          </div>

          {!isPdfMode && (
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          )}
        </div>

        {/* Right table panel */}
        <div className="flex-1 flex flex-col" style={{ background: '#fafaf7' }}>

          {/* Group header row */}
          <div className="grid text-[9px] font-sans uppercase tracking-[0.25em] font-semibold shrink-0" style={{ gridTemplateColumns: GRID, height: `${GROUP_H}px` }}>
            <div className="col-span-4 flex items-center justify-center border-r" style={{ background: '#162040', color: 'rgba(245,240,232,0.65)', borderColor: 'rgba(212,175,55,0.25)' }}>
              Diamond Specifications
            </div>
            <div className="col-span-3 flex items-center justify-center border-r" style={{ background: 'linear-gradient(90deg, #1a1200, #2a1d00)', color: '#D4AF37', borderColor: 'rgba(212,175,55,0.2)' }}>
              Metal Weight (grams)
            </div>
            <div className="flex items-center justify-center" style={{ background: '#1a1e2a', color: 'rgba(200,210,230,0.7)' }}>
              Sterling Silver
            </div>
          </div>

          {/* Sub-header row */}
          <div className="grid text-[9px] font-sans uppercase tracking-widest font-medium border-b shrink-0" style={{ gridTemplateColumns: GRID, height: `${SUBH_H}px`, borderColor: 'rgba(212,175,55,0.2)' }}>
            {[
              { label: 'DIA WT/PC', bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA MM',    bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA PCS',  bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA WT',   bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: '10KT',     bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: '14KT',     bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: '18KT',     bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: 'Silver',   bg: '#101318', color: 'rgba(180,200,230,0.8)',   border: false },
            ].map(({ label, bg, color, border }) => (
              <div key={label} className="flex items-center justify-center" style={{ background: bg, color, borderRight: border ? '1px solid rgba(212,175,55,0.15)' : undefined }}>
                {label}
              </div>
            ))}
          </div>

          {/* Data rows — exactly 10, fixed height */}
          {data.map((row, i) => (
            <div
              key={row.id}
              className="grid border-b last:border-b-0"
              style={{
                gridTemplateColumns: GRID,
                height: `${ROW_H}px`,
                background: i % 2 === 0 ? '#ffffff' : '#f8f6f0',
                borderColor: 'rgba(212,175,55,0.12)',
                flexShrink: 0,
              }}
            >
              <EditableCell value={row.wpc} isEdited={checkIsEdited(row.id,'wpc')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'wpc',v)} className="border-r text-xs font-medium" borderColor="rgba(212,175,55,0.12)" textColor="#1a2540"/>
              <EditableCell value={row.mm}  isEdited={checkIsEdited(row.id,'mm')}  isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'mm',v)}  className="border-r text-xs" borderColor="rgba(212,175,55,0.12)" textColor="#3a4a6a"/>
              <EditableCell value={row.pcs} isEdited={checkIsEdited(row.id,'pcs')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'pcs',v)} className="border-r text-xs" borderColor="rgba(212,175,55,0.12)" textColor="#3a4a6a"/>
              <EditableCell value={row.wt}  isEdited={checkIsEdited(row.id,'wt')}  isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'wt',v)}  className="border-r text-xs" borderColor="rgba(212,175,55,0.12)" textColor="#3a4a6a"/>
              <EditableCell value={row.kt10} isEdited={checkIsEdited(row.id,'kt10')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'kt10',v)} className="border-r text-xs font-semibold" borderColor="rgba(212,175,55,0.12)" textColor="#7a4d00" bgHighlight="rgba(212,175,55,0.04)"/>
              <EditableCell value={row.kt14} isEdited={checkIsEdited(row.id,'kt14')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'kt14',v)} className="border-r text-xs font-semibold" borderColor="rgba(212,175,55,0.12)" textColor="#7a4d00" bgHighlight="rgba(212,175,55,0.07)"/>
              <EditableCell value={row.kt18} isEdited={checkIsEdited(row.id,'kt18')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'kt18',v)} className="border-r text-xs font-semibold" borderColor="rgba(212,175,55,0.12)" textColor="#7a4d00" bgHighlight="rgba(212,175,55,0.1)"/>
              <EditableCell value={row.silver} isEdited={checkIsEdited(row.id,'silver')} isPdfMode={isPdfMode} onChange={v=>onUpdate(length,row.id,'silver',v)} className="text-xs font-semibold" textColor="#3a5070" bgHighlight="rgba(100,130,180,0.05)" placeholder="—"/>
            </div>
          ))}

          {/* Footer note */}
          <div className="flex items-center justify-between px-4 shrink-0" style={{ height: `${FOOTER_H}px`, background: '#f3f1ea', borderTop: '1px solid rgba(212,175,55,0.15)' }}>
            <span className="font-sans text-[9px] uppercase tracking-[0.2em]" style={{ color: 'rgba(100,80,30,0.5)' }}>
              All weights in grams &bull; Prices subject to change &bull; Contact for custom orders
            </span>
            <span className="font-serif italic text-[10px]" style={{ color: 'rgba(100,80,30,0.4)' }}>JEWELPA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
