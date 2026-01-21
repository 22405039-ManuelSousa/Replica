'use client';

interface NotesPyramidProps {
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
}

export default function NotesPyramid({ notes }: NotesPyramidProps) {
  return (
    <div className="space-y-6">
      <h3 className="font-serif text-lg font-medium text-foreground mb-4">
        Fragrance Notes
      </h3>
      
      {/* Top Notes */}
      <div className="border-l-2 border-muted/30 pl-4">
        <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
          Top Notes
        </h4>
        <div className="flex flex-wrap gap-2">
          {notes.top.map((note, index) => (
            <span
              key={index}
              className="font-mono text-sm text-foreground bg-muted/10 px-2 py-1"
            >
              {note}
            </span>
          ))}
        </div>
      </div>

      {/* Heart Notes */}
      <div className="border-l-2 border-muted/30 pl-4">
        <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
          Heart Notes
        </h4>
        <div className="flex flex-wrap gap-2">
          {notes.heart.map((note, index) => (
            <span
              key={index}
              className="font-mono text-sm text-foreground bg-muted/10 px-2 py-1"
            >
              {note}
            </span>
          ))}
        </div>
      </div>

      {/* Base Notes */}
      <div className="border-l-2 border-muted/30 pl-4">
        <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
          Base Notes
        </h4>
        <div className="flex flex-wrap gap-2">
          {notes.base.map((note, index) => (
            <span
              key={index}
              className="font-mono text-sm text-foreground bg-muted/10 px-2 py-1"
            >
              {note}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}


