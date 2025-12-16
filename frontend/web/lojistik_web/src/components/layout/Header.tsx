import { Bell, ChevronDown, User, Menu } from 'lucide-react';
import { mockCurrentUser } from '@/mocks';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick?: () => void;
}

export function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  return (
    <header className="h-14 lg:h-16 bg-white border-b border-gray-200 px-4 lg:px-6 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          aria-label="Menüyü aç"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Page Title */}
        <div>
          <h1 className="text-lg lg:text-xl font-semibold text-gray-900">{title}</h1>
          {subtitle && (
            <p className="text-xs lg:text-sm text-gray-500">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          type="button"
          className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          aria-label="Bildirimler"
        >
          <Bell className="w-5 h-5" />
          {/* Notification Dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Menu */}
        <button
          type="button"
          className="flex items-center gap-3 pl-4 border-l border-gray-200"
        >
          <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
            {mockCurrentUser.avatar ? (
              <img
                src={mockCurrentUser.avatar}
                alt={mockCurrentUser.name}
                className="w-9 h-9 rounded-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-primary-600" />
            )}
          </div>
          <div className="text-left hidden md:block">
            <p className="text-sm font-medium text-gray-900">
              {mockCurrentUser.name}
            </p>
            <p className="text-xs text-gray-500">
              {mockCurrentUser.department} • {mockCurrentUser.role === 'PLANNER' ? 'Planlamacı' : mockCurrentUser.role}
            </p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
        </button>
      </div>
    </header>
  );
}
