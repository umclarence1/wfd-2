import { Link, NavLink } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import { SITE_NAME, RESELLER_URL } from '../../constants/brand';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/order-history', label: 'Order History' },
  { to: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  const { data: settingsData } = useQuery({
    queryKey: ['settings'],
    queryFn: () => api.get('/public/settings').then((r) => r.data.settings),
    staleTime: 5 * 60 * 1000,
    placeholderData: {},
  });

  const settings = settingsData || {};
  const announcementText = String(settings?.announcementBanner?.text || '').trim();
  const announcementLink = String(settings?.announcementBanner?.link || '').trim();
  const showAnnouncement =
    Boolean(settings?.announcementBanner?.enabled) && Boolean(announcementText);
  const safeAnnouncementLink = /^https?:\/\//i.test(announcementLink)
    ? announcementLink
    : '';

  // Keep content padding aligned with the real (possibly taller) navbar height.
  useEffect(() => {
    const el = navRef.current;
    if (!el) return undefined;

    const update = () => {
      document.documentElement.style.setProperty('--app-nav-height', `${el.offsetHeight}px`);
    };

    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [showAnnouncement, open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={navRef}
      className="app-navbar fixed top-0 left-0 right-0 z-50 w-full pt-[env(safe-area-inset-top,0px)] transition-transform duration-200"
    >
      {showAnnouncement && (
        <p className="bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-4 py-1.5 text-center text-xs font-medium text-white">
          {safeAnnouncementLink ? (
            <a href={safeAnnouncementLink} className="hover:underline" rel="noopener noreferrer">
              {announcementText}
            </a>
          ) : (
            announcementText
          )}
        </p>
      )}

      <header
        className={`relative border-b border-white/60 bg-white/70 backdrop-blur-2xl transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]'
            : 'shadow-[0_8px_24px_-10px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="group flex items-center">
            <span className="text-base font-extrabold tracking-tight text-gray-900 transition-colors group-hover:text-red-600 sm:text-lg">
              {SITE_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-1.5 md:flex">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-red-50/90 text-red-600 shadow-[0_2px_8px_-2px_rgba(220,38,38,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-red-200/70'
                      : 'text-gray-700 hover:-translate-y-px hover:bg-white/80 hover:text-red-600 hover:shadow-sm'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <a
              href={RESELLER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 rounded-xl border border-white/80 bg-white/80 px-4 py-2 text-sm font-semibold text-gray-900 shadow-[0_4px_12px_-3px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-red-500/20 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-red-600 hover:shadow-[0_8px_18px_-4px_rgba(220,38,38,0.25)]"
            >
              Become a Reseller
            </a>
          </nav>

          <button
            type="button"
            className="rounded-xl border border-white/80 bg-white/75 p-2 text-gray-800 shadow-[0_4px_10px_-3px_rgba(15,23,42,0.15),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-gray-200/70 backdrop-blur transition-all hover:bg-white hover:text-red-600 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/60 bg-white/85 px-4 pb-4 pt-2 backdrop-blur-2xl md:hidden">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-red-50/90 text-red-600 ring-1 ring-red-200/70'
                      : 'text-gray-700 hover:bg-white/80 hover:text-red-600'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <a
              href={RESELLER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-red-600/20"
            >
              Become a Reseller
            </a>
          </div>
        )}

        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-gradient-to-r from-red-500/15 via-red-600 to-red-500/15"
        />
      </header>
    </div>
  );
}
