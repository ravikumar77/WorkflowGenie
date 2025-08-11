import { useState } from "react";

export function N8nSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-200 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">n8n</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">n8n</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 text-gray-500 hover:text-gray-700"
          data-testid="button-toggle-sidebar"
        >
          <i className={`fas fa-chevron-${isCollapsed ? 'right' : 'left'} text-sm`}></i>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="p-2">
        <div className="space-y-1">
          <SidebarItem
            icon="fas fa-layer-group"
            label="Overview"
            isCollapsed={isCollapsed}
            isActive
          />
          <SidebarItem
            icon="fas fa-folder"
            label="Projects"
            isCollapsed={isCollapsed}
          />
          <SidebarItem
            icon="fas fa-template"
            label="Templates"
            isCollapsed={isCollapsed}
          />
          <SidebarItem
            icon="fas fa-code"
            label="Variables"
            isCollapsed={isCollapsed}
          />
          <SidebarItem
            icon="fas fa-history"
            label="All executions"
            isCollapsed={isCollapsed}
          />
        </div>

        {/* Divider */}
        <div className="my-4 border-t border-gray-200"></div>

        <div className="space-y-1">
          <SidebarItem
            icon="fas fa-question-circle"
            label="Help"
            isCollapsed={isCollapsed}
          />
          <SidebarItem
            icon="fas fa-cog"
            label="Settings"
            isCollapsed={isCollapsed}
          />
        </div>
      </nav>

      {/* User Profile (Bottom) */}
      {!isCollapsed && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">User</div>
              <div className="text-xs text-gray-500">Free Plan</div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

interface SidebarItemProps {
  icon: string;
  label: string;
  isCollapsed: boolean;
  isActive?: boolean;
}

function SidebarItem({ icon, label, isCollapsed, isActive }: SidebarItemProps) {
  return (
    <button
      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
        isActive 
          ? 'bg-blue-50 text-blue-700 border border-blue-200' 
          : 'text-gray-700 hover:bg-gray-100'
      } ${isCollapsed ? 'justify-center' : ''}`}
      data-testid={`sidebar-${label.toLowerCase().replace(' ', '-')}`}
      title={isCollapsed ? label : undefined}
    >
      <i className={`${icon} ${isCollapsed ? 'text-base' : 'text-sm'}`}></i>
      {!isCollapsed && <span>{label}</span>}
    </button>
  );
}