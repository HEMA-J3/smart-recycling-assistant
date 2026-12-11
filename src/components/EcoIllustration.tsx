import React from 'react';

export const EcoIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      role="img"
      aria-label="Circular waste intelligence workflow illustration"
    >
      <defs>
        <linearGradient id="ecoCardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="100%" stopColor="#041F17" />
        </linearGradient>
        <linearGradient id="ecoPulse" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="344" height="204" rx="20" fill="url(#ecoCardGrad)" stroke="#10b981" strokeOpacity="0.35" />

      {/* Circular flow ring */}
      <circle
        cx="180"
        cy="108"
        r="66"
        fill="none"
        stroke="#10b981"
        strokeOpacity="0.28"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      <circle cx="180" cy="108" r="44" fill="#063326" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Center leaf emblem */}
      <path
        d="M180 86 C195 86 202 98 198 112 C194 124 180 128 171 121 C164 114 166 95 180 86 Z"
        fill="url(#ecoPulse)"
      />
      <path d="M174 123 L188 100" stroke="#041F17" strokeWidth="2.5" strokeLinecap="round" />

      {/* 4 Workflow Nodes */}
      <g>
        <rect x="24" y="28" width="96" height="36" rx="10" fill="#041F17" stroke="#34d399" strokeOpacity="0.45" />
        <circle cx="40" cy="46" r="6" fill="#10b981" />
        <text x="53" y="44" fill="#ecfdf5" fontSize="9" fontWeight="700">1. CAPTURE</text>
        <text x="53" y="55" fill="#6ee7b7" fontSize="7.5">Camera / Upload</text>
      </g>

      <g>
        <rect x="240" y="28" width="96" height="36" rx="10" fill="#041F17" stroke="#34d399" strokeOpacity="0.45" />
        <circle cx="256" cy="46" r="6" fill="#34d399" />
        <text x="269" y="44" fill="#ecfdf5" fontSize="9" fontWeight="700">2. CLASSIFY</text>
        <text x="269" y="55" fill="#6ee7b7" fontSize="7.5">11 Waste Streams</text>
      </g>

      <g>
        <rect x="24" y="154" width="96" height="36" rx="10" fill="#041F17" stroke="#34d399" strokeOpacity="0.45" />
        <circle cx="40" cy="172" r="6" fill="#34d399" />
        <text x="53" y="170" fill="#ecfdf5" fontSize="9" fontWeight="700">4. VALUE</text>
        <text x="53" y="181" fill="#6ee7b7" fontSize="7.5">Circular Recovery</text>
      </g>

      <g>
        <rect x="240" y="154" width="96" height="36" rx="10" fill="#041F17" stroke="#34d399" strokeOpacity="0.45" />
        <circle cx="256" cy="172" r="6" fill="#10b981" />
        <text x="269" y="170" fill="#ecfdf5" fontSize="9" fontWeight="700">3. DISPOSE</text>
        <text x="269" y="181" fill="#6ee7b7" fontSize="7.5">Verified Centres</text>
      </g>
    </svg>
  );
};
