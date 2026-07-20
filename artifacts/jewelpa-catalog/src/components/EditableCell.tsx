import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface EditableCellProps {
  value: string;
  isEdited: boolean;
  isPdfMode: boolean;
  onChange: (newValue: string) => void;
  className?: string;
  textColor?: string;
  borderColor?: string;
  bgHighlight?: string;
  placeholder?: string;
}

export function EditableCell({
  value, isEdited, isPdfMode, onChange,
  className, textColor, borderColor, bgHighlight, placeholder = '...',
}: EditableCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setDraft(value); }, [value]);

  const commit = () => {
    setIsEditing(false);
    if (draft !== value) onChange(draft);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') inputRef.current?.blur();
    if (e.key === 'Escape') { setDraft(value); setIsEditing(false); }
  };

  return (
    <div
      onClick={() => { if (!isPdfMode) { setIsEditing(true); } }}
      className={cn(
        'relative flex items-center justify-center py-2 px-1 h-full w-full select-none',
        !isPdfMode && !isEditing && 'cursor-pointer',
        className,
      )}
      style={{
        color: textColor,
        borderRight: borderColor ? `1px solid ${borderColor}` : undefined,
        background: bgHighlight && !isEditing ? bgHighlight : undefined,
      }}
      data-testid="editable-cell"
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          autoFocus
          className="absolute inset-0 w-full h-full text-center text-xs outline-none z-20 px-1"
          style={{
            background: '#fffde7',
            border: '2px solid #D4AF37',
            color: '#5a3a00',
            fontFamily: 'Inter, sans-serif',
          }}
        />
      ) : (
        <span className="relative text-center leading-tight" style={{ fontSize: '12px' }}>
          {value || (isPdfMode ? '' : <span style={{ color: 'rgba(150,140,120,0.4)', fontStyle: 'italic', fontSize: '11px' }}>{placeholder}</span>)}
          {isEdited && !isPdfMode && (
            <span
              className="absolute rounded-full"
              style={{
                top: '-3px', right: '-5px',
                width: '5px', height: '5px',
                background: '#D4AF37',
              }}
            />
          )}
        </span>
      )}
      {/* Hover edit hint */}
      {!isPdfMode && !isEditing && (
        <span
          className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center"
          style={{ background: 'rgba(212,175,55,0.08)' }}
        />
      )}
    </div>
  );
}
