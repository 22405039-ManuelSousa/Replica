'use client';

interface ProvenanceBoxProps {
  tagline: string;
  scentFamily: string;
}

export default function ProvenanceBox({ tagline, scentFamily }: ProvenanceBoxProps) {
  return (
    <div className="border border-muted/20 bg-background p-4 font-mono text-xs space-y-2">
      <div>
        <span className="text-muted uppercase tracking-wider">Tagline:</span>
        <p className="text-foreground mt-1">{tagline}</p>
      </div>
      <div>
        <span className="text-muted uppercase tracking-wider">Scent Family:</span>
        <p className="text-foreground mt-1">{scentFamily}</p>
      </div>
    </div>
  );
}


