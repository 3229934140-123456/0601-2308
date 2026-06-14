import { X, Eye, Clock, User, MapPin } from 'lucide-react';
import { Notice } from '@/types';

interface NoticeDetailProps {
  notice: Notice;
  onClose: () => void;
}

export default function NoticeDetail({ notice, onClose }: NoticeDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="text-xl font-semibold text-gray-800">{notice.title}</h3>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {notice.publisher}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {notice.publishDate}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {notice.scope}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="prose max-w-none text-gray-700">
            <p className="whitespace-pre-wrap leading-relaxed">{notice.content}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <h4 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              阅读情况
            </h4>
            <div className="bg-gray-50 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">已读 / 应读</span>
                <span className="text-sm font-medium text-gray-800">
                  {notice.readCount} / {notice.totalCount} 人
                </span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-700"
                  style={{ width: `${(notice.readCount / notice.totalCount) * 100}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">阅读率</span>
                <span className="text-sm font-semibold text-green-600">
                  {((notice.readCount / notice.totalCount) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            关闭
          </button>
          <button className="px-5 py-2.5 text-sm font-medium bg-green-600 text-white hover:bg-green-700 rounded-xl transition-colors shadow-sm">
            标记已读
          </button>
        </div>
      </div>
    </div>
  );
}
