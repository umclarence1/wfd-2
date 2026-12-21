import { Link, NavLink } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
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
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b bg-white/85 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl transition-shadow ${
        scrolled ? 'border-gray-200 shadow-sm' : 'border-transparent'
      }`}
    >
      {showAnnouncement && (
        <p className="bg-blue-600 px-4 py-1.5 text-center text-xs font-medium text-white">
          {safeAnnouncementLink ? (
            <a href={safeAnnouncementLink} className="hover:underline" rel="noopener noreferrer">
              {announcementText}
            </a>
          ) : (
            announcementText
          )}
        </p>
      )}

      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
              <Zap className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold tracking-tight text-gray-900 sm:text-base">
              {SITE_NAME}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <div className="flex items-center gap-0.5 rounded-full bg-gray-100 p-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
            <a
              href={RESELLER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              Become a Reseller
            </a>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-gray-100 px-4 pb-4 pt-2 lg:hidden">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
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
              className="mt-2 block rounded-lg bg-blue-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Become a Reseller
            </a>
          </div>
        )}
      </header>
    </div>
  );
}
