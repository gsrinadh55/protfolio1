import React from 'react';

interface TechDropItem {
  id: string;
  label: string;
  left: string;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  scale: number;
  hideOnMobile?: boolean;
  icon: React.ReactNode;
}

const ReactGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
  </svg>
);

const CodeBoxGlyph = ({ text }: { text: string }) => (
  <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-current/60 font-mono text-[9px] font-semibold leading-none">
    {text}
  </span>
);

const HexGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2.5 L20.2 7.25 L20.2 16.75 L12 21.5 L3.8 16.75 L3.8 7.25 Z" />
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);

const DbGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
    <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
  </svg>
);

const FlameGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3c2 3.5 5 5.5 5 10a5 5 0 1 1-10 0c0-2.5 1.4-4.2 2.5-5.5.2 1.8 1 2.7 1.8 3-.2-3 .1-5.5.7-7.5Z" />
  </svg>
);

const WaveGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M4 10c1.5-2.5 3.5-2.5 5 0s3.5 2.5 5 0 3.5-2.5 6 0" />
    <path d="M4 15c1.5-2.5 3.5-2.5 5 0s3.5 2.5 5 0 3.5-2.5 6 0" />
  </svg>
);

const LeafGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3c5 4 6.5 9.5 3 15-1.2 1.8-2.2 2.8-3 3-.8-.2-1.8-1.2-3-3C5.5 12.5 7 7 12 3Z" />
    <path d="M12 8v13" />
  </svg>
);

const BranchGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="7" cy="6" r="2.2" />
    <circle cx="7" cy="18" r="2.2" />
    <circle cx="17" cy="10" r="2.2" />
    <path d="M7 8.2v7.6M17 12.2c0 3-4 4-10 4" />
  </svg>
);

const BoltGlyph = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M13 2.5L5.5 13h5.5L10.5 21.5 18.5 11H13z" />
  </svg>
);

const DROP_ITEMS: TechDropItem[] = [
  { id: 'react', label: 'React', left: '6%', duration: '21s', delay: '-2s', sway: '18px', opacity: 0.24, scale: 1, icon: <ReactGlyph /> },
  { id: 'ts', label: 'TypeScript', left: '18%', duration: '25s', delay: '-11s', sway: '-14px', opacity: 0.2, scale: 0.92, icon: <CodeBoxGlyph text="TS" /> },
  { id: 'node', label: 'Node.js', left: '31%', duration: '19s', delay: '-6s', sway: '15px', opacity: 0.18, scale: 0.95, hideOnMobile: true, icon: <HexGlyph /> },
  { id: 'python', label: 'Python', left: '43%', duration: '24s', delay: '-15s', sway: '-18px', opacity: 0.22, scale: 0.9, icon: <CodeBoxGlyph text="Py" /> },
  { id: 'mongo', label: 'MongoDB', left: '54%', duration: '22s', delay: '-4s', sway: '12px', opacity: 0.19, scale: 0.96, hideOnMobile: true, icon: <LeafGlyph /> },
  { id: 'pg', label: 'PostgreSQL', left: '66%', duration: '27s', delay: '-18s', sway: '-16px', opacity: 0.18, scale: 0.92, icon: <DbGlyph /> },
  { id: 'tw', label: 'Tailwind', left: '76%', duration: '20s', delay: '-9s', sway: '20px', opacity: 0.2, scale: 0.94, hideOnMobile: true, icon: <WaveGlyph /> },
  { id: 'firebase', label: 'Firebase', left: '88%', duration: '23s', delay: '-13s', sway: '-15px', opacity: 0.22, scale: 0.96, icon: <FlameGlyph /> },
  { id: 'vite', label: 'Vite', left: '25%', duration: '26s', delay: '-20s', sway: '14px', opacity: 0.15, scale: 0.85, hideOnMobile: true, icon: <BoltGlyph /> },
  { id: 'git', label: 'Git', left: '60%', duration: '24s', delay: '-8s', sway: '-12px', opacity: 0.16, scale: 0.88, hideOnMobile: true, icon: <BranchGlyph /> },
  { id: 'n8n', label: 'n8n', left: '12%', duration: '28s', delay: '-16s', sway: '16px', opacity: 0.16, scale: 0.86, hideOnMobile: true, icon: <CodeBoxGlyph text="n8" /> },
  { id: 'express', label: 'Express', left: '83%', duration: '25s', delay: '-3s', sway: '-14px', opacity: 0.15, scale: 0.85, hideOnMobile: true, icon: <CodeBoxGlyph text="EX" /> },
];

export const FloatingTechBackground: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    aria-hidden="true"
  >
    {DROP_ITEMS.map((item) => (
      <div
        key={item.id}
        className={`animate-tech-drop absolute top-0 flex items-center gap-1.5 rounded-lg border border-[#e8a838]/20 bg-[#0d0e13]/55 px-2.5 py-1.5 text-[#f0d8a8] backdrop-blur-[2px] ${
          item.hideOnMobile ? 'hidden sm:flex' : 'flex'
        }`}
        style={
          {
            left: item.left,
            '--drop-duration': item.duration,
            '--drop-delay': item.delay,
            '--drop-sway': item.sway,
            '--drop-opacity': item.opacity,
            scale: String(item.scale),
          } as React.CSSProperties
        }
      >
        <span className="text-[#e8a838]">{item.icon}</span>
        <span className="font-mono text-[10px] tracking-wide whitespace-nowrap">
          {item.label}
        </span>
      </div>
    ))}
  </div>
);
