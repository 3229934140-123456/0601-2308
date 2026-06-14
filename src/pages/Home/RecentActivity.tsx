import { activities } from '@/data/notices';
import { Calendar, Users, BookOpen, Wrench, ClipboardCheck } from 'lucide-react';

const typeIconMap: Record<string, typeof Calendar> = {
  调研: Users,
  活动: Users,
  工作: ClipboardCheck,
  培训: BookOpen,
  会议: Wrench,
};

const typeColorMap: Record<string, string> = {
  调研: 'bg-purple-100 text-purple-600',
  活动: 'bg-green-100 text-green-600',
  工作: 'bg-blue-100 text-blue-600',
  培训: 'bg-amber-100 text-amber-600',
  会议: 'bg-gray-100 text-gray-600',
};

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-green-500" />
          近期活动
        </h3>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gray-200"></div>
        
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = typeIconMap[activity.type] || Calendar;
            const colorClass = typeColorMap[activity.type] || 'bg-gray-100 text-gray-600';
            return (
              <div key={activity.id} className="flex items-start gap-4 relative">
                <div className={`relative z-10 p-2 rounded-lg ${colorClass} bg-opacity-20`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm font-medium text-gray-700 hover:text-green-600 cursor-pointer transition-colors">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.date}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-md ${colorClass}`}>
                  {activity.type}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
