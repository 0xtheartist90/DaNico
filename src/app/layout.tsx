import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import 'lenis/dist/lenis.css';

import '@/app/globals.css';
// loaded after globals so the DaNico system wins where the two overlap
import '@/app/danico.css';
import '@/app/embeds.css';

import SmoothScroll from '@/components/danico/SmoothScroll';

/* DaNico brand faces, as served on danicotoronto.com */
const display = localFont({
    src: './fonts/FreightDispBold.woff2',
    variable: '--font-dn-display',
    weight: '700',
    display: 'swap',
    fallback: ['Georgia', 'Times New Roman', 'serif']
});

const text = localFont({
    src: './fonts/Neutraface2Text-Book.woff2',
    variable: '--font-dn-text',
    weight: '400',
    display: 'swap',
    fallback: ['Futura', 'Century Gothic', 'Avenir Next', 'sans-serif']
});

const light = localFont({
    src: './fonts/Neutraface2Text-Light.woff2',
    variable: '--font-dn-light',
    weight: '300',
    display: 'swap',
    fallback: ['Futura', 'Century Gothic', 'Avenir Next', 'sans-serif']
});

const demi = localFont({
    src: './fonts/Neutraface2Text-Demi.woff2',
    variable: '--font-dn-demi',
    weight: '600',
    display: 'swap',
    fallback: ['Futura', 'Century Gothic', 'Avenir Next', 'sans-serif']
});

const title = 'DaNico | Michelin-Starred Italian in Little Italy, Toronto';
const description =
    'One Michelin Star, 2026 Michelin Guide Canada. Tasting menu or prix fixe at 440 College St. Book a table or plan a private event.';

export const metadata: Metadata = {
    metadataBase: new URL('https://book.danicotoronto.com'),
    title,
    description,
    alternates: { canonical: '/' },
    robots: { index: false, follow: true },
    icons: {
        icon: '/venues/danico/brand/icon.png',
        apple: '/venues/danico/brand/apple-icon.png'
    },
    openGraph: {
        title,
        description,
        url: 'https://book.danicotoronto.com',
        images: [
            {
                url: '/venues/danico/og/share.jpg',
                width: 1200,
                height: 630,
                alt: 'Three large backlit artworks above a green tufted banquette, tables set in grey linen with small roses'
            }
        ]
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/venues/danico/og/share.jpg'] }
};

export const viewport: Viewport = {
    themeColor: '#ffffff',
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover'
};

/* The damask behind the white grounds. Kept optional: if the file is removed
   the variable stays `none` and the page never requests a missing asset. */
const TEXTURE = 'images/bgfloral.jpg';
const texture = (() => {
    try {
        return fs.existsSync(path.join(process.cwd(), 'public', TEXTURE)) ? `url('/${TEXTURE}')` : null;
    } catch {
        return null;
    }
})();

const Layout = ({ children }: Readonly<{ children: ReactNode }>) => (
    // the font variables must sit on <html>: danico.css resolves them in :root
    <html
        lang='en-CA'
        className={`${display.variable} ${text.variable} ${light.variable} ${demi.variable}`}
        style={texture ? ({ '--dn-texture': texture } as React.CSSProperties) : undefined}>
        <body className='dn antialiased'>
            <SmoothScroll>{children}</SmoothScroll>
        </body>
    </html>
);

export default Layout;
