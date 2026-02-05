
import React from 'react';
import { SyncStatus, UserProfile } from '../types';

interface AboutPageProps {
  syncStatus: SyncStatus;
  onLogout: () => void;
  profile?: UserProfile;
}

const AboutPage: React.FC<AboutPageProps> = ({ syncStatus, onLogout, profile }) => {
  const lastSyncLabel = syncStatus.lastSync 
    ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(syncStatus.lastSync)
    : 'Waiting for connection...';

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500 pb-20">
      {/* User Card */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
        <div className="w-20 h-20 bg-brand-100 dark:bg-brand-900/30 rounded-3xl flex items-center justify-center mx-auto mb-4 overflow-hidden shadow-lg border-4 border-white dark:border-gray-700">
          {profile?.photoUrl ? (
            <img src={profile.photoUrl} alt="User" className="w-full h-full object-cover" />
          ) : (
            <i className="fa-solid fa-circle-user text-4xl text-brand-600 dark:text-brand-400"></i>
          )}
        </div>
        <h2 className="text-2xl font-black text-gray-800 dark:text-gray-100">{profile?.username}</h2>
        <p className="text-gray-500 text-xs mb-6">{profile?.email}</p>
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex justify-center gap-2">
            <div className="inline-flex items-center px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <i className="fa-solid fa-shield-halved mr-1"></i> Firebase Authenticated
            </div>
            <div className="inline-flex items-center px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <i className="fa-solid fa-cloud mr-1"></i> Real-time Sync
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-6 py-2 rounded-2xl text-sm font-bold transition-all active:scale-95 hover:bg-red-100 dark:hover:bg-red-900/40"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Sync Status Section */}
      <section className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-cloud-bolt text-lg"></i>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white leading-tight">Sync Status</h3>
            <p className="text-xs text-gray-400">Powered by Cloud Firestore</p>
          </div>
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold text-gray-400">Connection</span>
            <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Active</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold text-gray-400">Last Synced</span>
            <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">{lastSyncLabel}</span>
          </div>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30 flex items-start space-x-3">
          <i className="fa-solid fa-circle-info text-blue-500 mt-0.5"></i>
          <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
            Your notes are automatically saved to your account in the Firebase Cloud Console. No manual sync is required.
          </p>
        </div>
      </section>

      <div className="text-center text-gray-400 dark:text-gray-600 text-[10px] py-4 uppercase font-bold tracking-widest">
        Notes App v2.0.0 • Firebase Native Edition
      </div>
    </div>
  );
};

export default AboutPage;
