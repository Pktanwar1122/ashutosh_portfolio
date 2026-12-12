import { ImageResponse } from 'next/og';
import site from '@/content/site';

// branded share card for whatsapp / linkedin / x previews of the home page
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
        padding: '64px 72px',
        background: '#f4f3ef',
        color: '#141414',
        fontFamily: 'serif',
      }}
    >
      <div
        style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, letterSpacing: 2 }}
      >
        <span>{site.name.toUpperCase()}®</span>
        <span style={{ color: '#6b6862' }}>{site.location.toUpperCase()}</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 150,
          lineHeight: 0.95,
          letterSpacing: -6,
        }}
      >
        <span>Creative</span>
        <span>Director.</span>
      </div>
      <div style={{ display: 'flex', fontSize: 26, color: '#6b6862' }}>
        Brands · Campaigns · Culture — Est. {site.established}
      </div>
    </div>,
    size,
  );
}

export default OpengraphImage;
