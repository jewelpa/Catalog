import { useState } from 'react';
import { CatalogCover } from '@/components/CatalogCover';
import { CatalogPage } from '@/components/CatalogPage';
import { CatalogAboutPage } from '@/components/CatalogAboutPage';
import { CatalogBackPage } from '@/components/CatalogBackPage';
import { defaultCatalogData, CatalogData, BraceletLength, TableRow } from '@/data/braceletData';
import { Download, RefreshCw, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

const LENGTHS: BraceletLength[] = ['6.00', '6.50', '7.00', '7.50', '8.00'];

function App() {
  const [catalogData, setCatalogData] = useState<CatalogData>(defaultCatalogData);
  const [imageMap, setImageMap] = useState<Record<BraceletLength, string | null>>({
    '6.00': null, '6.50': null, '7.00': null, '7.50': null, '8.00': null,
  });
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [isPdfMode, setIsPdfMode] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleUpdate = (length: BraceletLength, id: string, field: keyof TableRow, value: string) => {
    setCatalogData(prev => ({
      ...prev,
      [length]: prev[length].map(row => row.id === id ? { ...row, [field]: value } : row),
    }));
  };

  const handleResetTable = (length: BraceletLength) => {
    setCatalogData(prev => ({ ...prev, [length]: [...defaultCatalogData[length]] }));
    toast({ title: 'Table Reset', description: `Prices restored for ${length}" bracelet.` });
  };

  const handleResetAll = () => {
    if (!confirm('Reset all prices to defaults? This will discard your changes.')) return;
    setCatalogData(defaultCatalogData);
    toast({ title: 'Catalog Reset', description: 'All prices restored to defaults.' });
  };

  const handleImageChange = (length: BraceletLength, dataUrl: string) => {
    setImageMap(prev => ({ ...prev, [length]: dataUrl }));
  };

  const downloadPDF = async () => {
    setIsGenerating(true);
    setIsPdfMode(true);

    // Let React re-render without UI chrome
    await new Promise(r => setTimeout(r, 700));

    try {
      const element = document.getElementById('catalog-content');
      if (!element) throw new Error('Catalog element not found');

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#e8e4dc',
        windowWidth: 1056,
        logging: false,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.96);
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'in', format: [11, 8.5] });

      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgW = canvas.width;
      const imgH = canvas.height;
      const ratio = pdfW / imgW;
      const pagePixels = Math.round(pdfH / ratio);

      let page = 0;
      let yOffset = 0;

      while (yOffset < imgH && page < 30) {
        if (page > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, -(yOffset * ratio), pdfW, imgH * ratio);
        yOffset += pagePixels;
        page++;
      }

      pdf.save('JEWELPA-Tennis-Bracelet-Catalog.pdf');
      toast({ title: 'Download Complete', description: 'Your catalog PDF has been saved.' });
    } catch (err) {
      console.error(err);
      toast({ title: 'Download Failed', description: 'Could not generate PDF. Please try again.', variant: 'destructive' });
    } finally {
      setIsPdfMode(false);
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-20" style={{ background: '#e8e4dc' }}>

      {/* ── Sticky Toolbar ── */}
      {!isPdfMode && (
        <div
          className="sticky top-0 z-50 flex items-center justify-between px-8 h-14 shadow-lg"
          style={{ background: 'linear-gradient(90deg, #080e1d 0%, #0f1a30 100%)', borderBottom: '1px solid rgba(212,175,55,0.2)' }}
        >
          {/* Brand */}
          <div className="flex items-center gap-3">
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
              <polygon points="11,1 21,11 11,21 1,11" stroke="#D4AF37" strokeWidth="1.2" fill="rgba(212,175,55,0.1)"/>
              <circle cx="11" cy="11" r="2.5" fill="#D4AF37" fillOpacity="0.9"/>
            </svg>
            <span className="font-serif tracking-[0.3em] text-sm uppercase font-light" style={{ color: '#F5F0E8' }}>
              JEWELPA
            </span>
            <span className="font-sans text-[10px] tracking-widest uppercase" style={{ color: 'rgba(212,175,55,0.45)' }}>
              &nbsp;Tennis Bracelet Catalog
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <span className="font-sans text-[9px] uppercase tracking-widest" style={{ color: 'rgba(245,240,232,0.3)' }}>
              Click any price to edit
            </span>
            <div className="h-4 w-px mx-1" style={{ background: 'rgba(212,175,55,0.2)' }} />
            <button
              onClick={handleResetAll}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-sans uppercase tracking-widest transition-colors"
              style={{ color: 'rgba(245,240,232,0.5)' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.5)')}
            >
              <RefreshCw className="w-3 h-3" />
              Reset All
            </button>
            <button
              onClick={downloadPDF}
              disabled={isGenerating}
              className="flex items-center gap-2 px-5 py-2 text-[10px] font-sans font-bold uppercase tracking-widest transition-opacity disabled:opacity-50"
              style={{ background: '#D4AF37', color: '#080e1d' }}
            >
              {isGenerating
                ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />Generating...</>
                : <><Download className="w-3.5 h-3.5" />Download PDF</>
              }
            </button>
          </div>
        </div>
      )}

      {/* ── PDF Overlay ── */}
      {isGenerating && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center" style={{ background: 'rgba(8,14,29,0.92)' }}>
          <svg width="56" height="56" viewBox="0 0 22 22" fill="none" className="mb-6">
            <polygon points="11,1 21,11 11,21 1,11" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.1)"/>
            <polygon points="11,5 17,11 11,17 5,11" stroke="#D4AF37" strokeWidth="0.6" fill="none" strokeOpacity="0.5"/>
            <circle cx="11" cy="11" r="2.5" fill="#D4AF37"/>
          </svg>
          <Loader2 className="w-8 h-8 animate-spin mb-5" style={{ color: '#D4AF37' }} />
          <h2 className="font-serif text-2xl font-light tracking-widest mb-2" style={{ color: '#F5F0E8' }}>
            Preparing Your Catalog
          </h2>
          <p className="font-sans text-[11px] tracking-[0.35em] uppercase" style={{ color: 'rgba(212,175,55,0.5)' }}>
            Rendering high-resolution PDF…
          </p>
        </div>
      )}

      {/* ── Catalog Content ── */}
      <div className="pt-10 pb-16 flex justify-center">
        <div
          id="catalog-content"
          className="flex flex-col"
          style={{ width: '1056px', gap: '40px' }}
        >
          {/* Cover page */}
          <CatalogCover
            coverImage={coverImage}
            isPdfMode={isPdfMode}
            onCoverImageChange={setCoverImage}
          />

          {/* Bracelet catalog pages — one per size */}
          {LENGTHS.map(length => (
            <CatalogPage
              key={length}
              length={length}
              data={catalogData[length]}
              originalData={defaultCatalogData[length]}
              image={imageMap[length]}
              isPdfMode={isPdfMode}
              onUpdate={handleUpdate}
              onResetTable={handleResetTable}
              onImageChange={handleImageChange}
            />
          ))}

          {/* About / Why Choose Jewelpa */}
          <CatalogAboutPage />

          {/* Thank You / Contact back page */}
          <CatalogBackPage />
        </div>
      </div>

      <Toaster />
    </div>
  );
}

export default App;
