import { X, User, Calendar, FileText, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Matter } from '@/types';
import { villages } from '@/data/villages';

interface MatterDetailProps {
  matter: Matter;
  onClose: () => void;
}

export default function MatterDetail({ matter, onClose }: MatterDetailProps) {
  const village = villages.find((v) => v.id === matter.villageId);

  const statusColors: Record<string, string> = {
    '待受理': 'bg-amber-100 text-amber-700',
    '办理中': 'bg-blue-100 text-blue-700',
    '已完成': 'bg-green-100 text-green-700',
    '已驳回': 'bg-red-100 text-red-700',
  };

  const getNodeIcon = (status: string) => {
    if (status === 'done') return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    if (status === 'active') return <Clock className="w-5 h-5 text-blue-500 animate-pulse" />;
    return <Circle className="w-5 h-5 text-gray-300" />;
  };

  const getNodeLineClass = (status: string) => {
    if (status === 'done') return 'bg-green-400';
    return 'bg-gray-200';
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-800">{matter.title}</h3>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[matter.status] || ''}`}>
                {matter.status}
              </span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {matter.farmerName}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {matter.applyDate}
              </span>
              <span>{village?.name}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              事项说明
            </h4>
            <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
              {matter.description}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              办理进度
            </h4>
            <div className="relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-200"></div>
              
              <div className="space-y-6">
                {matter.nodes.map((node, index) => (
                  <div key={index} className="flex items-start gap-4 relative">
                    <div className="relative z-10 bg-white">
                      {getNodeIcon(node.status)}
                    </div>
                    <div className="flex-1 pt-0.5">
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium ${
                          node.status === 'done' || node.status === 'active'
                            ? 'text-gray-800'
                            : 'text-gray-400'
                        }`}>
                          {node.name}
                        </p>
                        {node.date && (
                          <span className="text-xs text-gray-400">{node.date}</span>
                        )}
                      </div>
                      {node.remark && (
                        <p className="text-xs text-gray-500 mt-1 bg-gray-50 rounded-lg p-2">
                          {node.remark}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            关闭
          </button>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors border border-red-200">
              驳回
            </button>
            <button className="px-5 py-2.5 text-sm font-medium bg-green-600 text-white hover:bg-green-700 rounded-xl transition-colors shadow-sm">
              推进办理
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
