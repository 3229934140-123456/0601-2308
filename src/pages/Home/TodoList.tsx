import { todos } from '@/data/notices';
import { Clock, ChevronRight } from 'lucide-react';
import { getPriorityText } from '@/utils';
import { useNavigate } from 'react-router-dom';

const priorityDotColors: Record<string, string> = {
  high: 'bg-red-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
};

const priorityBadgeColors: Record<string, string> = {
  high: 'bg-red-100 text-red-600',
  medium: 'bg-amber-100 text-amber-600',
  low: 'bg-green-100 text-green-600',
};

export default function TodoList() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-500" />
          待办事项
        </h3>
        <button
          onClick={() => navigate('/matters')}
          className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 transition-colors"
        >
          全部 <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {todos.slice(0, 5).map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-all group border border-transparent hover:border-gray-100"
            onClick={() => navigate('/matters')}
          >
            <div className={`w-2 h-2 rounded-full ${priorityDotColors[todo.priority] || 'bg-gray-400'}`}>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate group-hover:text-green-600 transition-colors">
                {todo.title}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                截止: {todo.deadline} · {todo.type}
              </p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${priorityBadgeColors[todo.priority] || 'bg-gray-100 text-gray-600'}`}>
              {getPriorityText(todo.priority)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-5 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">今日待办</span>
          <span className="font-semibold text-gray-800">{todos.length} 项</span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full w-2/5 bg-gradient-to-r from-green-400 to-green-500 rounded-full" />
          </div>
          <span className="text-xs text-gray-500">40%</span>
        </div>
      </div>
    </div>
  );
}
