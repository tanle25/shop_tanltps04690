import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  ExternalLink,
  PlusCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

export function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/admin' },
    { icon: <Package className="w-5 h-5" />, label: 'Sản phẩm', path: '/admin/products' },
    { icon: <FileText className="w-5 h-5" />, label: 'Bài viết', path: '/admin/blog' },
    { icon: <Settings className="w-5 h-5" />, label: 'Cài đặt', path: '/admin/settings' },
  ];

  return (
    <aside className={cn(
      "bg-gray-900 text-white h-screen sticky top-0 transition-all duration-300 flex flex-col",
      isCollapsed ? "w-20" : "w-64"
    )}>
      {/* Sidebar Header */}
      <div className="h-20 flex items-center justify-between px-6 border-b border-gray-800">
        {!isCollapsed && (
          <Link to="/admin" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-lg tracking-tight">ADMIN PANEL</span>
          </Link>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Menu */}
      <nav className="flex-1 py-6 px-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all group",
              location.pathname === item.path 
                ? "bg-primary text-white" 
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            )}
          >
            <div className={cn(
              "transition-transform group-hover:scale-110",
              location.pathname === item.path ? "text-white" : "text-gray-400"
            )}>
              {item.icon}
            </div>
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-800 space-y-2">
        <Link 
          to="/" 
          className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors rounded-xl"
        >
          <ExternalLink className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">Xem Website</span>}
        </Link>
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-red-500/10 transition-colors rounded-xl">
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm font-medium">Đăng xuất</span>}
        </button>
      </div>
    </aside>
  );
}

export function AdminHeader({ title, actions }: { title: string, actions?: any }) {
  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-40">
      <h1 className="text-xl font-bold text-gray-900">{title}</h1>
      <div className="flex items-center space-x-4">
        {actions}
        <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-gray-900">Admin User</div>
            <div className="text-xs text-gray-500">Quản trị viên</div>
          </div>
          <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
            AD
          </div>
        </div>
      </div>
    </header>
  );
}
