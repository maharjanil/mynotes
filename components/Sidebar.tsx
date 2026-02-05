
import React from 'react';
import { Page, SyncStatus, UserProfile } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: Page;
  onPageChange: (page: Page) => void;
  syncStatus: SyncStatus;
  onLogout?: () => void;
  profile?: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  currentPage, 
  onPageChange, 
  syncStatus, 
  onLogout,
  profile
}) => {
  const navItems = [
    { id: Page.Home, label: 'Home', icon: 'fa-house' },
    { id: Page.Favorites, label: 'Favorites', icon: 'fa-star' },
    { id: Page.About, label: 'Account & Sync', icon: 'fa-cloud' },
  ];

  const lastSyncLabel = syncStatus.lastSync 
    ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' }).format(syncStatus.lastSync)
    : 'Syncing...';

  return (
    <>
      <div 
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      <aside 
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white dark:bg-gray-800 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6 bg-brand-600 dark:bg-brand-900 text-white">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
              {profile?.photoUrl ? (
                <img src={profile.photoUrl} alt="User" className="w-full h-full object-cover" />
              ) : (
                <i className="fa-solid fa-user text-2xl"></i>
              )}
            </div>
            <div className="flex-1 truncate">
              <h2 className="text-lg font-black leading-tight truncate">{profile?.username || 'User'}</h2>
              <p className="text-[9px] uppercase tracking-widest opacity-60">
                Firebase Account
              </p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95"
          >
            <i className="fa-solid fa-right-from-bracket text-[10px]"></i>
            <span>Sign Out</span>
          </button>
        </div>

        <nav className="p-4 space-y-2 mt-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all ${
                currentPage === item.id 
                ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-bold shadow-sm' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 font-medium'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-lg w-6`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cloud Storage</span>
              {syncStatus.isSyncing && (
                <i className="fa-solid fa-circle-notch fa-spin text-brand-500 text-[10px]"></i>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${syncStatus.lastSync ? 'bg-green-500' : 'bg-gray-300 animate-pulse'}`}></div>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Last Sync: {lastSyncLabel}
              </span>
            </div>
          </div>
          <p className="text-[9px] text-gray-400 text-center mt-4 uppercase tracking-tighter opacity-50 font-bold">
            Real-time Database Active
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
