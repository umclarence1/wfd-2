import DataPlanGrid, { DATA_PLANS } from '../components/services/DataPlanGrid';
import HeroSlider from '../components/home/HeroSlider';

const HOME_PLAN_IDS = ['mtn', 'mtn-express', 'telecel', 'airteltigo', 'afa', 'waec'];

const dataPlans = HOME_PLAN_IDS.map((id) => DATA_PLANS.find((p) => p.id === id)).filter(Boolean);

export default function HomePage() {
  return (
    <div className="px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <HeroSlider />
        <DataPlanGrid plans={dataPlans} />
      </div>
    </div>
  );
}
