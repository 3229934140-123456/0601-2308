import { warnings } from '@/data/notices';
import { AlertTriangle, AlertCircle, Info, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const iconMap = {
  danger: AlertTriangle,
  warning: AlertCircle,
  info: Info,
};

const colorMap = {
  danger: {
    bg: 'bg-red-50',
    border: 'border-red-100',
    icon: 'text-red-500',
    iconBg: 'bg-red-100',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    icon: 'text-amber-500',
    iconBg: 'bg-amber-100',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    icon: 'text-blue-500',
    iconBg: 'bg-blue-100',
  },
};

export default function WarningList() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          预警信息
        </h3>
        <button
          onClick={() => navigate('/matters')}
          className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 transition-colors"
        >
          全部 <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {warnings.map((warning) => {
          const colors = colorMap[warning.type];
          const Icon = iconMap[warning.type];
          return (
            <div
              key={warning.id}
              className={`p-4 rounded-xl ${colors.bg} ${colors.border} border cursor-pointer hover:shadow-md transition-all`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${colors.iconBg}`}>
                  <Icon className={`w-4 h-4 ${colors.icon}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{warning.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{warning.description}</p>
                  <p className="text-xs text-gray-400 mt-2">{warning.date}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
