// app/layout.js
import '../styles/globals.css';
import { getSiteUrl } from '../lib/siteUrl';

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'LoveVerse ❤️ — Make someone feel loved',
    template: '%s · LoveVerse ❤️',
  },
  description:
    'Create a personalized, interactive page for your girlfriend, boyfriend, best friend, mom, dad, sister, brother, or anyone you love — in minutes.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'LoveVerse',
  },
  openGraph: {
    type: 'website',
    siteName: 'LoveVerse',
    title: 'LoveVerse ❤️ — Make someone feel loved',
    description: 'Create a personalized, interactive page for someone you love.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LoveVerse ❤️',
    description: 'Create a personalized, interactive page for someone you love.',
  },
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png',
  },
};

export const viewport = {
  themeColor: '#0B0B14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}

function RegisterServiceWorker() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/sw.js').catch(function(){});
            });
          }
        `,
      }}
    />
  );
}
