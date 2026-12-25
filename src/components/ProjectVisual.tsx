import React, { useState } from 'react';
import { Code2, PhoneCall, ScanText, ShieldCheck, Layers } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectCaseStudy;
  aspectClass?: string;
  priority?: boolean;
}

const AiVoiceDiagram: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0c10] p-4 sm:p-8 flex flex-col justify-between">
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.14]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 1px 1px, #e8a838 1px, transparent 0)',
        backgroundSize: '24px 24px',
      }}
    />
    <div className="relative flex items-center justify-between text-xs font-mono text-[#a6a8b1] tracking-wide">
      <span>n8n Workflow</span>
      <span className="text-[#e8a838]">Voice Pipeline</span>
    </div>

    <svg
      viewBox="0 0 420 180"
      className="relative w-full h-auto my-auto"
      role="img"
      aria-label="Diagram showing lead trigger feeding n8n workflow, custom business script, and outbound AI voice call"
    >
      {/* Connectors */}
      <path d="M 96 90 L 138 90" stroke="#323644" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 218 90 L 260 90" stroke="#e8a838" strokeWidth="1.5" />
      <path d="M 304 90 L 340 52" stroke="#323644" strokeWidth="1.5" />
      <path d="M 304 90 L 340 128" stroke="#323644" strokeWidth="1.5" />

      {/* Node 1: Lead Number */}
      <rect x="14" y="60" width="82" height="60" rx="8" fill="#13151b" stroke="#2c303d" />
      <text x="55" y="86" textAnchor="middle" fill="#f1f0ec" fontSize="11" fontFamily="DM Sans, sans-serif" fontWeight="600">
        Lead Input
      </text>
      <text x="55" y="103" textAnchor="middle" fill="#787c88" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        Phone + Brief
      </text>

      {/* Node 2: n8n Engine */}
      <rect x="138" y="54" width="80" height="72" rx="8" fill="#1a1711" stroke="#e8a838" />
      <text x="178" y="86" textAnchor="middle" fill="#f8e2b0" fontSize="12" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600">
        n8n
      </text>
      <text x="178" y="103" textAnchor="middle" fill="#e8a838" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        Script Logic
      </text>

      {/* Node 3: Voice Dialer */}
      <rect x="260" y="64" width="44" height="52" rx="8" fill="#13151b" stroke="#e8a838" strokeOpacity="0.6" />
      <path
        d="M273 90 L277 82 L281 98 L285 78 L289 94 L293 90"
        fill="none"
        stroke="#e8a838"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Node 4: Outcomes */}
      <rect x="340" y="28" width="66" height="46" rx="6" fill="#13151b" stroke="#2c303d" />
      <text x="373" y="49" textAnchor="middle" fill="#f1f0ec" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">
        Live Call
      </text>
      <text x="373" y="63" textAnchor="middle" fill="#787c88" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        Custom Tone
      </text>

      <rect x="340" y="106" width="66" height="46" rx="6" fill="#13151b" stroke="#2c303d" />
      <text x="373" y="127" textAnchor="middle" fill="#f1f0ec" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">
        CRM Log
      </text>
      <text x="373" y="141" textAnchor="middle" fill="#787c88" fontSize="8" fontFamily="IBM Plex Mono, monospace">
        Follow-up
      </text>
    </svg>

    <div className="relative flex items-center justify-between text-[11px] text-[#787c88] border-t border-[#1e212a] pt-3">
      <span className="flex items-center gap-1.5">
        <PhoneCall className="h-3.5 w-3.5 text-[#e8a838]" />
        Automated Outbound Call
      </span>
      <span className="font-mono tabular-nums">24/7 Ready</span>
    </div>
  </div>
);

