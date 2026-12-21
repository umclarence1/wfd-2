import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/client';
import { usePackages } from '../../hooks/usePackages';
import { useCheckerPackages } from '../../hooks/useCheckerPackages';

const isCategorySellable = (packages, category) =>
  packages.some(
    (pkg) =>
      pkg.category === category &&
      pkg.isActive !== false &&
      pkg.adminPaused !== true &&
      pkg.isAvailable !== false
  );

export const isDataPlanAvailable = (plan, packages = []) => {
  if (plan.alwaysAvailable) return true;
  const categories = plan.availabilityCategories || (plan.category ? [plan.category] : []);
  if (!categories.length) return true;
  return categories.some((category) => isCategorySellable(packages, category));
};

export const DATA_PLANS = [
  { id: 'mtn', name: 'MTN', category: 'MTN', link: '/services/data/mtn', image: '/images/networks/mtn.jpg' },
  { id: 'mtn-express', name: 'MTN EXPRESS', category: 'MTN EXPRESS', link: '/services/data/mtn-express', image: '/images/networks/mtn-express.png' },
  { id: 'telecel', name: 'Telecel', category: 'Telecel', link: '/services/data/telecel', image: '/images/networks/telecel.jpg' },
  { id: 'airteltigo', name: 'AirtelTigo', category: 'AirtelTigo', link: '/services/data/airteltigo', image: '/images/networks/airteltigo.jpg' },
  { id: 'afa', name: 'MTN AFA', category: 'MTN AFA', link: '/services/afa', image: '/images/networks/afa.jpg' },
  {
    id: 'waec',
    name: 'Results Checkers',
    category: 'WAEC Checkers',
    link: '/services/checkers',
    image: '/images/networks/waec.jpg',
    availabilityCategories: ['BECE Checker', 'WASSCE Checker'],
  },
  {
    id: 'web-dev',
    name: 'Need a professional website for your business?',
    link: '/services/web-development',
    alwaysAvailable: true,
    isWebDev: true,
  },
];

const cardClass =
  'group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm ring-1 ring-black/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10';

function CardLabel({ name, hoverText = 'group-hover:text-blue-600', hoverBadge = 'group-hover:bg-blue-600' }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-3.5">
      <p className={`truncate text-sm font-semibold text-gray-900 transition-colors sm:text-base ${hoverText}`}>
        {name}
      </p>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all duration-300 group-hover:text-white ${hoverBadge}`}
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </div>
  );
}

function DataPlanCard({ plan, isAvailable, priority = false, outOfStockLabel = 'Unavailable' }) {
  if (plan.isWebDev) {
    return (
      <Link to={plan.link} className={cardClass}>
        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-110">
            <Globe className="h-7 w-7" />
          </span>
        </div>
        <CardLabel name="Web Design" hoverText="group-hover:text-rose-600" hoverBadge="group-hover:bg-rose-600" />
      </Link>
    );
  }

  const imageBlock = (
    <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
      <img
        src={plan.image}
        alt={plan.name}
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
          plan.id === 'waec' ? 'object-contain p-4' : 'object-cover'
        }`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  );

  if (!isAvailable) {
    return (
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
        <div className="relative opacity-60 grayscale">{imageBlock}</div>
        <div className="flex items-center justify-between gap-2 px-4 py-3.5">
          <p className="truncate text-sm font-semibold text-gray-500 sm:text-base">{plan.name}</p>
          <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600">
            {outOfStockLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <Link to={plan.link} className={cardClass}>
      {imageBlock}
      <CardLabel name={plan.name} />
    </Link>
  );
}

export default function DataPlanGrid({ plans = DATA_PLANS, title, subtitle, appendCard, hideUnavailable = true }) {
  const { data: packages = [], isFetched } = usePackages();
  const { data: checkerPackages = [], isFetched: checkersFetched } = useCheckerPackages();
  const { data: siteSettings } = useQuery({
    queryKey: ['settings'],
    queryFn: () => api.get('/public/settings').then((r) => r.data.settings),
    staleTime: 30_000,
    placeholderData: {},
  });

  const checkersSalesEnabled = siteSettings?.checkersSalesEnabled === true;

  const mergedPackages = useMemo(() => {
    const withoutCheckers = packages.filter((p) => p.serviceType !== 'result_checker');
    if (!checkersFetched) return withoutCheckers;
    return [...withoutCheckers, ...checkerPackages];
  }, [packages, checkerPackages, checkersFetched]);

  const packagesReady = isFetched && mergedPackages.length > 0;
  const checkersReady = checkersFetched || !plans.some((p) => p.id === 'waec');
  const stockReady = packagesReady && checkersReady;

  const isPlanAvailable = (plan) => {
    if (plan.id === 'waec' && !checkersSalesEnabled) return false;
    if (!stockReady) return plan.id !== 'waec';
    return isDataPlanAvailable(plan, mergedPackages);
  };

  const visiblePlans = plans.filter((plan) => {
    if (plan.alwaysAvailable || plan.isWebDev) return true;
    if (plan.id === 'waec' && !checkersSalesEnabled) return true;
    if (!hideUnavailable || !stockReady) return true;
    return isDataPlanAvailable(plan, mergedPackages);
  });

  return (
    <div>
      {title && (
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-gray-600">{subtitle}</p>}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {visiblePlans.map((plan, index) => (
          <DataPlanCard
            key={plan.id}
            plan={plan}
            isAvailable={isPlanAvailable(plan)}
            outOfStockLabel={plan.id === 'waec' ? 'Out of stock' : 'Unavailable'}
            priority={index < 4}
          />
        ))}
        {appendCard}
      </div>
    </div>
  );
}

export { DataPlanCard };
