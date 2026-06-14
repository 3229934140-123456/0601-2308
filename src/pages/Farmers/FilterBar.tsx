import { Search, Filter, Download } from 'lucide-react';
import { villages } from '@/data/villages';
import { useFarmerStore } from '@/store/useFarmerStore';
import { exportToCSV } from '@/utils';

export default function FilterBar() {
  const { searchKeyword, setSearchKeyword, selectedVillage, setSelectedVillage, getFilteredFarmers } = useFarmerStore();

  const handleExport = () => {
    const farmers = getFilteredFarmers();
    const data = farmers.map((f) => ({
      '姓名': f.name,
      '村组': villages.find((v) => v.id === f.villageId)?.name || '',
      '地址': f.address,
      '家庭类型': f.householdType,
      '人口数': f.memberCount,
    }));
    exportToCSV(data, '农户名册');
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索农户姓名..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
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
        </div>

        <select
          className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all cursor-pointer"
        >
          <option value="">全部类型</option>
          <option value="一般农户">一般农户</option>
          <option value="低保户">低保户</option>
          <option value="五保户">五保户</option>
          <option value="脱贫户">脱贫户</option>
          <option value="监测户">监测户</option>
          <option value="种植大户">种植大户</option>
          <option value="养殖大户">养殖大户</option>
        </select>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm hover:shadow-md"
        >
          <Download className="w-4 h-4" />
          导出名册
        </button>
      </div>
    </div>
  );
}
