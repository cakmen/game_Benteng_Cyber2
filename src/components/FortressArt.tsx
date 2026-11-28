import React from 'react';
import {
  AlertTriangle,
  KeyRound,
  Lock,
  MailWarning,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  HardDrive,
  CheckCircle2,
} from 'lucide-react';
import type { AreaNumber, MaterialCard } from '../game/types';

export const HeroFortressIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 560 400"
      className="w-full h-auto max-w-[540px] select-none"
      role="img"
      aria-label="Ilustrasi Benteng Digital yang dilindungi perisai keamanan"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id="shieldDome" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="keepGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Soft Sky Background */}
      <rect x="16" y="16" width="528" height="368" rx="28" fill="url(#skyGrad)" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Subtle Grid Lines */}
      <g stroke="#bae6fd" strokeWidth="1" opacity="0.55">
        <line x1="16" y1="320" x2="544" y2="320" />
        <line x1="16" y1="260" x2="544" y2="260" />
        <line x1="120" y1="16" x2="120" y2="384" />
        <line x1="440" y1="16" x2="440" y2="384" />
      </g>

      {/* Deflected Symbolic Warning Clouds Outside the Shield */}
      <g opacity="0.88">
        <g transform="translate(52, 108)">
          <rect x="0" y="0" width="58" height="38" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
          <path d="M29 10 L39 27 L19 27 Z" fill="#ef4444" />
          <rect x="27.8" y="16" width="2.4" height="6" rx="1" fill="#ffffff" />
          <circle cx="29" cy="24.5" r="1.3" fill="#ffffff" />
        </g>
        <path d="M118 128 C134 128, 140 135, 145 144" fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="4 4" />

        <g transform="translate(450, 96)">
          <rect x="0" y="0" width="58" height="38" rx="10" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.5" />
          <circle cx="29" cy="19" r="9" fill="#f59e0b" />
          <rect x="27.8" y="13.5" width="2.4" height="6.5" rx="1" fill="#ffffff" />
          <circle cx="29" cy="22.8" r="1.3" fill="#ffffff" />
        </g>
        <path d="M442 116 C426 118, 419 126, 412 135" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* Ground Base */}
      <ellipse cx="280" cy="332" rx="196" ry="24" fill="#cbd5e1" opacity="0.55" />
      <rect x="92" y="314" width="376" height="20" rx="10" fill="#94a3b8" />

      {/* Protective Dome Shield */}
      <path
        d="M90 318 C90 135, 175 68, 280 68 C385 68, 470 135, 470 318"
        fill="url(#shieldDome)"
        stroke="#0284c7"
        strokeWidth="3"
        strokeDasharray="10 6"
        className="animate-shield-ring"
      />

      {/* Central Keep (Ruang Kendali) */}
      <g>
        <rect x="228" y="124" width="104" height="190" rx="8" fill="url(#keepGrad)" />
        <rect x="220" y="114" width="120" height="18" rx="4" fill="#1e3a8a" />
        {/* Battlements */}
        <rect x="224" y="102" width="18" height="14" rx="2" fill="#1e3a8a" />
        <rect x="254" y="102" width="18" height="14" rx="2" fill="#1e3a8a" />
        <rect x="288" y="102" width="18" height="14" rx="2" fill="#1e3a8a" />
        <rect x="318" y="102" width="18" height="14" rx="2" fill="#1e3a8a" />
        {/* Control Room Windows */}
        <rect x="248" y="148" width="64" height="28" rx="6" fill="#e0f2fe" />
        <rect x="255" y="155" width="22" height="14" rx="3" fill="#0284c7" />
        <rect x="283" y="155" width="22" height="14" rx="3" fill="#10b981" />
      </g>

      {/* Left Watchtower (Menara Pengawas) */}
      <g>
        <rect x="134" y="168" width="68" height="146" rx="6" fill="url(#wallGrad)" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M128 168 L168 134 L208 168 Z" fill="#0284c7" />
        <circle cx="168" cy="196" r="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        <circle cx="168" cy="196" r="5" fill="#0284c7" />
      </g>

      {/* Right Protection Wall Tower (Dinding Perlindungan) */}
      <g>
        <rect x="358" y="168" width="68" height="146" rx="6" fill="url(#wallGrad)" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M352 168 L392 134 L432 168 Z" fill="#059669" />
        <rect x="374" y="192" width="36" height="44" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <path d="M384 214 L390 220 L402 208" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Connecting Walls & Gerbang Pemeriksaan */}
      <rect x="198" y="218" width="164" height="96" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Gate Arch */}
      <path d="M244 314 L244 252 C244 232, 316 232, 316 252 L316 314 Z" fill="#0f172a" />
      <path d="M252 314 L252 255 C252 241, 308 241, 308 255 L308 314 Z" fill="#334155" />
      <line x1="280" y1="244" x2="280" y2="314" stroke="#64748b" strokeWidth="2" />

      {/* Central Floating Emblem Shield */}
      <g transform="translate(248, 34)">
        <g className="animate-shield-float">
          <path
            d="M32 0 L60 11 L60 32 C60 50 47 64 32 70 C17 64 4 50 4 32 L4 11 Z"
            fill="url(#badgeGrad)"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <path
            d="M21 34 L29 42 L44 25"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
};

