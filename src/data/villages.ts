import { Village } from '@/types';

export const villages: Village[] = [
  {
    id: 'v1',
    name: '东河村',
    population: 1280,
    farmlandArea: 2350,
    farmerCount: 320,
    mapColor: '#2d8a4e',
    mapPath: 'M50,120 L120,80 L200,100 L250,160 L220,230 L150,260 L80,240 L40,180 Z',
  },
  {
    id: 'v2',
    name: '西平村',
    population: 956,
    farmlandArea: 1820,
    farmerCount: 245,
    mapColor: '#3da668',
    mapPath: 'M200,100 L300,70 L380,110 L400,180 L360,240 L280,250 L220,220 L200,160 Z',
  },
  {
    id: 'v3',
    name: '南山村',
    population: 1560,
    farmlandArea: 2980,
    farmerCount: 410,
    mapColor: '#4db87a',
    mapPath: 'M100,260 L200,250 L280,280 L320,340 L290,400 L180,410 L100,380 L70,320 Z',
  },
  {
    id: 'v4',
    name: '北岗村',
    population: 890,
    farmlandArea: 1650,
    farmerCount: 228,
    mapColor: '#6ac48f',
    mapPath: 'M300,250 L400,230 L460,280 L480,360 L440,410 L360,420 L310,380 L300,320 Z',
  },
  {
    id: 'v5',
    name: '中心村',
    population: 2100,
    farmlandArea: 3500,
    farmerCount: 560,
    mapColor: '#238044',
    mapPath: 'M200,280 L280,260 L340,300 L360,370 L320,420 L240,430 L190,390 L180,330 Z',
  },
  {
    id: 'v6',
    name: '永红村',
    population: 1120,
    farmlandArea: 2100,
    farmerCount: 290,
    mapColor: '#58b97e',
    mapPath: 'M380,100 L460,80 L510,130 L520,200 L480,260 L410,270 L370,230 L360,160 Z',
  },
];

export const getTotalStats = () => {
  const totalPopulation = villages.reduce((sum, v) => sum + v.population, 0);
  const totalFarmland = villages.reduce((sum, v) => sum + v.farmlandArea, 0);
  const totalFarmers = villages.reduce((sum, v) => sum + v.farmerCount, 0);
  return { totalPopulation, totalFarmland, totalFarmers };
};
