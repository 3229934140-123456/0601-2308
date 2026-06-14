import { useState } from 'react';
import NoticeList from './NoticeList';
import NoticeDetail from './NoticeDetail';
import NoticeForm, { NoticeFormData } from './NoticeForm';
import { useNoticeStore } from '@/store/useNoticeStore';
import { generateId } from '@/utils';

export default function NoticesPage() {
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);
  const { notices, isFormOpen, setIsFormOpen, addNotice, markAsRead } = useNoticeStore();

  const selectedNotice = notices.find((n) => n.id === selectedNoticeId);

  const handleFormSubmit = (data: NoticeFormData) => {
    const newNotice = {
      id: generateId(),
      title: data.title,
      content: data.content,
      publishDate: new Date().toISOString().split('T')[0],
      publisher: '管理员',
      scope: data.scope,
      readCount: 0,
      totalCount: 258,
      isRead: false,
    };
    addNotice(newNotice);
    setIsFormOpen(false);
  };

  const handleSelectNotice = (id: string) => {
    setSelectedNoticeId(id);
    markAsRead(id);
  };

  return (
    <div>
      <NoticeList
        onOpenForm={() => setIsFormOpen(true)}
        onSelectNotice={handleSelectNotice}
      />

      {selectedNotice && (
        <NoticeDetail
          notice={selectedNotice}
          onClose={() => setSelectedNoticeId(null)}
        />
      )}

      {isFormOpen && (
        <NoticeForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
}
