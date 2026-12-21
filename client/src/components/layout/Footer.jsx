import { SITE_NAME } from '../../constants/brand';

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <div
        aria-hidden="true"
        className="h-[1.5px] w-full bg-gradient-to-r from-red-500/20 via-red-600 to-red-500/20"
      />
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm font-medium tracking-wide text-slate-300">
        &copy; 2026 {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
