/**
 * PhysicsVisual component — topic-specific SVG visuals for quiz questions.
 *
 * @param {string} visualType - motion | force | forces | energy | electricity | waves
 * @returns {string} HTML string for the visual area
 */
function renderPhysicsVisual(visualType) {
  const type = normalizeVisualType(visualType);
  const renderers = {
    motion: renderMotionVisual,
    forces: renderForceVisual,
    energy: renderEnergyVisual,
    electricity: renderElectricityVisual,
    waves: renderWavesVisual,
  };

  const render = renderers[type] || renderMotionVisual;
  return render();
}

function normalizeVisualType(visualType) {
  const aliases = {
    force: "forces",
    forces: "forces",
    motion: "motion",
    energy: "energy",
    electricity: "electricity",
    waves: "waves",
  };
  return aliases[visualType] || "motion";
}

/** Motion — ball moving left to right along a track */
function renderMotionVisual() {
  return `
    <div class="physics-visual physics-visual--motion" aria-hidden="true">
      <svg viewBox="0 0 280 90" class="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8"/>
        <line x1="20" y1="65" x2="260" y2="65" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
        <line x1="20" y1="65" x2="40" y2="65" stroke="#38bdf8" stroke-width="3" opacity="0.4"/>
        <line x1="240" y1="65" x2="260" y2="65" stroke="#38bdf8" stroke-width="3" opacity="0.4"/>
        <polygon points="255,65 245,60 245,70" fill="#38bdf8" opacity="0.5"/>
        <g class="pv-motion-ball">
          <circle r="10" fill="#38bdf8"/>
          <circle r="4" cx="-3" cy="-3" fill="rgba(255,255,255,0.35)"/>
        </g>
        <text x="140" y="22" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif">Motion</text>
      </svg>
    </div>
  `;
}

/** Force — box with arrows pushing it forward */
function renderForceVisual() {
  return `
    <div class="physics-visual physics-visual--forces" aria-hidden="true">
      <svg viewBox="0 0 280 90" class="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8"/>
        <line x1="20" y1="72" x2="260" y2="72" stroke="#475569" stroke-width="2"/>
        <rect class="pv-force-box" x="125" y="40" width="40" height="32" rx="4" fill="#a78bfa" stroke="#c4b5fd" stroke-width="1.5"/>
        <g class="pv-force-arrows">
          <line x1="35" y1="56" x2="118" y2="56" stroke="#f87171" stroke-width="4" stroke-linecap="round"/>
          <polygon points="118,56 106,50 106,62" fill="#f87171"/>
          <text x="76" y="48" text-anchor="middle" fill="#f87171" font-size="11" font-weight="bold" font-family="sans-serif">F</text>
        </g>
        <text x="140" y="22" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif">Force</text>
      </svg>
    </div>
  `;
}

/** Energy — ball rolling down a ramp */
function renderEnergyVisual() {
  return `
    <div class="physics-visual physics-visual--energy" aria-hidden="true">
      <svg viewBox="0 0 280 90" class="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8"/>
        <polygon points="55,72 235,72 235,32" fill="#334155" stroke="#475569" stroke-width="2"/>
        <line x1="55" y1="72" x2="260" y2="72" stroke="#475569" stroke-width="2"/>
        <g class="pv-energy-ball">
          <circle r="11" fill="#fbbf24"/>
          <circle r="4" cx="-3" cy="-3" fill="rgba(255,255,255,0.3)"/>
        </g>
        <text x="140" y="22" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif">Energy</text>
      </svg>
    </div>
  `;
}

/** Electricity — simple battery and wire circuit */
function renderElectricityVisual() {
  return `
    <div class="physics-visual physics-visual--electricity" aria-hidden="true">
      <svg viewBox="0 0 280 90" class="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8"/>
        <rect x="38" y="36" width="26" height="38" rx="3" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
        <line x1="51" y1="36" x2="51" y2="28" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
        <line x1="51" y1="74" x2="51" y2="82" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
        <text x="51" y="56" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="bold" font-family="sans-serif">+</text>
        <text x="51" y="69" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="bold" font-family="sans-serif">−</text>
        <path d="M 64 55 L 115 55 L 115 38 L 165 38 L 165 55 L 218 55" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="pv-bulb-glow" cx="190" cy="46" r="14" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <circle cx="190" cy="46" r="10" fill="#fbbf24"/>
        <line x1="185" y1="41" x2="195" y2="51" stroke="#0f172a" stroke-width="2"/>
        <line x1="195" y1="41" x2="185" y2="51" stroke="#0f172a" stroke-width="2"/>
        <g class="pv-electron pv-electron-1"><circle r="3" fill="#4ade80"/></g>
        <g class="pv-electron pv-electron-2"><circle r="3" fill="#4ade80"/></g>
        <text x="140" y="22" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif">Electricity</text>
      </svg>
    </div>
  `;
}

/** Waves — moving wave line */
function renderWavesVisual() {
  return `
    <div class="physics-visual physics-visual--waves" aria-hidden="true">
      <svg viewBox="0 0 280 90" class="physics-svg">
        <rect width="280" height="90" fill="#0f172a" rx="8"/>
        <line x1="20" y1="55" x2="260" y2="55" stroke="#334155" stroke-width="1" stroke-dasharray="5 4"/>
        <path class="pv-wave-line" d="M 0 55 C 20 30, 40 80, 60 55 S 100 30, 120 55 S 160 80, 180 55 S 220 30, 240 55 S 270 80, 300 55" fill="none" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>
        <text x="140" y="22" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif">Waves</text>
      </svg>
    </div>
  `;
}

function getTopicLabel(visualType) {
  const labels = {
    motion: "Motion",
    force: "Forces",
    forces: "Forces",
    energy: "Energy",
    electricity: "Electricity",
    waves: "Waves",
  };
  return labels[visualType] || visualType;
}
