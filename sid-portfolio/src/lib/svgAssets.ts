import type { Project } from "../data/content";

export function projectCardSVG(p: Project): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#10151C"/>
      <stop offset="1" stop-color="#0A0E13"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <rect x="0" y="0" width="600" height="600" fill="none" stroke="${p.color}" stroke-opacity="0.35" stroke-width="2"/>
  <g opacity="0.18" stroke="${p.color}" stroke-width="1">
    ${Array.from({ length: 6 })
      .map((_, i) => `<line x1="0" y1="${i * 100 + 50}" x2="600" y2="${i * 100 + 50}"/>`)
      .join("")}
    ${Array.from({ length: 6 })
      .map((_, i) => `<line x1="${i * 100 + 50}" y1="0" x2="${i * 100 + 50}" y2="600"/>`)
      .join("")}
  </g>
  <circle cx="300" cy="220" r="70" fill="none" stroke="${p.color}" stroke-width="3"/>
  <circle cx="300" cy="220" r="8" fill="${p.color}"/>
  <text x="300" y="380" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="34" font-weight="700" fill="#ECEFF3">${escapeXML(p.name)}</text>
  <text x="300" y="415" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="15" fill="${p.color}">${escapeXML(p.metric)}</text>
</svg>`.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXML(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Abstract "ledger grid" texture used behind the liquid-distortion hero panel.
export function ledgerTextureSVG(): string {
  const blocks = Array.from({ length: 24 }).map((_, i) => {
    const x = (i % 6) * 100;
    const y = Math.floor(i / 6) * 100;
    const filled = i % 5 === 0;
    return `<rect x="${x + 6}" y="${y + 6}" width="88" height="88" rx="4" fill="${filled ? "#4CE0D2" : "#151B23"}" fill-opacity="${filled ? 0.9 : 1}" stroke="#232B36" stroke-width="1"/>`;
  }).join("");
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <rect width="600" height="400" fill="#0A0E13"/>
  ${blocks}
  <text x="300" y="200" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="20" fill="#ECEFF3" opacity="0.85">0x5F3A...C9E1</text>
</svg>`.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
