import type { Metadata } from 'next';
import localFont from 'next/font/local';
import AdminToaster from './AdminToaster';
import './admin-globals.scss';

// The panel is its own root layout (Persian, right-to-left), separate from the [locale] site.
const peyda = localFont({
  src: [
    { path: '../../assets/fonts/PeydaFaNumWeb-Regular.woff', weight: '400', style: 'normal' },
    { path: '../../assets/fonts/PeydaFaNumWeb-Medium.woff', weight: '500', style: 'normal' },
    { path: '../../assets/fonts/PeydaFaNumWeb-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-admin',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'پنل مدیریت | نیل فراسوی پارس',
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable}>
      <body>
        {children}
        <AdminToaster />
      </body>
    </html>
  );
}
