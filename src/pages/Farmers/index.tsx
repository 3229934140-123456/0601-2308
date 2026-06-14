import { useState } from 'react';
import FilterBar from './FilterBar';
import FarmerList from './FarmerList';
import FarmerDetail from './FarmerDetail';
import { useFarmerStore } from '@/store/useFarmerStore';

export default function FarmersPage() {
  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(null);
  const { farmers } = useFarmerStore();

  const selectedFarmer = farmers.find((f) => f.id === selectedFarmerId);

  return (
    <div>
      <FilterBar />
      <FarmerList onSelectFarmer={setSelectedFarmerId} />

      {selectedFarmer && (
        <FarmerDetail
          farmer={selectedFarmer}
          onClose={() => setSelectedFarmerId(null)}
        />
      )}
    </div>
  );
}