const PicToTextDiagram: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0c10] p-4 sm:p-8 flex flex-col justify-between">
    <div className="flex items-center justify-between text-xs font-mono text-[#a6a8b1] tracking-wide">
      <span>Shape-Aware OCR</span>
      <span className="text-[#e8a838]">Noise Filtered</span>
    </div>

    <svg
      viewBox="0 0 420 180"
      className="w-full h-auto my-auto"
      role="img"
      aria-label="Diagram comparing noisy scanned input against clean exact OCR output keeping only true geometric dots"
    >
      {/* Left panel: Scan Input */}
      <rect x="18" y="24" width="160" height="132" rx="10" fill="#12141a" stroke="#2a2d3a" />
      <text x="32" y="46" fill="#787c88" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        SOURCE SCAN
      </text>
      <line x1="32" y1="68" x2="148" y2="68" stroke="#f1f0ec" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="32" y1="90" x2="122" y2="90" stroke="#f1f0ec" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
      <line x1="32" y1="112" x2="140" y2="112" stroke="#f1f0ec" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
      {/* Noise speckles */}
      <circle cx="154" cy="56" r="1.8" fill="#787c88" opacity="0.7" />
      <circle cx="96" cy="79" r="1.5" fill="#787c88" opacity="0.6" />
      <circle cx="136" cy="94" r="1.9" fill="#787c88" opacity="0.7" />
      <circle cx="64" cy="128" r="1.6" fill="#787c88" opacity="0.65" />
      {/* True period shape */}
      <circle cx="152" cy="112" r="3.4" fill="#e8a838" />
      <rect x="143" y="103" width="18" height="18" rx="3" fill="none" stroke="#e8a838" strokeDasharray="3 2" strokeWidth="1" />

      {/* Arrow */}
      <path d="M 192 90 L 228 90" stroke="#e8a838" strokeWidth="1.5" />
      <path d="M 222 84 L 229 90 L 222 96" fill="none" stroke="#e8a838" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Right panel: Exact Output */}
      <rect x="242" y="24" width="160" height="132" rx="10" fill="#141310" stroke="#e8a838" strokeOpacity="0.6" />
      <text x="256" y="46" fill="#e8a838" fontSize="9" fontFamily="IBM Plex Mono, monospace">
        EXACT OUTPUT
      </text>
      <text x="256" y="76" fill="#f1f0ec" fontSize="13" fontFamily="IBM Plex Mono, monospace">
        Invoice Ref 402
      </text>
      <text x="256" y="100" fill="#f1f0ec" fontSize="13" fontFamily="IBM Plex Mono, monospace">
        Verified clean
      </text>
      <text x="256" y="124" fill="#f1f0ec" fontSize="13" fontFamily="IBM Plex Mono, monospace">
        true dots only<tspan fill="#e8a838">.</tspan>
      </text>
    </svg>

    <div className="flex items-center justify-between text-[11px] text-[#787c88] border-t border-[#1e212a] pt-3">
      <span className="flex items-center gap-1.5">
        <ScanText className="h-3.5 w-3.5 text-[#e8a838]" />
        Real Shapes Verified
      </span>
      <span className="font-mono">Zero Noise Dots</span>
    </div>
  </div>
);

const SkillKollabDiagram: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0c10] p-4 sm:p-8 flex flex-col justify-between">
    <div className="flex items-center justify-between text-xs font-mono text-[#a6a8b1] tracking-wide">
      <span>Pan-India Network</span>
      <span className="text-[#e8a838]">Hackathon Teams</span>
    </div>

    <svg
      viewBox="0 0 420 180"
      className="w-full h-auto my-auto"
      role="img"
      aria-label="Diagram illustrating students from different cities connecting into a shared SkillKollab hackathon workspace"
    >
      {/* Connection lines */}
      <path d="M 86 50 Q 170 50 210 90" fill="none" stroke="#323644" strokeWidth="1.5" />
      <path d="M 86 130 Q 170 130 210 90" fill="none" stroke="#323644" strokeWidth="1.5" />
      <path d="M 334 50 Q 250 50 210 90" fill="none" stroke="#e8a838" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M 334 130 Q 250 130 210 90" fill="none" stroke="#323644" strokeWidth="1.5" />

      {/* Center Hub */}
      <rect x="160" y="60" width="100" height="60" rx="10" fill="#181510" stroke="#e8a838" />
      <text x="210" y="88" textAnchor="middle" fill="#f8e2b0" fontSize="12" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600">
        SkillKollab
      </text>
      <text x="210" y="104" textAnchor="middle" fill="#a6a8b1" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
        AI + Live Editor
      </text>

      {/* Nodes */}
      {[
        { x: 20, y: 30, city: 'Hyderabad', role: 'Backend' },
        { x: 20, y: 110, city: 'Bengaluru', role: 'ML / AI' },
        { x: 314, y: 30, city: 'Pune', role: 'Frontend' },
        { x: 314, y: 110, city: 'Delhi NCR', role: 'Design' },
      ].map((n) => (
        <g key={n.city}>
          <rect x={n.x} y={n.y} width="86" height="40" rx="7" fill="#13151b" stroke="#2a2d3a" />
          <text x={n.x + 43} y={n.y + 18} textAnchor="middle" fill="#f1f0ec" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">
            {n.city}
          </text>
          <text x={n.x + 43} y={n.y + 31} textAnchor="middle" fill="#787c88" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            {n.role}
          </text>
        </g>
      ))}
    </svg>

    <div className="flex items-center justify-between text-[11px] text-[#787c88] border-t border-[#1e212a] pt-3">
      <span className="flex items-center gap-1.5">
        <Code2 className="h-3.5 w-3.5 text-[#e8a838]" />
        Team Matching & Live Code
      </span>
      <span className="font-mono">Planned AI Layer</span>
    </div>
  </div>
);

