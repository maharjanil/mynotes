
import React, { useState } from 'react';
import { Page, Theme } from '../types';

interface NavbarProps {
  onMenuClick: () => void;
  theme: Theme;
  onThemeToggle: () => void;
  currentPage: Page;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isSyncing?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onMenuClick, 
  theme, 
  onThemeToggle, 
  currentPage, 
  searchQuery, 
  onSearchChange,
  isSyncing = false
}) => {
  const [isSearching, setIsSearching] = useState(false);

  const getPageTitle = () => {
    switch (currentPage) {
      case Page.Home: return 'My Notes';
      case Page.Favorites: return 'Favorites';
      case Page.About: return 'Settings';
      default: return 'Notes App';
    }
  };

  const showSearch = currentPage === Page.Home || currentPage === Page.Favorites;

  return (
    <nav className="sticky top-0 z-40 bg-brand-600 dark:bg-brand-800 text-white shadow-md transition-colors duration-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-2">
        {!isSearching ? (
          <>
            <div className="flex items-center space-x-4 overflow-hidden">
              <button 
                onClick={onMenuClick}
                className="p-2 hover:bg-brand-700 dark:hover:bg-brand-900 rounded-full transition-colors active:scale-95 flex-shrink-0"
              >
                <i className="fa-solid fa-bars text-xl"></i>
              </button>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold tracking-tight truncate leading-tight">{getPageTitle()}</h1>
                <div className="flex items-center space-x-1">
                   {isSyncing ? (
                     <>
                       <i className="fa-solid fa-cloud-arrow-up text-[10px] text-blue-200 animate-pulse"></i>
                       <span className="text-[9px] uppercase tracking-tighter text-blue-100 font-bold">Syncing...</span>
                     </>
                   ) : (
                     <>
                       <i className="fa-solid fa-cloud text-[10px] text-blue-300/50"></i>
                       <span className="text-[9px] uppercase tracking-tighter opacity-70">Auto-Sync Active</span>
                     </>
                   )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              {showSearch && (
                <button 
                  onClick={() => setIsSearching(true)}
                  className="p-2 hover:bg-brand-700 dark:hover:bg-brand-900 rounded-full transition-colors active:scale-95"
                  aria-label="Open search"
                >
                  <i className="fa-solid fa-magnifying-glass text-xl"></i>
                </button>
              )}
              <button 
                onClick={onThemeToggle}
                className="p-2 hover:bg-brand-700 dark:hover:bg-brand-900 rounded-full transition-colors active:scale-95"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <i className="fa-solid fa-moon text-xl"></i>
                ) : (
                  <i className="fa-solid fa-sun text-xl"></i>
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center bg-brand-700 dark:bg-brand-900 rounded-xl px-3 animate-in fade-in slide-in-from-right-4 duration-200">
            <i className="fa-solid fa-magnifying-glass text-brand-200 mr-3"></i>
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search notes..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-brand-200 py-2 h-10"
            />
            <button 
              onClick={() => {
                setIsSearching(false);
                onSearchChange('');
              }}
              className="p-2 hover:bg-brand-600 dark:hover:bg-brand-800 rounded-full transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
