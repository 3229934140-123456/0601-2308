import { NavLink } from 'react-router-dom';
import {
  Home,
  Users,
  FileText,
  Sprout,
  Bell,
  Leaf,
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: Home, label: '首页地图' },
  { path: '/farmers', icon: Users, label: '农户档案' },
  { path: '/matters', icon: FileText, label: '事项办理' },
  { path: '/industry', icon: Sprout, label: '产业台账' },
  { path: '/notices', icon: Bell, label: '通知统计' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-green-800 to-green-900 text-white flex flex-col h-screen fixed left-0 top-0 z-20 shadow-xl">
      <div className="p-6 border-b border-green-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">数字乡村</h1>
            <p className="text-xs text-green-200">智慧村务管理平台</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-green-100 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-green-700/50">
        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold">管</span>
            </div>
            <div>
              <p className="text-sm font-medium">管理员</p>
              <p className="text-xs text-green-200">乡镇干部</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
