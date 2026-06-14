import { useFarmerStore } from '@/store/useFarmerStore';
import { villages } from '@/data/villages';
import { Users, Home, MapPin, Heart } from 'lucide-react';

interface FarmerListProps {
  onSelectFarmer: (farmerId: string) => void;
}

const typeColors: Record<string, string> = {
  '一般农户': 'bg-gray-100 text-gray-600',
  '低保户': 'bg-red-100 text-red-600',
  '五保户': 'bg-purple-100 text-purple-600',
  '脱贫户': 'bg-green-100 text-green-600',
  '监测户': 'bg-amber-100 text-amber-600',
  '种植大户': 'bg-blue-100 text-blue-600',
  '养殖大户': 'bg-teal-100 text-teal-600',
};

export default function FarmerList({ onSelectFarmer }: FarmerListProps) {
  const { getFilteredFarmers } = useFarmerStore();
  const farmers = getFilteredFarmers();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">农户姓名</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">所在村组</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">家庭人口</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">住房面积</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">耕地面积</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">家庭类型</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">地址</th>
              <th className="text-left px-5 py-3.5 text-sm font-medium text-gray-600">操作</th>
            </tr>
          </thead>
          <tbody>
            {farmers.map((farmer) => {
              const village = villages.find((v) => v.id === farmer.villageId);
              const totalHouseArea = farmer.houses.reduce((sum, h) => sum + h.area, 0);
              const totalFarmland = farmer.farmlands.reduce((sum, f) => sum + f.area, 0);
              return (
                <tr
                  key={farmer.id}
                  className="border-b border-gray-50 hover:bg-green-50/30 transition-colors cursor-pointer group"
                  onClick={() => onSelectFarmer(farmer.id)}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-sm font-medium">
                        {farmer.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-800">{farmer.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{village?.name || '-'}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-gray-400" />
                      {farmer.memberCount} 人
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <Home className="w-4 h-4 text-gray-400" />
                      {totalHouseArea} ㎡
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {totalFarmland} 亩
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[farmer.householdType] || 'bg-gray-100 text-gray-600'}`}>
                      {farmer.householdType}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-500 max-w-40 truncate">{farmer.address}</td>
                  <td className="px-5 py-4">
                    <button className="text-sm text-green-600 hover:text-green-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      查看详情
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {farmers.length === 0 && (
        <div className="py-16 text-center">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无农户数据</p>
        </div>
      )}

      <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
        <p className="text-sm text-gray-500">共 {farmers.length} 户农户</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            上一页
          </button>
          <span className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg">1</span>
          <button className="px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            下一页
          </button>
        </div>
      </div>
    </div>
  );
}