const FamilySafetyDiagram: React.FC = () => (
  <div className="relative h-full w-full overflow-hidden bg-[#0b0c10] p-4 sm:p-8 flex flex-col justify-between">
    <div className="flex items-center justify-between text-xs font-mono text-[#a6a8b1] tracking-wide">
      <span>Guardian Circle</span>
      <span className="text-[#e8a838]">Safety Architecture</span>
    </div>

    <svg
      viewBox="0 0 420 180"
      className="w-full h-auto my-auto"
      role="img"
      aria-label="Concentric guardian circle diagram representing Family Safety check-ins and rapid alert routing"
    >
      <circle cx="210" cy="90" r="72" fill="none" stroke="#1e212a" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="210" cy="90" r="48" fill="none" stroke="#2f3340" strokeWidth="1.5" />
      <circle cx="210" cy="90" r="24" fill="#1a1711" stroke="#e8a838" strokeWidth="1.5" />
      <path
        d="M210 79 L219 83 V91 C219 96 215 100 210 102 C205 100 201 96 201 91 V83 Z"
        fill="none"
        stroke="#e8a838"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Guardian labels */}
      {[
        { x: 108, y: 42, label: 'Check-In' },
        { x: 312, y: 42, label: 'Quick Alert' },
        { x: 108, y: 142, label: 'Trusted Circle' },
        { x: 312, y: 142, label: 'Route Context' },
      ].map((item) => (
        <g key={item.label}>
          <rect x={item.x - 46} y={item.y - 13} width="92" height="26" rx="6" fill="#13151b" stroke="#2c303d" />
          <text x={item.x} y={item.y + 4} textAnchor="middle" fill="#f1f0ec" fontSize="10" fontFamily="DM Sans, sans-serif">
            {item.label}
          </text>
        </g>
      ))}
    </svg>

    <div className="flex items-center justify-between text-[11px] text-[#787c88] border-t border-[#1e212a] pt-3">
      <span className="flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5 text-[#e8a838]" />
        One-Tap Family Coordination
      </span>
      <span className="font-mono">Mobile-First</span>
    </div>
  </div>
);

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  project,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [imgError, setImgError] = useState(false);

  if (project.visualType === 'diagram') {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#0b0c10]`}>
        {project.diagramKey === 'ai-voice-lead' && <AiVoiceDiagram />}
        {project.diagramKey === 'pic-to-text' && <PicToTextDiagram />}
        {project.diagramKey === 'skillkollab' && <SkillKollabDiagram />}
        {project.diagramKey === 'family-safety' && <FamilySafetyDiagram />}
      </div>
    );
  }

  if (imgError || !project.imageSrc) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#14161c] via-[#0e0f13] to-[#1b1710] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Layers className="h-8 w-8 text-[#e8a838] mb-3 opacity-80" />
        <p className="font-display text-lg font-semibold text-[#f1f0ec]">{project.title}</p>
        <p className="text-xs text-[#a6a8b1] mt-1">{project.engagement}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#0b0c10] relative`}>
      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
        <img
          src={project.imageSrc}
          alt={project.imageAlt ?? project.title}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover ${project.imageClassName ?? ''}`}
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/55 via-transparent to-transparent" />
    </div>
  );
};
