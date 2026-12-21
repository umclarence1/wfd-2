import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { WHATSAPP_GROUP_URL } from '../../constants/brand';

const SLIDES = [
  {
    image: '/images/hero/hero-1.jpg',
    position: 'center 30%',
    tag: 'Instant delivery',
    title: 'Data that keeps up with you',
    text: 'MTN, Telecel and AirtelTigo bundles delivered in seconds.',
    cta: { label: 'Buy data', to: '/services' },
  },
  {
    image: '/images/hero/hero-2.png',
    position: 'center 35%',
    tag: 'Best prices',
    title: 'Cheap bundles, big smiles',
    text: 'Spend less and stay connected with the people you love.',
    cta: { label: 'Buy MTN data', to: '/services/data/mtn' },
  },
  {
    image: '/images/hero/hero-3.png',
    position: 'center 30%',
    tag: 'No account needed',
    title: 'Pay and get it instantly',
    text: 'Pick a bundle, pay with Mobile Money and you are done.',
    cta: { label: 'Get started', to: '/services' },
  },
  {
    image: '/images/hero/hero-4.png',
    position: 'center 30%',
    tag: 'Track every order',
    title: 'Never run out of data',
    text: 'Check the live status of your orders any time.',
    cta: { label: 'Order history', to: '/order-history' },
  },
  {
    image: '/images/hero/hero-5.png',
    position: 'center 30%',
    tag: 'Friendly support',
    title: "We're here to help",
    text: 'Join our WhatsApp channel for deals, alerts and support news.',
    cta: { label: 'Join channel', href: WHATSAPP_GROUP_URL },
  },
];

const INTERVAL_MS = 5000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const count = SLIDES.length;

  const go = useCallback((next) => setIndex((next + count) % count), [count]);

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section
      className="group relative isolate overflow-hidden rounded-3xl bg-gray-900 shadow-xl shadow-blue-900/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
    >
      <div className="relative h-[300px] sm:h-[360px] lg:h-[420px]">
        {SLIDES.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                active ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
              aria-hidden={!active}
            >
              <img
                src={slide.image}
                alt=""
                className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                  active ? 'scale-105' : 'scale-100'
                }`}
                style={{ objectPosition: slide.position }}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:bg-gradient-to-r sm:from-black/75 sm:via-black/35 sm:to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 pb-12 sm:inset-y-0 sm:flex sm:max-w-lg sm:flex-col sm:justify-center sm:p-10">
                <div
                  className={`transition-all delay-200 duration-700 ease-out ${
                    active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur">
                    {slide.tag}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                    {slide.title}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-white/85 sm:text-base">{slide.text}</p>
                  {slide.cta.href ? (
                    <a
                      href={slide.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={active ? 0 : -1}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-lg transition-transform hover:scale-[1.03]"
                    >
                      {slide.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to={slide.cta.to}
                      tabIndex={active ? 0 : -1}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-lg transition-transform hover:scale-[1.03]"
                    >
                      {slide.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur transition-all hover:bg-white/30 group-hover:opacity-100 sm:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur transition-all hover:bg-white/30 group-hover:opacity-100 sm:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 sm:left-10 sm:translate-x-0">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
