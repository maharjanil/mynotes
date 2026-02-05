
import React from 'react';
import { Note } from '../types';
import NoteCard from '../components/NoteCard';

interface FavoritePageProps {
  notes: Note[];
  isSearching: boolean;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onToggleFavorite: (id: string) => void;
}

const FavoritePage: React.FC<FavoritePageProps> = ({ notes, isSearching, onDelete, onUpdate, onToggleFavorite }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">
          {isSearching ? 'Filtered Favorites' : 'Starred Collection'}
        </h2>
        <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded-md font-bold">
          {notes.length} {isSearching ? 'found' : 'saved'}
        </span>
      </div>

      {notes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-gray-400 dark:text-gray-600">
          <div className="relative mb-6">
            <i className={`fa-solid ${isSearching ? 'fa-magnifying-glass' : 'fa-star'} text-6xl opacity-10`}></i>
            {!isSearching && (
              <i className="fa-solid fa-heart text-2xl absolute -bottom-2 -right-2 text-brand-500 opacity-20"></i>
            )}
          </div>
          <p className="text-lg font-medium">{isSearching ? 'No matches' : 'No favorites yet'}</p>
          <p className="text-sm text-center max-w-xs">
            {isSearching 
              ? 'Could not find any favorite notes matching your search.' 
              : 'Tap the star icon on any note to see it here for quick access.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {notes.map(note => (
            <NoteCard 
              key={note.id} 
              note={note} 
              onDelete={onDelete} 
              onUpdate={onUpdate}
              onToggleFavorite={onToggleFavorite} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritePage;
