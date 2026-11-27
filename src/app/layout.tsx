import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const sans = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'PRIVÉ CLOSET | Presença VIP, Nightlife & Dia a Dia',
  description:
    'O closet secreto das presenças VIP. Peças exclusivas para camarotes, eventos e dia a dia com envio express.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body style={{ margin: 0, backgroundColor: '#060504', color: '#f5f5f4' }}>
        {children}
      </body>
    </html>
  );
}