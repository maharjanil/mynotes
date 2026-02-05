
import React, { useState } from 'react';
import { Note } from '../types';
import NoteCard from '../components/NoteCard';

interface HomePageProps {
  notes: Note[];
  isSearching: boolean;
  onAdd: (title: string, text: string, color: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onToggleFavorite: (id: string) => void;
}

const colors = [
  { name: 'Default', bg: 'bg-white dark:bg-gray-800' },
  { name: 'Blue', bg: 'bg-blue-100 dark:bg-blue-900/40' },
  { name: 'Green', bg: 'bg-emerald-100 dark:bg-emerald-900/40' },
  { name: 'Yellow', bg: 'bg-amber-100 dark:bg-amber-900/40' },
  { name: 'Red', bg: 'bg-rose-100 dark:bg-rose-900/40' },
  { name: 'Purple', bg: 'bg-purple-100 dark:bg-purple-900/40' },
];

const HomePage: React.FC<HomePageProps> = ({ notes, isSearching, onAdd, onDelete, onUpdate, onToggleFavorite }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [inputTitle, setInputTitle] = useState('');
  const [inputText, setInputText] = useState('');
  const [selectedColor, setSelectedColor] = useState('Default');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onAdd(inputTitle.trim(), inputText.trim(), selectedColor);
      setInputTitle('');
      setInputText('');
      setSelectedColor('Default');
      setIsFormOpen(false);
    }
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setInputTitle('');
    setInputText('');
    setSelectedColor('Default');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative min-h-[calc(100vh-120px)]">
      {/* Search Header or Section Header */}
      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-2">
            {isSearching ? 'Search Results' : 'Recently Added'}
          </h2>
          <span className="bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 text-xs px-2 py-1 rounded-full font-bold">
            {notes.length}
          </span>
        </div>

        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-600">
            <i className={`fa-solid ${isSearching ? 'fa-magnifying-glass' : 'fa-note-sticky'} text-6xl mb-4 opacity-20`}></i>
            <p className="text-lg font-medium">{isSearching ? 'No results found' : 'No notes yet'}</p>
            <p className="text-sm">{isSearching ? 'Try a different keyword' : 'Tap the + button to create a note!'}</p>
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
      </section>

      {/* Floating Action Button */}
      {!isSearching && (
        <button
          onClick={() => setIsFormOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-brand-600 hover:bg-brand-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all active:scale-90 z-40 group"
          aria-label="Add new note"
        >
          <i className="fa-solid fa-plus text-2xl group-hover:rotate-90 transition-transform"></i>
        </button>
      )}

      {/* Modal for Note Writing Section */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-2xl w-full max-w-lg border border-gray-100 dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Create New Note</h3>
              <button 
                onClick={closeForm}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                autoFocus
                value={inputTitle}
                onChange={(e) => setInputTitle(e.target.value)}
                placeholder="Note Title (Optional)"
                className="w-full bg-gray-50 dark:bg-gray-900/50 border-0 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-brand-500 dark:text-white placeholder-gray-400 transition-all outline-none font-bold text-lg"
              />
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Write a short note..."
                  className="w-full bg-gray-50 dark:bg-gray-900/50 border-0 rounded-2xl p-4 focus:ring-2 focus:ring-brand-500 dark:text-white placeholder-gray-400 transition-all outline-none min-h-[160px] resize-none"
                  maxLength={500}
                />
              </div>
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Color:</span>
                    <div className="flex gap-2">
                      {colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-6 h-6 rounded-full border-2 transition-transform active:scale-90 ${c.bg} ${
                            selectedColor === c.name ? 'border-brand-500 scale-110' : 'border-transparent'
                          }`}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>
                  <span className={`text-[10px] font-medium ${inputText.length > 450 ? 'text-red-500' : 'text-gray-400'}`}>
                    {inputText.length} / 500
                  </span>
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closeForm}
                    className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="flex-[2] py-3 rounded-2xl bg-brand-600 text-white font-bold hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-check"></i>
                    Save Note
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