interface DashboardFortressMapProps {
  completedAreas: Record<AreaNumber, boolean>;
  unlockedAreas: Record<AreaNumber, boolean>;
  onSelectArea: (area: AreaNumber) => void;
}

export const DashboardFortressMap: React.FC<DashboardFortressMapProps> = ({
  completedAreas,
  unlockedAreas,
  onSelectArea,
}) => {
  const nodes: Array<{
    area: AreaNumber;
    title: string;
    x: number;
    y: number;
  }> = [
    { area: 1, title: '1. Gerbang', x: 110, y: 176 },
    { area: 2, title: '2. Dinding', x: 245, y: 118 },
    { area: 3, title: '3. Menara', x: 390, y: 170 },
    { area: 4, title: '4. Kendali', x: 525, y: 108 },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Peta Benteng Digital</h2>
          <p className="text-sm text-slate-600">
            Pilih area yang tersedia secara berurutan untuk memperkuat seluruh bagian benteng.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            Selesai
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-sky-600" aria-hidden="true" />
            Tersedia
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-slate-400" aria-hidden="true" />
            Terkunci
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 640 245"
        className="w-full h-auto rounded-xl bg-slate-50 border border-slate-200"
        role="img"
        aria-label="Diagram alur empat area Benteng Cyber Guardian"
      >
        {/* Ground Line */}
        <path
          d="M36 214 L604 214"
          stroke="#cbd5e1"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Architectural Fortress Silhouettes for each area */}
        {/* 1. Gerbang Pemeriksaan */}
        <g fill="#e2e8f0">
          <rect x="68" y="138" width="84" height="76" rx="5" />
          <path d="M94 214 L94 176 C94 163, 126 163, 126 176 L126 214 Z" fill="#cbd5e1" />
          <rect x="64" y="128" width="18" height="12" rx="2" />
          <rect x="101" y="128" width="18" height="12" rx="2" />
          <rect x="138" y="128" width="18" height="12" rx="2" />
        </g>

        {/* 2. Dinding Perlindungan */}
        <g fill="#e2e8f0">
          <rect x="195" y="96" width="100" height="118" rx="6" />
          <rect x="192" y="84" width="20" height="14" rx="2" />
          <rect x="235" y="84" width="20" height="14" rx="2" />
          <rect x="278" y="84" width="20" height="14" rx="2" />
        </g>

        {/* 3. Menara Pengawas */}
        <g fill="#e2e8f0">
          <rect x="352" y="124" width="76" height="90" rx="5" />
          <path d="M344 124 L390 88 L436 124 Z" fill="#cbd5e1" />
        </g>

        {/* 4. Ruang Kendali */}
        <g fill="#dbeafe">
          <rect x="472" y="68" width="106" height="146" rx="8" />
          <rect x="468" y="54" width="22" height="16" rx="2" fill="#bfdbfe" />
          <rect x="514" y="54" width="22" height="16" rx="2" fill="#bfdbfe" />
          <rect x="560" y="54" width="22" height="16" rx="2" fill="#bfdbfe" />
        </g>

        {/* Connecting Path */}
        <path
          d="M110 176 L245 118 L390 170 L525 108"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeDasharray="8 6"
        />

        {/* Progress Fill Segments */}
        {completedAreas[1] && (
          <line x1="110" y1="176" x2="245" y2="118" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        )}
        {completedAreas[2] && (
          <line x1="245" y1="118" x2="390" y2="170" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        )}
        {completedAreas[3] && (
          <line x1="390" y1="170" x2="525" y2="108" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
        )}

        {nodes.map((node) => {
          const isDone = completedAreas[node.area];
          const isOpen = unlockedAreas[node.area];
          const fillColor = isDone ? '#059669' : isOpen ? '#0284c7' : '#cbd5e1';
          const ringColor = isDone ? '#a7f3d0' : isOpen ? '#bae6fd' : '#e2e8f0';

          return (
            <g
              key={node.area}
              transform={`translate(${node.x}, ${node.y})`}
              className={isOpen ? 'cursor-pointer' : 'cursor-not-allowed'}
              onClick={() => {
                if (isOpen) onSelectArea(node.area);
              }}
            >
              <circle r="28" fill={ringColor} />
              <circle r="21" fill={fillColor} stroke="#ffffff" strokeWidth="3" />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill={isOpen ? '#ffffff' : '#475569'}
                fontSize="14"
                fontWeight="700"
              >
                {isDone ? '✓' : node.area}
              </text>
              <rect
                x="-46"
                y="34"
                width="92"
                height="24"
                rx="6"
                fill="#ffffff"
                stroke="#cbd5e1"
                strokeWidth="1"
              />
              <text
                x="0"
                y="50"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="11.5"
                fontWeight="600"
              >
                {node.title}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const CyberGuardianBadge: React.FC<{ passed: boolean }> = ({ passed }) => {
  return (
    <svg
      viewBox="0 0 180 180"
      className="w-36 h-36 mx-auto select-none"
      role="img"
      aria-label="Lencana Cyber Guardian"
    >
      <defs>
        <linearGradient id="medalRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={passed ? '#0284c7' : '#475569'} />
          <stop offset="100%" stopColor={passed ? '#059669' : '#0284c7'} />
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r="80" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="3" />
      <circle cx="90" cy="90" r="68" fill="#ffffff" stroke={passed ? '#0284c7' : '#64748b'} strokeWidth="3" />
      <path
        d="M90 38 L126 52 L126 84 C126 110 109 129 90 138 C71 129 54 110 54 84 L54 52 Z"
        fill="url(#medalRibbon)"
      />
      <path
        d="M73 86 L85 98 L109 72"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const TopicIcon: React.FC<{ iconKey: MaterialCard['iconKey'] }> = ({ iconKey }) => {
  const common = 'w-5 h-5';
  switch (iconKey) {
    case 'phishing':
      return <MailWarning className={`${common} text-amber-600`} aria-hidden="true" />;
    case 'password':
      return <KeyRound className={`${common} text-sky-700`} aria-hidden="true" />;
    case 'untrusted':
      return <Smartphone className={`${common} text-rose-600`} aria-hidden="true" />;
    case 'update':
      return <RefreshCw className={`${common} text-emerald-700`} aria-hidden="true" />;
    case 'otp':
      return <AlertTriangle className={`${common} text-amber-600`} aria-hidden="true" />;
    case 'twofa':
      return <ShieldCheck className={`${common} text-sky-700`} aria-hidden="true" />;
    case 'access':
      return <Lock className={`${common} text-indigo-700`} aria-hidden="true" />;
    case 'backup':
      return <HardDrive className={`${common} text-emerald-700`} aria-hidden="true" />;
  }
};
