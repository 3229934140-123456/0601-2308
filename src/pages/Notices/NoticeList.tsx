import { useNoticeStore } from '@/store/useNoticeStore';
import { Search, Plus, Bell, Eye, Clock, User, Download } from 'lucide-react';
import { exportToCSV } from '@/utils';
import { useState } from 'react';

interface NoticeListProps {
  onOpenForm: () => void;
  onSelectNotice: (id: string) => void;
}

export default function NoticeList({ onOpenForm, onSelectNotice }: NoticeListProps) {
  const { notices, searchKeyword, setSearchKeyword, getFilteredNotices } = useNoticeStore();
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');

  const filteredNotices = getFilteredNotices().filter((n) => {
    if (activeTab === 'unread') return !n.isRead;
    return true;
  });

  const unreadCount = notices.filter((n) => !n.isRead).length;

  const handleExport = () => {
    const data = filteredNotices.map((n) => ({
      '标题': n.title,
      '发布人': n.publisher,
      '发布范围': n.scope,
      '发布日期': n.publishDate,
      '已读人数': n.readCount,
      '总人数': n.totalCount,
      '阅读率': `${((n.readCount / n.totalCount) * 100).toFixed(1)}%`,
    }));
    exportToCSV(data, '通知统计表');
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">通知总数</p>
              <p className="text-2xl font-bold text-gray-800">{notices.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-100 rounded-xl">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">未读通知</p>
              <p className="text-2xl font-bold text-amber-600">{unreadCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-xl">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">平均阅读率</p>
              <p className="text-2xl font-bold text-gray-800">
                {notices.length > 0
                  ? (
                      (notices.reduce((sum, n) => sum + (n.readCount / n.totalCount) * 100, 0) /
                        notices.length).toFixed(1)
                    ) + '%'
                  : '0%'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              全部通知
            </button>
            <button
              onClick={() => setActiveTab('unread')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                activeTab === 'unread'
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              未读
              {unreadCount > 0 && (
                <span className="bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          <div className="relative flex-1 min-w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索通知标题..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
            />
          </div>

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            导出统计
          </button>

          <button
            onClick={onOpenForm}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-sm hover:shadow-md"
          >
            <Plus className="w-4 h-4" />
            发布通知
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredNotices.map((notice) => (
          <div
            key={notice.id}
            onClick={() => onSelectNotice(notice.id)}
            className={`bg-white rounded-2xl p-6 shadow-sm border cursor-pointer transition-all hover:shadow-md ${
              notice.isRead ? 'border-gray-100' : 'border-green-200 bg-green-50/30'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  {!notice.isRead && (
                    <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></span>
                  )}
                  <h4 className={`font-semibold ${notice.isRead ? 'text-gray-700' : 'text-gray-900'}`}>
                    {notice.title}
                  </h4>
                </div>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 ml-5">
                  {notice.content}
                </p>
                <div className="flex items-center gap-5 mt-4 ml-5 text-sm">
                  <span className="text-gray-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {notice.publisher}
                  </span>
                  <span className="text-gray-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {notice.publishDate}
                  </span>
                  <span className="text-gray-400">{notice.scope}</span>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1.5 text-sm">
                  <Eye className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {notice.readCount}/{notice.totalCount}
                  </span>
                </div>
                <div className="mt-2 w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                    style={{ width: `${(notice.readCount / notice.totalCount) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {((notice.readCount / notice.totalCount) * 100).toFixed(0)}% 已读
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredNotices.length === 0 && (
        <div className="bg-white rounded-2xl p-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500">暂无通知</p>
        </div>
      )}
    </div>
  );
}
