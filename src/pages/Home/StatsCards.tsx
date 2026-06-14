import { Users, Home, MapPin, ClipboardList } from 'lucide-react';
import { getTotalStats } from '@/data/villages';
import { useMatterStore } from '@/store/useMatterStore';

const stats = [
  {
    label: '总人口',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    iconBg: 'bg-blue-500',
  },
  {
    label: '农户数',
    icon: Home,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    iconBg: 'bg-green-500',
  },
  {
    label: '耕地面积(亩)',
    icon: MapPin,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-50',
    iconBg: 'bg-amber-500',
  },
  {
    label: '待办事项',
    icon: ClipboardList,
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
    iconBg: 'bg-rose-500',
  },
];

export default function StatsCards() {
  const { totalPopulation, totalFarmland, totalFarmers } = getTotalStats();
  const { matters } = useMatterStore();
  const pendingCount = matters.filter((m) => m.status === '待受理' || m.status === '办理中').length;

  const values = [totalPopulation, totalFarmers, totalFarmland, pendingCount];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-800 mt-2 group-hover:scale-105 transition-transform duration-300">
                {values[index].toLocaleString()}
              </p>
            </div>
            <div className={`${stat.iconBg} p-3 rounded-xl text-white shadow-lg`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${stat.color} rounded-full transition-all duration-700`}
              style={{ width: `${Math.min(100, (values[index] / (index === 0 ? 10000 : index === 1 ? 3000 : index === 2 ? 20000 : 20)) * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
