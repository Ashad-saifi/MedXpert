import React from 'react';
import Icon from '../Icon.jsx';

/**
 * AdminSidebar Component
 * Enterprise collapsible sidebar with active page indicators and badge counters.
 */
export default function AdminSidebar({ activeTab, setActiveTab, pendingDocsCount = 0, notificationsCount = 0, isCollapsed, setIsCollapsed, onLogout }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
    { id: 'patients', label: 'Patients', icon: 'users' },
    { id: 'doctors', label: 'Doctors', icon: 'doctor' },
    { id: 'pending-doctors', label: 'Doctor Verification', icon: 'shieldCheck', badge: pendingDocsCount > 0 ? pendingDocsCount : null, badgeColor: 'bg-amber-500' },
    { id: 'appointments', label: 'Appointments', icon: 'calendar' },
    { id: 'medical-records', label: 'Medical Records', icon: 'records' },
    { id: 'prescriptions', label: 'Prescriptions', icon: 'pill' },
    { id: 'reports', label: 'Reports & Analytics', icon: 'report' },
    { id: 'notifications', label: 'Notifications', icon: 'bell', badge: notificationsCount > 0 ? notificationsCount : null, badgeColor: 'bg-blue-500' },
    { id: 'security', label: 'Security Audit Logs', icon: 'lock' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <aside className={`bg-[#103f3d] text-[#e3f3f1] flex flex-col justify-between transition-colors duration-200 border-r border-[#1a5551] ${
      isCollapsed ? 'w-20' : 'w-64'
    } min-h-screen sticky top-0 z-40`}>
      {/* Brand Header */}
      <div>
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#1a5551]">
          <div className="flex items-center gap-3 overflow-hidden cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0f766e] to-[#2dd4bf] flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-[#0f766e]/20 shrink-0">
              X
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base tracking-tight leading-none">
                Med<span className="text-[#5eead4]">Xpert</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mt-1">Admin Portal</span>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-teal-100/70 hover:text-white p-1 rounded-lg hover:bg-[#1a5551] transition-colors text-xs hidden lg:block"
            title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {isCollapsed ? '▶' : '◀'}
          </button>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-[#0d9488] text-white shadow-sm'
                    : 'text-[#c4ddda] hover:bg-[#1a5551] hover:text-white'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon name={item.icon} className="w-5 h-5 shrink-0" />
                {!isCollapsed && (
                  <span className="flex-1 text-left truncate">{item.label}</span>
                )}
                {!isCollapsed && item.badge && (
                  <span className={`px-2 py-0.5 text-[10px] font-bold text-white rounded-full ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Session Block */}
      <div className="p-3 border-t border-[#1a5551]">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all"
          title={isCollapsed ? 'Logout' : undefined}
        >
          <Icon name="logout" className="w-5 h-5 shrink-0" />
          {!isCollapsed && <span className="truncate">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
