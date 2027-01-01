import { ImageResponse } from 'next/og';
import { SITE } from '../lib/site';

export const alt = `${SITE.name} | ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Generated social preview used by LinkedIn, X, WhatsApp, Slack, etc.
// To use a custom design instead, delete this file and add app/opengraph-image.png (1200x630).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: '#0F0F0F',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#9A91E9' }}>
          {SITE.url.replace(/^https?:\/\//, '')}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: '-2px' }}>{SITE.name}</div>
          <div style={{ fontSize: 44, color: '#FFFFFFB2', marginTop: 12 }}>
            {`${SITE.role} · Founder, HerDeen`}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 26, color: '#FFFFFF99' }}>
          {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map((s) => (
            <div
              key={s}
              style={{ display: 'flex', padding: '10px 22px', border: '1px solid #FFFFFF26', borderRadius: 999 }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
