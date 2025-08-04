import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home,
  Building2,
  Users,
  Trophy,
  BarChart3,
  Shield,
  Settings,
  MapPin,
  Target,
  Activity,
  Brain
} from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  isCollapsed?: boolean;
}

interface NavItem {
  title: string;
  path: string;
  icon: React.ElementType;
  children?: NavItem[];
}

const navigationItems: NavItem[] = [
  {
    title: 'Дашборд региона',
    path: '/',
    icon: Home
  },
  {
    title: 'Организации',
    path: '/organizations',
    icon: Building2,
    children: [
      {
        title: 'Районы',
        path: '/organizations/districts',
        icon: MapPin
      },
      {
        title: 'Клубы/ДЮСШ',
        path: '/organizations/clubs',
        icon: Building2
      },
      {
        title: 'Пункты замера',
        path: '/organizations/measurement-points',
        icon: Activity
      }
    ]
  },
  {
    title: 'Talent ID (отбор)',
    path: '/talent-id',
    icon: Target
  },
  {
    title: 'Соревнования',
    path: '/competitions',
    icon: Trophy
  },
  {
    title: 'Рейтинги / Отбор в сборные',
    path: '/rankings',
    icon: BarChart3
  },
  {
    title: 'Аналитика / KPI',
    path: '/analytics',
    icon: BarChart3
  },
  {
    title: 'Антидопинг / Безопасность',
    path: '/antidoping',
    icon: Shield
  },
  {
    title: 'Карта лояльности',
    path: '/loyalty-map',
    icon: MapPin
  },
  {
    title: 'AI-MOTION',
    path: '/ai-motion',
    icon: Brain
  },
  {
    title: 'Администрирование',
    path: '/administration',
    icon: Settings,
    children: [
      {
        title: 'Пользователи и роли',
        path: '/administration/users',
        icon: Users
      },
      {
        title: 'Справочники',
        path: '/administration/references',
        icon: Settings
      },
      {
        title: 'Интеграции',
        path: '/administration/integrations',
        icon: Settings
      },
      {
        title: 'Журнал аудита',
        path: '/administration/audit',
        icon: Settings
      }
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed = false }) => {
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);

  const toggleExpanded = (path: string) => {
    setExpandedItems(prev =>
      prev.includes(path)
        ? prev.filter(item => item !== path)
        : [...prev, path]
    );
  };

  const renderNavItem = (item: NavItem, level = 0) => {
    const isExpanded = expandedItems.includes(item.path);
    const hasChildren = item.children && item.children.length > 0;
    const Icon = item.icon;

    return (
      <div key={item.path}>
        {hasChildren ? (
          <button
            onClick={() => toggleExpanded(item.path)}
            className={clsx(
              'w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200',
              'text-gray-600 hover:text-gray-900 hover:bg-gray-100',
              level > 0 && 'ml-4'
            )}
          >
            <div className="flex items-center">
              <Icon className="w-4 h-4 mr-3" />
              {!isCollapsed && item.title}
            </div>
            {!isCollapsed && hasChildren && (
              <svg
                className={clsx(
                  'w-4 h-4 transition-transform duration-200',
                  isExpanded ? 'transform rotate-90' : ''
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        ) : (
          <NavLink
            to={item.path}
            className={({ isActive }: { isActive: boolean }) =>
              clsx(
                'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200',
                isActive
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100',
                level > 0 && 'ml-4'
              )
            }
          >
            <Icon className="w-4 h-4 mr-3" />
            {!isCollapsed && item.title}
          </NavLink>
        )}
        
        {hasChildren && isExpanded && !isCollapsed && (
          <div className="mt-1 space-y-1">
            {item.children!.map(child => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={clsx(
      'bg-white border-r border-gray-200 h-screen overflow-y-auto notion-scrollbar',
      isCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <div className="ml-3">
              <h1 className="text-lg font-semibold text-gray-900">Olympic</h1>
              <p className="text-xs text-gray-500">ЗКО • Глобальный админ</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigationItems.map(item => renderNavItem(item))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        {!isCollapsed && (
          <div className="flex items-center text-sm text-gray-500">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-2">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            Система работает
          </div>
        )}
      </div>
    </div>
  );
};
