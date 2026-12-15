'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import s from '../admin.module.scss';

// Sections of the panel. `ready: false` shows as "coming soon" until the section is built.
const NAV = [
  { href: '/admin', label: 'داشبورد', ready: true },
  { href: '/admin/products', label: 'محصولات و کاتالوگ', ready: false },
  { href: '/admin/brands', label: 'برندها', ready: false },
  { href: '/admin/posts', label: 'اخبار و تحلیل', ready: false },
  { href: '/admin/requests', label: 'درخواست‌ها و مدارک', ready: false },
  { href: '/admin/settings', label: 'تنظیمات سایت', ready: false },
  { href: '/admin/admins', label: 'مدیران', ready: true },
];

type Item = (typeof NAV)[number];

function NavItem({ item, active }: { item: Item; active: boolean }) {
  if (!item.ready) {
    return (
      <span className={`${s.navLink} ${s.navSoon}`} aria-disabled="true">
        {item.label}
        <span className={s.soonTag}>به‌زودی</span>
      </span>
    );
  }
  return (
    <Link href={item.href} className={`${s.navLink} ${active ? s.navActive : ''}`} aria-current={active ? 'page' : undefined}>
      {item.label}
    </Link>
  );
}

// Desktop: a vertical list in the sidebar. Phones (<= 900px): one row you swipe sideways (Swiper).
// Both are rendered; CSS shows one of them.
export default function AdminNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));
  const activeIndex = Math.max(0, NAV.findIndex((item) => isActive(item.href)));

  return (
    <>
      <nav className={s.navDesktop} aria-label="بخش‌های پنل">
        {NAV.map((item) => (
          <NavItem key={item.href} item={item} active={isActive(item.href)} />
        ))}
      </nav>

      <nav className={s.navMobile} aria-label="بخش‌های پنل">
        <Swiper
          modules={[FreeMode]}
          freeMode
          slidesPerView="auto"
          spaceBetween={6}
          initialSlide={activeIndex}
          observer // it starts hidden on desktop: recalculate when it becomes visible
          observeParents
          className={s.navSwiper}
        >
          {NAV.map((item) => (
            <SwiperSlide key={item.href} className={s.navSlide}>
              <NavItem item={item} active={isActive(item.href)} />
            </SwiperSlide>
          ))}
        </Swiper>
      </nav>
    </>
  );
}
