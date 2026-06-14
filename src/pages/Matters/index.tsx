import { useState } from 'react';
import MatterList from './MatterList';
import MatterDetail from './MatterDetail';
import MatterForm, { MatterFormData } from './MatterForm';
import { useMatterStore } from '@/store/useMatterStore';
import { generateId } from '@/utils';

export default function MattersPage() {
  const [selectedMatterId, setSelectedMatterId] = useState<string | null>(null);
  const { matters, isFormOpen, setIsFormOpen, addMatter } = useMatterStore();

  const selectedMatter = matters.find((m) => m.id === selectedMatterId);

  const handleFormSubmit = (data: MatterFormData) => {
    const newMatter = {
      id: generateId(),
      farmerId: '',
      farmerName: data.farmerName,
      villageId: data.villageId,
      type: data.type,
      title: data.title,
      status: '待受理' as const,
      applyDate: new Date().toISOString().split('T')[0],
      currentNode: 0,
      description: data.description,
      nodes: [
        { name: '提交申请', status: 'done' as const, date: new Date().toISOString().split('T')[0] },
        { name: '村委会审核', status: 'pending' as const },
        { name: '乡镇审批', status: 'pending' as const },
        { name: '办理完成', status: 'pending' as const },
      ],
    };
    addMatter(newMatter);
    setIsFormOpen(false);
  };

  return (
    <div>
      <MatterList
        onSelectMatter={setSelectedMatterId}
        onOpenForm={() => setIsFormOpen(true)}
      />

      {selectedMatter && (
        <MatterDetail
          matter={selectedMatter}
          onClose={() => setSelectedMatterId(null)}
        />
      )}

      {isFormOpen && (
        <MatterForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
}
