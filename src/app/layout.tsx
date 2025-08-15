import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieNotification } from '@/components/ui/CookieNotification';
import { Toaster } from 'react-hot-toast';
import NextTopLoader from 'nextjs-toploader';

import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://prolight.ru'),
  title: 'Просвет — ИИ для радиологии',
  description:
    'ИИ для анализа медицинских изображений. Модели основаны на 2,5 миллионах исследований, размеченных квалифицированными врачами.',
  keywords:
    'ИИ, радиология, медицинские изображения, анализ, диагностика, рентген, просвет',
  openGraph: {
    title: 'Просвет — ИИ для радиологии',
    description:
      'ИИ для анализа медицинских изображений. Модели основаны на 2,5 миллионах исследований, размеченных квалифицированными врачами.',
    type: 'website',
    url: 'https://prolight.ru',
    images: [
      {
        url: '/images/logo-full-prolight-black.png',
        width: 1200,
        height: 630,
        alt: 'Просвет - ИИ для анализа медицинских изображений',
      },
    ],
    locale: 'ru_RU',
  },
  authors: [{ name: 'ООО "Оксиджен Технолоджиес Рус"' }],
  icons: {
    icon: '/images/favicon_black.png',
    shortcut: '/images/favicon_black.png',
    apple: '/images/apple_touch_icon.png',
  },
};

export const viewport = 'width=device-width, initial-scale=1';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable}`}
      style={{ scrollBehavior: 'smooth', scrollPaddingTop: '110px' }}
    >
      <head>
        <meta name="format-detection" content="telephone=no" />
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
              ym(96931126, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true
              });
            `,
          }}
        />
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://mc.yandex.ru/watch/96931126"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </div>
        </noscript>
      </head>
      <body className={`${inter.className} bg-primary-bg antialiased`}>
        <NextTopLoader
          color="#0067ff"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #0067ff,0 0 5px #0067ff"
        />
        <Toaster position="bottom-right" reverseOrder={false} />
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieNotification />
      </body>
    </html>
  );
}
