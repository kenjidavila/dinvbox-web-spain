import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { Bodoni_Moda, Inter } from 'next/font/google';
import './globals.css';

/**
 * La serif de la leyenda: una didona de contraste alto, con astas macizas y
 * finos casi invisibles.
 *
 * Es la que mas se acerca a `Referencia de leyenda.png`. Se compararon cinco
 * candidatas rasterizadas a la misma altura de mayuscula que la referencia
 * —Playfair Display, Prata, DM Serif Display y Libre Bodoni ademas de esta— y
 * las otras cuatro tienen el trazo fino demasiado grueso: pierden justo el
 * contraste que da caracter a la referencia.
 *
 * `next/font` la sirve desde el propio dominio, asi que no hay que abrir el
 * `font-src` del CSP a Google.
 *
 * Lleva eje optico: a cuerpos grandes el navegador elige por su cuenta el
 * corte de titulo, con los finos mas finos. Es exactamente lo que hace falta
 * aqui y no hay que pedirlo.
 */
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-inter',
});

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['700'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-display-loaded',
});

const SITE_TITLE = 'Dinvbox United Kingdom';
const SITE_DESCRIPTION =
  'Stop waiting: issue, receive, record. Close the month without spreadsheets.';

export const metadata: Metadata = {
  metadataBase: new URL('https://dinvbox.co.uk'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Dinvbox',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://dinvbox.co.uk',
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
  alternates: { canonical: 'https://dinvbox.co.uk' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#081835',
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Leer una cabecera de la peticion obliga a render dinamico, y ese es
  // justamente el objetivo: sin el, Next serviria un HTML prerenderizado en
  // build cuyos <script> no llevarian el nonce de ESTA peticion, y el CSP con
  // 'strict-dynamic' los bloquearia. Solo se vuelve dinamico el HTML —
  // minusculo—; el JS, el CSS y las imagenes siguen siendo estaticos y
  // cacheables en el CDN.
  await headers();

  return (
    <html lang="en-GB" className={`${bodoni.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
