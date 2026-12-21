import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { RESELLER_URL, SITE_NAME, WHATSAPP_GROUP_URL } from '../../constants/brand';

const columns = [
  {
    title: 'Services',
    links: [
      { to: '/services/data/mtn', label: 'MTN Data' },
      { to: '/services/data/telecel', label: 'Telecel Data' },
      { to: '/services/data/airteltigo', label: 'AirtelTigo Data' },
      { to: '/services/afa', label: 'MTN AFA' },
    ],
  },
  {
    title: 'Support',
    links: [
      { to: '/order-history', label: 'Order History' },
      { to: '/faq', label: 'FAQ' },
      { href: WHATSAPP_GROUP_URL, label: 'WhatsApp Channel' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/terms', label: 'Terms' },
      { to: '/privacy', label: 'Privacy' },
    ],
  },
];

const linkClass = 'text-sm text-gray-600 transition-colors hover:text-red-600';

export default function Footer() {
  return (
    <footer className="relative mt-auto bg-white/80 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="h-[1.5px] w-full bg-gradient-to-r from-red-500/15 via-red-600 to-red-500/15"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="text-lg font-extrabold tracking-tight text-gray-900">{SITE_NAME}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
            Affordable data bundles for MTN, Telecel and AirtelTigo, delivered fast.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              Join channel
            </a>
            <a
              href={RESELLER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-red-500/10 transition-all hover:-translate-y-0.5 hover:text-red-600"
            >
              Become a Reseller
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-900">{col.title}</p>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 pr-24 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pr-24">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Fast, secure payments via Paystack.</p>
        </div>
      </div>
    </footer>
  );
}
