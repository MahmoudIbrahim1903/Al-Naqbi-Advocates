import { site } from '../site.config.mjs';
import manifest from '../generated/images.json';

export const GET = () => {
  const icons = manifest.favicon === 'png'
    ? [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ]
    : [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }];
  return new Response(JSON.stringify({
    name: site.name.ar,
    short_name: site.shortName.ar,
    lang: 'ar', dir: 'rtl', start_url: '/', display: 'browser',
    background_color: '#070b14', theme_color: '#070b14', icons,
  }), { headers: { 'Content-Type': 'application/manifest+json' } });
};
