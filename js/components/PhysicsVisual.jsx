/**
 * PhysicsVisual.jsx — React version of the physics topic visual component.
 *
 * Note: The live PhysicsQuest app uses vanilla JS (PhysicsVisual.js).
 * Use this file if you migrate the project to React.
 */
import React from "react";

const VISUAL_LABELS = {
  motion: "Motion",
  force: "Force",
  forces: "Force",
  energy: "Energy",
  electricity: "Electricity",
  waves: "Waves",
};

function normalizeVisualType(visualType) {
  if (visualType === "force" || visualType === "forces") return "forces";
  return visualType || "motion";
}

function MotionVisual() {
  return (
    <div className="physics-visual physics-visual--motion" aria-hidden="true">
      <svg viewBox="0 0 280 90" className="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8" />
        <line x1="20" y1="65" x2="260" y2="65" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
        <g className="pv-motion-ball">
          <circle r="10" fill="#38bdf8" />
        </g>
        <text x="140" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
          Motion
        </text>
      </svg>
    </div>
  );
}

function ForceVisual() {
  return (
    <div className="physics-visual physics-visual--forces" aria-hidden="true">
      <svg viewBox="0 0 280 90" className="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8" />
        <line x1="20" y1="72" x2="260" y2="72" stroke="#475569" strokeWidth="2" />
        <rect className="pv-force-box" x="125" y="40" width="40" height="32" rx="4" fill="#a78bfa" />
        <g className="pv-force-arrows">
          <line x1="35" y1="56" x2="118" y2="56" stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
          <polygon points="118,56 106,50 106,62" fill="#f87171" />
        </g>
        <text x="140" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
          Force
        </text>
      </svg>
    </div>
  );
}

function EnergyVisual() {
  return (
    <div className="physics-visual physics-visual--energy" aria-hidden="true">
      <svg viewBox="0 0 280 90" className="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8" />
        <polygon points="55,72 235,72 235,32" fill="#334155" stroke="#475569" strokeWidth="2" />
        <g className="pv-energy-ball">
          <circle r="11" fill="#fbbf24" />
        </g>
        <text x="140" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
          Energy
        </text>
      </svg>
    </div>
  );
}

function ElectricityVisual() {
  return (
    <div className="physics-visual physics-visual--electricity" aria-hidden="true">
      <svg viewBox="0 0 280 90" className="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8" />
        <rect x="38" y="36" width="26" height="38" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <path
          d="M 64 55 L 115 55 L 115 38 L 165 38 L 165 55 L 218 55"
          fill="none"
          stroke="#475569"
          strokeWidth="3"
        />
        <circle cx="190" cy="46" r="10" fill="#fbbf24" className="pv-bulb-glow" />
        <g className="pv-electron pv-electron-1">
          <circle r="3" fill="#4ade80" />
        </g>
        <text x="140" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
          Electricity
        </text>
      </svg>
    </div>
  );
}

function WavesVisual() {
  return (
    <div className="physics-visual physics-visual--waves" aria-hidden="true">
      <svg viewBox="0 0 280 90" className="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8" />
        <line x1="20" y1="55" x2="260" y2="55" stroke="#334155" strokeWidth="1" strokeDasharray="5 4" />
        <path
          className="pv-wave-line"
          d="M 0 55 C 20 30, 40 80, 60 55 S 100 30, 120 55 S 160 80, 180 55 S 220 30, 240 55 S 270 80, 300 55"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <text x="140" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">
          Waves
        </text>
      </svg>
    </div>
  );
}

const VISUAL_COMPONENTS = {
  motion: MotionVisual,
  forces: ForceVisual,
  energy: EnergyVisual,
  electricity: ElectricityVisual,
  waves: WavesVisual,
};

export default function PhysicsVisual({ visualType }) {
  const type = normalizeVisualType(visualType);
  const Component = VISUAL_COMPONENTS[type] || MotionVisual;
  return <Component />;
}

export { VISUAL_LABELS, normalizeVisualType };
