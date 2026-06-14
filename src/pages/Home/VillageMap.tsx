import { useState } from 'react';
import { villages } from '@/data/villages';
import { MapPin, Users, Wheat, Home } from 'lucide-react';

export default function VillageMap() {
  const [hoveredVillage, setHoveredVillage] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-800">村组分布地图</h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-800"></div>
            <span className="text-gray-500">人口多</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <span className="text-gray-500">人口少</span>
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 h-80">
        <svg viewBox="0 0 550 450" className="w-full h-full">
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.15" />
            </filter>
          </defs>
          
          {villages.map((village) => (
            <g key={village.id}>
              <path
                d={village.mapPath}
                fill={village.mapColor}
                stroke={hoveredVillage === village.id ? '#166534' : '#ffffff'}
                strokeWidth={hoveredVillage === village.id ? 3 : 2}
                className="cursor-pointer transition-all duration-300 filter"
                style={{ filter: hoveredVillage === village.id ? 'url(#shadow)' : 'none' }}
                onMouseEnter={() => setHoveredVillage(village.id)}
                onMouseLeave={() => setHoveredVillage(null)}
              />
              <text
                x={getMapCenter(village.mapPath).x}
                y={getMapCenter(village.mapPath).y}
                textAnchor="middle"
                className="text-xs font-medium fill-white pointer-events-none"
                style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
              >
                {village.name}
              </text>
            </g>
          ))}
        </svg>

        {hoveredVillage && (
          <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-4 w-52 border border-gray-100 animate-fade-in">
            {(() => {
              const v = villages.find((vl) => vl.id === hoveredVillage);
              if (!v) return null;
              return (
                <>
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600" />
                    {v.name}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" /> 人口
                      </span>
                      <span className="font-medium text-gray-700">{v.population}人</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 flex items-center gap-1.5">
                        <Home className="w-3.5 h-3.5" /> 农户
                      </span>
                      <span className="font-medium text-gray-700">{v.farmerCount}户</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 flex items-center gap-1.5">
                        <Wheat className="w-3.5 h-3.5" /> 耕地
                      </span>
                      <span className="font-medium text-gray-700">{v.farmlandArea}亩</span>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100">
        {villages.slice(0, 3).map((v) => (
          <div
            key={v.id}
            className="text-center p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
            onMouseEnter={() => setHoveredVillage(v.id)}
            onMouseLeave={() => setHoveredVillage(null)}
          >
            <p className="text-sm text-gray-500">{v.name}</p>
            <p className="text-lg font-semibold text-gray-800 mt-1">{v.population}人</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function getMapCenter(path: string): { x: number; y: number } {
  const nums = path.match(/\d+/g)?.map(Number) || [];
  let sumX = 0, sumY = 0, count = 0;
  for (let i = 0; i < nums.length; i += 2) {
    sumX += nums[i];
    sumY += nums[i + 1];
    count++;
  }
  return { x: sumX / count, y: sumY / count };
}
