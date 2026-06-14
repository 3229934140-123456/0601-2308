import { useState } from 'react';
import { X, Users, Home, MapPin, Heart } from 'lucide-react';
import { Farmer } from '@/types';
import { villages } from '@/data/villages';

interface FarmerDetailProps {
  farmer: Farmer;
  onClose: () => void;
}

const tabs = [
  { key: 'members', label: '家庭成员', icon: Users },
  { key: 'houses', label: '住房信息', icon: Home },
  { key: 'farmlands', label: '耕地信息', icon: MapPin },
  { key: 'assistances', label: '帮扶信息', icon: Heart },
];

export default function FarmerDetail({ farmer, onClose }: FarmerDetailProps) {
  const [activeTab, setActiveTab] = useState('members');
  const village = villages.find((v) => v.id === farmer.villageId);

  const typeColors: Record<string, string> = {
    '一般农户': 'bg-gray-100 text-gray-600',
    '低保户': 'bg-red-100 text-red-600',
    '五保户': 'bg-purple-100 text-purple-600',
    '脱贫户': 'bg-green-100 text-green-600',
    '监测户': 'bg-amber-100 text-amber-600',
    '种植大户': 'bg-blue-100 text-blue-600',
    '养殖大户': 'bg-teal-100 text-teal-600',
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-lg font-bold">
              {farmer.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{farmer.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-gray-500">{village?.name}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[farmer.householdType] || ''}`}>
                  {farmer.householdType}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="border-b border-gray-100 px-6">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'text-green-600 border-green-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'members' && (
            <div className="space-y-3">
              {farmer.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium ${
                    member.gender === '男' ? 'bg-blue-400' : 'bg-pink-400'
                  }`}>
                    {member.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800">{member.name}</span>
                      <span className="text-xs px-2 py-0.5 bg-white rounded-full text-gray-500">
                        {member.relation}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                      <span>{member.gender} · {member.age}岁</span>
                      <span>身份证: {member.idCard}</span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {member.phone}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'houses' && (
            <div className="space-y-3">
              {farmer.houses.length === 0 ? (
                <p className="text-center py-8 text-gray-400">暂无住房信息</p>
              ) : (
                farmer.houses.map((house) => (
                  <div
                    key={house.id}
                    className="p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-amber-100 rounded-lg">
                          <Home className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{house.address}</p>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {house.structure} · {house.buildYear}年建
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-800">{house.area}㎡</p>
                        <p className="text-xs text-gray-400">建筑面积</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'farmlands' && (
            <div className="space-y-3">
              {farmer.farmlands.length === 0 ? (
                <p className="text-center py-8 text-gray-400">暂无耕地信息</p>
              ) : (
                farmer.farmlands.map((farmland) => (
                  <div
                    key={farmland.id}
                    className="p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <MapPin className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{farmland.location}</p>
                          <p className="text-sm text-gray-500 mt-0.5">
                            {farmland.landType} · 承包至 {farmland.contractEnd}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-green-600">{farmland.area}亩</p>
                        <p className="text-xs text-gray-400">面积</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'assistances' && (
            <div className="space-y-3">
              {farmer.assistances.length === 0 ? (
                <p className="text-center py-8 text-gray-400">暂无帮扶信息</p>
              ) : (
                farmer.assistances.map((assistance) => (
                  <div
                    key={assistance.id}
                    className="p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-rose-100 rounded-lg">
                          <Heart className="w-5 h-5 text-rose-500" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{assistance.measures}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            帮扶责任人: {assistance.assistant}
                          </p>
                          <p className="text-sm text-gray-500">
                            开始时间: {assistance.startDate}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        assistance.status === '进行中'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {assistance.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            关闭
          </button>
          <button className="px-5 py-2.5 text-sm font-medium bg-green-600 text-white hover:bg-green-700 rounded-xl transition-colors shadow-sm">
            编辑信息
          </button>
        </div>
      </div>
    </div>
  );
}
