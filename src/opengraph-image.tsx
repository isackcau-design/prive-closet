import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'PRIVÉ CLOSET — Presença VIP & Moda Exclusiva';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#060504',
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(212, 175, 55, 0.28) 0%, rgba(6, 5, 4, 1) 72%)',
          border: '2px solid rgba(212, 175, 55, 0.45)',
        }}
      >
        <div
          style={{
            display: 'flex',
            padding: '10px 28px',
            borderRadius: '999px',
            border: '1px solid rgba(230, 194, 83, 0.5)',
            backgroundColor: 'rgba(212, 175, 55, 0.12)',
            color: '#f5d061',
            fontSize: 20,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            marginBottom: 32,
          }}
        >
          DROP 01 • ACESSO VIP LIBERADO
        </div>

        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: '#fff3b0',
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          PRIVÉ CLOSET
        </div>

        <div
          style={{
            fontSize: 30,
            color: '#d6d3d1',
            letterSpacing: '0.12em',
          }}
        >
          Nightlife & Dia a Dia • Envio Express
        </div>
      </div>
    ),
    { ...size }
  );
}