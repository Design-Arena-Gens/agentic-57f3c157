// Browser-based SVG thumbnail generator (no canvas dependency)
export async function generateThumbnail(
  text: string,
  isSpace: boolean = false
): Promise<string> {
  // Create 9:16 SVG for YouTube Shorts
  const width = 1080;
  const height = 1920;

  // Generate SVG
  const gradientColors = isSpace
    ? { start: '#0a0e27', mid: '#1a1a4e', end: '#0a0e27' }
    : { start: '#1a1a2e', mid: '#16213e', end: '#0f3460' };

  const stars = isSpace
    ? Array.from({ length: 100 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2,
      }))
    : [];

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${gradientColors.start};stop-opacity:1" />
          <stop offset="50%" style="stop-color:${gradientColors.mid};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${gradientColors.end};stop-opacity:1" />
        </linearGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#bg)"/>

      ${stars.map(s => `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="white"/>`).join('')}

      <circle cx="${width / 2}" cy="${height / 3}" r="400" fill="rgba(255,255,255,0.05)"/>

      <text x="${width / 2}" y="${height / 2}" font-family="Arial, sans-serif" font-size="80" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">
        ${text.split(' ').map((word, i) => `<tspan x="${width / 2}" dy="${i === 0 ? 0 : 100}">${word}</tspan>`).join('')}
      </text>

      <text x="${width / 2}" y="${height - 150}" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="#00d4ff" text-anchor="middle">
        TECHSPACE AI
      </text>

      <line x1="${width / 2 - 200}" y1="${height - 100}" x2="${width / 2 + 200}" y2="${height - 100}" stroke="#00d4ff" stroke-width="4"/>
    </svg>
  `;

  return svg;
}
