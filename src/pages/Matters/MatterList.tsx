import { useMatterStore } from '@/store/useMatterStore';
import { villages } from '@/data/villages';
import { Search, Plus, Filter, Download } from 'lucide-react';
import { MatterType, MatterStatus } from '@/types';
import { exportToCSV } from '@/utils';

const types: (MatterType | '全部')[] = ['全部', '低保', '宅基地', '证明开具', '其他'];
const statuses: (MatterStatus | '全部')[] = ['全部', '待受理', '办理中', '已完成', '已驳回'];

const statusColors: Record<string, string> = {
  '待受理': 'bg-amber-100 text-amber-700 border-amber-200',
  '办理中': 'bg-blue-100 text-blue-700 border-blue-200',
  '已完成': 'bg-green-100 text-green-700 border-green-200',
  '已驳回': 'bg-red-100 text-red-700 border-red-200',
};

const typeColors: Record<string, string> = {
  '低保': 'bg-rose-50 text-rose-600',
  '宅基地': 'bg-amber-50 text-amber-600',
  '证明开具': 'bg-blue-50 text-blue-600',
  '其他': 'bg-gray-50 text-gray-600',
};

interface MatterListProps {
  onSelectMatter: (id: string) => void;
  onOpenForm: () => void;
}

export default function MatterList({ onSelectMatter, onOpenForm }: MatterListProps) {
  const {
    selectedType,
    setSelectedType,
    selectedStatus,
    setSelectedStatus,
    searchKeyword,
    setSearchKeyword,
    getFilteredMatters,
  } = useMatterStore();

  const matters = getFilteredMatters();

  const handleExport = () => {
    const data = matters.map((m) => ({
      '事项标题': m.title,
      '类型': m.type,
      '申请人': m.farmerName,
      '村组': villages.find((v) => v.id === m.villageId)?.name || '',
      '状态': m.status,
      '申请日期': m.applyDate,
      '当前节点': m.nodes[m.currentNode]?.name || '',
    }));
    exportToCSV(data, '事项统计表');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索事项标题或申请人..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as MatterType | '全部')}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer"
            >
              {types.map((t) => (
                <option key={t} value={t}>{t}类型</option>
              ))}
            </select>
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as MatterStatus | '全部')}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            导出统计
          </button>

          <button
            onClick={onOpenForm}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            登记事项
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {matters.map((matter) => {
          const village = villages.find((v) => v.id === matter.villageId);
          return (
            <div
              key={matter.id}
              onClick={() => onSelectMatter(matter.id)}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 cursor-pointer transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[matter.type] || ''}`}>
                  {matter.type}
                </span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${statusColors[matter.status] || ''}`}>
                  {matter.status}
                </span>
              </div>

              <h4 className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors line-clamp-1">
                {matter.title}
              </h4>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">{matter.description}</p>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-xs font-medium text-green-600">{matter.farmerName.charAt(0)}</span>
                    </div>
                    <span className="text-gray-600">{matter.farmerName}</span>
                  </div>
                  <span className="text-gray-400 text-xs">{matter.applyDate}</span>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                    <span>办理进度</span>
                    <span>{matter.currentNode + 1}/{matter.nodes.length}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${((matter.currentNode + 1) / matter.nodes.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs text-gray-400">
                {village?.name}
              </div>
            </div>
          );
        })}
      </div>

      {matters.length === 0 && (
        <div className="bg-white rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500">暂无匹配的事项</p>
        </div>
      )}
    </div>
  );
}
