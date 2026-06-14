import { useState } from 'react';
import IndustryList from './IndustryList';
import IndustryStats from './IndustryStats';
import { BarChart3, List } from 'lucide-react';

export default function IndustryPage() {
  const [activeTab, setActiveTab] = useState<'list' | 'stats'>('list');

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 inline-flex">
        <button
          onClick={() => setActiveTab('list')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'list'
              ? 'bg-green-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <List className="w-4 h-4" />
          台账列表
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activeTab === 'stats'
              ? 'bg-green-600 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          统计分析
        </button>
      </div>

      {activeTab === 'list' && <IndustryList />}
      {activeTab === 'stats' && <IndustryStats />}
    </div>
  );
}
