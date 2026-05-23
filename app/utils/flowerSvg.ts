export function flowerSvg(variant = 1) {
  const variants: Record<number, string> = {
    1: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        <g opacity="0.95">
          ${Array.from({ length: 8 }, (_, i) =>
            `<ellipse cx="0" cy="-42" rx="20" ry="38" transform="rotate(${i * 45})" fill="rgba(255,255,255,0.85)"/>`
          ).join('')}
        </g>
        <circle r="14" fill="#FFD66E"/>
        <circle r="7" fill="#FF9D3D"/>
      </g>
    </svg>`,
    2: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({ length: 12 }, (_, i) =>
          `<ellipse cx="0" cy="-40" rx="14" ry="32" transform="rotate(${i * 30})" fill="rgba(255,255,255,0.7)"/>`
        ).join('')}
        ${Array.from({ length: 6 }, (_, i) =>
          `<ellipse cx="0" cy="-25" rx="10" ry="20" transform="rotate(${i * 60})" fill="rgba(255,255,255,0.95)"/>`
        ).join('')}
        <circle r="10" fill="#FFB347"/>
      </g>
    </svg>`,
    3: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({ length: 5 }, (_, i) =>
          `<path d="M0,-50 Q-25,-30 -20,0 Q0,-10 20,0 Q25,-30 0,-50" transform="rotate(${i * 72})" fill="rgba(255,255,255,0.85)"/>`
        ).join('')}
        <circle r="12" fill="#FFD66E"/>
      </g>
    </svg>`,
    4: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({ length: 6 }, (_, i) =>
          `<g transform="rotate(${i * 60})"><circle cx="0" cy="-32" r="22" fill="rgba(255,255,255,0.8)"/></g>`
        ).join('')}
        <circle r="16" fill="rgba(255,255,255,0.95)"/>
        <circle r="8" fill="#FFC857"/>
      </g>
    </svg>`,
    5: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({ length: 8 }, (_, i) =>
          `<g transform="rotate(${i * 45})"><path d="M0,0 Q-15,-30 0,-50 Q15,-30 0,0" fill="rgba(255,255,255,0.8)"/></g>`
        ).join('')}
        ${Array.from({ length: 8 }, (_, i) =>
          `<g transform="rotate(${i * 45 + 22.5})"><path d="M0,0 Q-10,-20 0,-35 Q10,-20 0,0" fill="rgba(255,255,255,0.95)"/></g>`
        ).join('')}
        <circle r="8" fill="#FF9D3D"/>
      </g>
    </svg>`,
    6: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({ length: 16 }, (_, i) =>
          `<ellipse cx="0" cy="-38" rx="6" ry="28" transform="rotate(${i * 22.5})" fill="rgba(255,255,255,0.75)"/>`
        ).join('')}
        <circle r="14" fill="#FFD66E"/>
        <circle r="6" fill="#FF8347"/>
      </g>
    </svg>`
  }

  return variants[variant] || variants[1]
}
