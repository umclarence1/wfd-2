import { Link } from 'react-router-dom';
import { RESELLER_URL, SITE_NAME, WHATSAPP_GROUP_URL } from '../../constants/brand';

const links = [
  { to: '/services', label: 'Services' },
  { to: '/order-history', label: 'Order History' },
  { to: '/faq', label: 'FAQ' },
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-gray-900">{SITE_NAME}</p>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className="hover:text-gray-900">
              {label}
            </Link>
          ))}
          <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
            WhatsApp
          </a>
          <a href={RESELLER_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:text-blue-700">
            Become a Reseller
          </a>
        </nav>
      </div>
      <div className="border-t border-gray-100">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-400">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
