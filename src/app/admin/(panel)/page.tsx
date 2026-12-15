import { Suspense } from 'react';
import { requireAdmin } from '@/lib/server/auth';
import s from '../admin.module.scss';

// Sections that will open here one by one (see the sidebar)
const UPCOMING = [
  { title: 'محصولات و کاتالوگ', text: 'خودرو (داخلی، وارداتی، گذر موقت)، لپ‌تاپ و موبایل' },
  { title: 'اخبار و تحلیل', text: 'خبرها و تحلیل‌های بورس جهانی' },
  { title: 'درخواست‌ها و مدارک', text: 'پیام‌های فرم تماس و فایل‌های ارسالی' },
  { title: 'تنظیمات سایت', text: 'تلفن، ساعت کاری، آدرس و شبکه‌های اجتماعی' },
];

// Admin page pattern (Cache Components): the page itself is a static shell, and everything that
// reads the session or the database sits in an async component behind the page's own <Suspense>.
export default function DashboardPage() {
  return (
    <Suspense fallback={<p className={s.loading}>در حال بارگذاری…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  // Every page checks on its own: the layout's check does not protect the page.
  const admin = await requireAdmin();

  return (
    <>
      <h1 className={s.pageTitle}>سلام {admin.name}</h1>
      <p className={s.pageLead}>بخش‌های پنل به‌مرور اینجا اضافه می‌شوند.</p>
      <div className={s.cards}>
        {UPCOMING.map((c) => (
          <div key={c.title} className={s.card}>
            <span className={s.cardTitle}>{c.title}</span>
            <span className={s.cardText}>{c.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}
