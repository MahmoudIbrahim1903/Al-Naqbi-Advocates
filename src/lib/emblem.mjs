// Scales-of-justice line emblem (used as fallback logo and favicon when no logo file exists).
export const scalesPaths = `
  <circle cx="32" cy="9" r="2.5"/>
  <path d="M32 12v40M14 18h36M24 55h16M27 52h10"/>
  <path d="M14 18 7 36M14 18l7 18M50 18l-7 18M50 18l7 18"/>
  <path d="M5 36h18a9 7 0 0 1-18 0zM41 36h18a9 7 0 0 1-18 0z"/>`;

export const emblemSvg = (size = 64, color = '#c9a24a', bg = null) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${
  bg ? `<rect width="64" height="64" rx="14" fill="${bg}"/>` : ''
}<g fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${bg ? 'transform="translate(6.4 6.4) scale(.8)"' : ''}>${scalesPaths}</g></svg>`;
