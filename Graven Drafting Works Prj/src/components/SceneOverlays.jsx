export function BlueprintGrid() {
  return <div className="absolute inset-0 z-[1] pointer-events-none blueprint-grid opacity-10" />;
}

export function ReadabilityScrim() {
  return (
    <div
      className="absolute inset-0 z-[2] pointer-events-none backdrop-blur-sm"
      style={{
        WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 42%)',
        maskImage: 'linear-gradient(to top, black 0%, transparent 42%)',
      }}
    />
  );
}

const GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function GrainOverlay() {
  return (
    <div
      className="fixed inset-0 z-[3] pointer-events-none"
      style={{
        opacity: 0.05,
        mixBlendMode: 'overlay',
        backgroundImage: `url("${GRAIN_SVG}")`,
      }}
    />
  );
}
