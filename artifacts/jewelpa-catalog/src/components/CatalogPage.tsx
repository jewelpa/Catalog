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

// Grid columns for 8 data columns inside the right panel (696px)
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
    <div className="w-[1056px] mx-auto overflow-hidden shadow-2xl" style={{ background: '#fff' }}>

      {/* ── Page Header Bar ── */}
      <div
        className="flex items-center justify-between px-8 py-4"
        style={{ background: 'linear-gradient(90deg, #080e1d 0%, #0f1d35 100%)' }}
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
              className="flex items-center gap-1.5 text-[10px] font-sans tracking-widest uppercase transition-opacity hover:opacity-100 opacity-40 hover:text-yellow-300"
              style={{ color: '#D4AF37' }}
              data-testid={`reset-table-${length}`}
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* ── Gold accent line ── */}
      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, #D4AF37 0%, rgba(212,175,55,0.3) 60%, transparent 100%)' }} />

      {/* ── Body: Image Left + Table Right ── */}
      <div className="flex" style={{ minHeight: '530px' }}>

        {/* Left panel — image */}
        <div
          className="relative flex flex-col items-center justify-center shrink-0"
          style={{
            width: '300px',
            background: 'linear-gradient(160deg, #080e1d 0%, #0c1525 100%)',
          }}
        >
          {/* Subtle dot grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.045]"
            style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '20px 20px' }}
          />
          {/* Gold frame */}
          <div className="absolute" style={{ inset: '16px', border: '1px solid rgba(212,175,55,0.2)' }} />
          <div className="absolute" style={{ inset: '20px', border: '1px solid rgba(212,175,55,0.07)' }} />

          {/* Image or placeholder */}
          <div
            className="relative z-10 flex items-center justify-center overflow-hidden group"
            style={{ width: '232px', height: '340px' }}
          >
            {image ? (
              <>
                <img
                  src={image}
                  alt={`Tennis bracelet ${length} inch`}
                  className="w-full h-full object-contain"
                />
                {!isPdfMode && (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    style={{ background: 'rgba(8,14,29,0.75)' }}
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
                className={cn(
                  "flex flex-col items-center justify-center gap-4 w-full h-full",
                  !isPdfMode && "cursor-pointer group/empty"
                )}
                onClick={!isPdfMode ? () => fileInputRef.current?.click() : undefined}
              >
                {/* SVG bracelet illustration */}
                <svg width="200" height="60" viewBox="0 0 200 60" fill="none">
                  <line x1="5" y1="30" x2="195" y2="30" stroke="rgba(212,175,55,0.25)" strokeWidth="1"/>
                  {Array.from({ length: 10 }).map((_, i) => {
                    const x = 14 + i * 18;
                    return (
                      <g key={i} transform={`translate(${x},30)`}>
                        <polygon
                          points="0,-8 6,0 0,8 -6,0"
                          stroke="#D4AF37"
                          strokeWidth="1"
                          fill="rgba(212,175,55,0.07)"
                          strokeOpacity="0.6"
                        />
                        {i % 2 === 0 && (
                          <circle cx="0" cy="0" r="2" fill="rgba(212,175,55,0.3)"/>
                        )}
                      </g>
                    );
                  })}
                  <rect x="0" y="23" width="14" height="14" rx="7" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
                  <rect x="186" y="23" width="14" height="14" rx="7" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeOpacity="0.4"/>
                </svg>
                {!isPdfMode ? (
                  <>
                    <Camera className="w-6 h-6 opacity-30 group-hover/empty:opacity-60 transition-opacity" style={{ color: '#D4AF37' }} />
                    <span className="font-sans text-[10px] tracking-widest uppercase text-center leading-loose opacity-40 group-hover/empty:opacity-70 transition-opacity" style={{ color: '#D4AF37' }}>
                      Click to upload<br/>bracelet image
                    </span>
                  </>
                ) : (
                  <span className="font-serif italic text-xs opacity-25" style={{ color: '#D4AF37' }}>
                    Image Coming Soon
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Size label at bottom */}
          <div className="z-10 mt-4 mb-2 flex flex-col items-center gap-1">
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)' }} />
            <span className="font-sans text-[9px] tracking-[0.4em] uppercase mt-1" style={{ color: 'rgba(212,175,55,0.4)' }}>
              Length {length}"
            </span>
          </div>

          {/* Hidden file input */}
          {!isPdfMode && (
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              data-testid={`upload-input-${length}`}
            />
          )}
        </div>

        {/* Right panel — table */}
        <div className="flex-1 flex flex-col" style={{ background: '#fafaf7' }}>

          {/* Group header row */}
          <div
            className="grid text-[9px] font-sans uppercase tracking-[0.25em] font-semibold"
            style={{ gridTemplateColumns: GRID }}
          >
            {/* Diamond Specs group — spans 4 cols */}
            <div
              className="col-span-4 text-center py-2 border-r"
              style={{
                background: '#162040',
                color: 'rgba(245,240,232,0.65)',
                borderColor: 'rgba(212,175,55,0.25)',
              }}
            >
              Diamond Specifications
            </div>
            {/* Metal Weight group — spans 3 cols */}
            <div
              className="col-span-3 text-center py-2 border-r"
              style={{
                background: 'linear-gradient(90deg, #1a1200, #2a1d00)',
                color: '#D4AF37',
                borderColor: 'rgba(212,175,55,0.2)',
              }}
            >
              Metal Weight (grams)
            </div>
            {/* Sterling Silver — 1 col */}
            <div
              className="text-center py-2"
              style={{
                background: '#1a1e2a',
                color: 'rgba(200,210,230,0.7)',
              }}
            >
              Sterling Silver
            </div>
          </div>

          {/* Sub-header row */}
          <div
            className="grid text-[9px] font-sans uppercase tracking-widest font-medium border-b"
            style={{ gridTemplateColumns: GRID, borderColor: 'rgba(212,175,55,0.2)' }}
          >
            {[
              { label: 'DIA WT/PC', bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA MM',    bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA PCS',   bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: 'DIA WT',    bg: '#0c1525', color: 'rgba(245,240,232,0.55)', border: true },
              { label: '10KT',      bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: '14KT',      bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: '18KT',      bg: '#0f0a00', color: '#D4AF37',                border: true },
              { label: 'Silver',    bg: '#101318', color: 'rgba(180,200,230,0.8)',   border: false },
            ].map(({ label, bg, color, border }) => (
              <div
                key={label}
                className="py-2.5 text-center"
                style={{
                  background: bg,
                  color,
                  borderRight: border ? '1px solid rgba(212,175,55,0.15)' : undefined,
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Data rows */}
          <div className="flex flex-col flex-1">
            {data.map((row, i) => (
              <div
                key={row.id}
                className="grid border-b last:border-b-0 hover:bg-amber-50/40 transition-colors"
                style={{
                  gridTemplateColumns: GRID,
                  background: i % 2 === 0 ? '#ffffff' : '#f8f6f0',
                  borderColor: 'rgba(212,175,55,0.12)',
                }}
                data-testid={`row-${length}-${row.id}`}
              >
                {/* DIA WT/PC */}
                <EditableCell
                  value={row.wpc}
                  isEdited={checkIsEdited(row.id, 'wpc')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'wpc', v)}
                  className="border-r font-medium text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#1a2540"
                />
                {/* DIA MM */}
                <EditableCell
                  value={row.mm}
                  isEdited={checkIsEdited(row.id, 'mm')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'mm', v)}
                  className="border-r text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#3a4a6a"
                />
                {/* DIA PCS */}
                <EditableCell
                  value={row.pcs}
                  isEdited={checkIsEdited(row.id, 'pcs')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'pcs', v)}
                  className="border-r text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#3a4a6a"
                />
                {/* DIA WT */}
                <EditableCell
                  value={row.wt}
                  isEdited={checkIsEdited(row.id, 'wt')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'wt', v)}
                  className="border-r text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#3a4a6a"
                />
                {/* 10KT */}
                <EditableCell
                  value={row.kt10}
                  isEdited={checkIsEdited(row.id, 'kt10')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'kt10', v)}
                  className="border-r font-semibold text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#7a4d00"
                  bgHighlight="rgba(212,175,55,0.04)"
                />
                {/* 14KT */}
                <EditableCell
                  value={row.kt14}
                  isEdited={checkIsEdited(row.id, 'kt14')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'kt14', v)}
                  className="border-r font-semibold text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#7a4d00"
                  bgHighlight="rgba(212,175,55,0.07)"
                />
                {/* 18KT */}
                <EditableCell
                  value={row.kt18}
                  isEdited={checkIsEdited(row.id, 'kt18')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'kt18', v)}
                  className="border-r font-semibold text-xs"
                  borderColor="rgba(212,175,55,0.12)"
                  textColor="#7a4d00"
                  bgHighlight="rgba(212,175,55,0.1)"
                />
                {/* Silver */}
                <EditableCell
                  value={row.silver}
                  isEdited={checkIsEdited(row.id, 'silver')}
                  isPdfMode={isPdfMode}
                  onChange={v => onUpdate(length, row.id, 'silver', v)}
                  className="font-semibold text-xs"
                  textColor="#3a5070"
                  bgHighlight="rgba(100,130,180,0.05)"
                  placeholder="—"
                />
              </div>
            ))}
          </div>

          {/* Table footer note */}
          <div
            className="px-5 py-2.5 border-t flex items-center justify-between"
            style={{ borderColor: 'rgba(212,175,55,0.15)', background: '#f3f1ea' }}
          >
            <span className="font-sans text-[9px] uppercase tracking-[0.2em]" style={{ color: 'rgba(100,80,30,0.5)' }}>
              All weights in grams &bull; Prices subject to change &bull; Contact for custom orders
            </span>
            <span className="font-serif italic text-[10px]" style={{ color: 'rgba(100,80,30,0.4)' }}>
              JEWELPA
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
