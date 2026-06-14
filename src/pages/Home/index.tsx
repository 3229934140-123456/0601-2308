import StatsCards from './StatsCards';
import VillageMap from './VillageMap';
import TodoList from './TodoList';
import WarningList from './WarningList';
import RecentActivity from './RecentActivity';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <VillageMap />
        </div>
        <div>
          <TodoList />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WarningList />
        <RecentActivity />
      </div>
    </div>
  );
}
