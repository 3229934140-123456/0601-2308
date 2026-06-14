import { useIndustryStore } from '@/store/useIndustryStore';
import { villages } from '@/data/villages';
import { Search, Plus, Filter, Download, Sprout, Fish, Calendar, User } from 'lucide-react';
import { IndustryCategory } from '@/types';
import { exportToCSV } from '@/utils';

export default function IndustryList() {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedVillage,
    setSelectedVillage,
    searchKeyword,
    setSearchKeyword,
    getFilteredIndustries,
  } = useIndustryStore();

  const industries = getFilteredIndustries();

  const handleExport = () => {
    const data = industries.map((i) => ({
      '产业名称': i.name,
      '类别': i.category,
      '经营户': i.farmerName,
      '村组': villages.find((v) => v.id === i.villageId)?.name || '',
      '规模': `${i.scale} ${i.unit}`,
      '上市时间': i.marketTime,
    }));
    exportToCSV(data, '产业台账');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索产业名称或经营户..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as IndustryCategory | '全部')}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer"
            >
              <option value="全部">全部类别</option>
              <option value="种植">种植</option>
              <option value="养殖">养殖</option>
            </select>
          </div>

          <select
            value={selectedVillage}
            onChange={(e) => setSelectedVillage(e.target.value)}
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer"
          >
            <option value="">全部村组</option>
            {villages.map((v) => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            导出台账
          </button>

          <button className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm hover:shadow-md">
            <Plus className="w-4 h-4" />
            新增产业
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {industries.map((industry) => {
          const village = villages.find((v) => v.id === industry.villageId);
          const isPlanting = industry.category === '种植';
          return (
            <div
              key={industry.id}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${isPlanting ? 'bg-green-100' : 'bg-blue-100'}`}>
                  {isPlanting ? (
                    <Sprout className="w-6 h-6 text-green-600" />
                  ) : (
                    <Fish className="w-6 h-6 text-blue-600" />
                  )}
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  isPlanting ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {industry.category}
                </span>
              </div>

              <h4 className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors">
                {industry.name}
              </h4>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> 经营户
                  </span>
                  <span className="text-gray-700 font-medium">{industry.farmerName}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {isPlanting ? '种植面积' : '养殖规模'}
                  </span>
                  <span className="text-gray-700 font-medium">{industry.scale} {industry.unit}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> 上市时间
                  </span>
                  <span className="text-green-600 font-medium">{industry.marketTime}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">{village?.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {industries.length === 0 && (
        <div className="bg-white rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500">暂无匹配的产业数据</p>
        </div>
      )}
    </div>
  );
}
