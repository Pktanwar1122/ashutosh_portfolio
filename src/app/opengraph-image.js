import { ImageResponse } from 'next/og';
import site from '@/content/site';

// branded share card for whatsapp / linkedin / x previews
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 64px',
        background: '#111111',
        color: '#ecebe8',
        fontFamily: 'sans-serif',
        textTransform: 'uppercase',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24 }}>
        <span>{site.shortName}</span>
        <span>Works · About · Contact</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          fontSize: 54,
          lineHeight: 1.15,
          letterSpacing: -2,
        }}
      >
        <span style={{ color: '#9e9eff', marginRight: 16 }}>{site.statement.lead}</span>
        <span>is a creative director working across brands, campaigns and culture.</span>
      </div>
      <div style={{ display: 'flex', fontSize: 22, color: '#9a9893' }}>
        ©{new Date().getFullYear()} {site.name} — {site.location}
      </div>
    </div>,
    size,
  );
}

export default OpengraphImage;
