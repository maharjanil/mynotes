
import React, { useState, useRef, useEffect } from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onToggleFavorite: (id: string) => void;
}

const colors = [
  { name: 'Default', bg: 'bg-white dark:bg-gray-800', border: 'border-gray-100 dark:border-gray-700' },
  { name: 'Blue', bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800' },
  { name: 'Green', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800' },
  { name: 'Yellow', bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800' },
  { name: 'Red', bg: 'bg-rose-50 dark:bg-rose-900/20', border: 'border-rose-200 dark:border-rose-800' },
  { name: 'Purple', bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800' },
];

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onUpdate, onToggleFavorite }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editText, setEditText] = useState(note.text);
  const [editColor, setEditColor] = useState(note.color || 'Default');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(note.createdAt);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(note.id, { title: editTitle.trim(), text: editText.trim(), color: editColor });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(note.title);
    setEditText(note.text);
    setEditColor(note.color || 'Default');
    setIsEditing(false);
  };

  const confirmDelete = () => {
    onDelete(note.id);
    setShowDeleteConfirm(false);
  };

  const currentColor = colors.find(c => c.name === (note.color || 'Default')) || colors[0];

  return (
    <>
      <div className={`group relative p-5 rounded-2xl shadow-sm border transition-all duration-200 ${currentColor.bg} ${currentColor.border} hover:shadow-md`}>
        <div className="flex flex-col space-y-3">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Title (Optional)"
                className="w-full bg-gray-50 dark:bg-gray-900/50 border-brand-300 dark:border-brand-700 border rounded-xl px-3 py-2 focus:ring-2 focus:ring-brand-500 dark:text-white outline-none font-bold"
              />
              <textarea
                ref={textareaRef}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900/50 border-brand-300 dark:border-brand-700 border rounded-xl p-3 focus:ring-2 focus:ring-brand-500 dark:text-white outline-none min-h-[80px] resize-none"
                maxLength={500}
              />
              <div className="flex flex-wrap gap-2 py-1">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setEditColor(c.name)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform active:scale-90 ${c.bg} ${
                      editColor === c.name ? 'border-brand-500 scale-110' : 'border-transparent'
                    }`}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {note.title && (
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                  {note.title}
                </h3>
              )}
              <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">
                {note.text}
              </p>
            </div>
          )}
          
          <div className="flex items-center justify-between pt-2 border-t border-black/5 dark:border-white/5">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 dark:text-gray-500">
              {formattedDate}
            </span>
            
            <div className="flex items-center space-x-1">
              {isEditing ? (
                <>
                  <button 
                    onClick={handleSave}
                    className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-lg transition-colors active:scale-90"
                    title="Save changes"
                  >
                    <i className="fa-solid fa-check"></i>
                  </button>
                  <button 
                    onClick={handleCancel}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors active:scale-90"
                    title="Cancel editing"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="p-2 text-gray-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/10 rounded-lg transition-colors active:scale-90"
                    title="Edit note"
                  >
                    <i className="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button 
                    onClick={() => onToggleFavorite(note.id)}
                    className={`p-2 rounded-lg transition-colors active:scale-90 ${
                      note.isFavorite 
                      ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                      : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/10'
                    }`}
                    title={note.isFavorite ? "Remove from favorites" : "Add to favorites"}
                  >
                    <i className={`fa-solid fa-star ${note.isFavorite ? '' : 'fa-regular'}`}></i>
                  </button>
                  <button 
                    onClick={() => setShowDeleteConfirm(true)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors active:scale-90"
                    title="Delete note"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl w-full max-w-sm border border-gray-100 dark:border-gray-700 animate-in zoom-in-95 duration-200">
            <div className="flex items-center space-x-3 text-red-500 mb-4">
              <i className="fa-solid fa-triangle-exclamation text-xl"></i>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Delete Note?</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
              Are you sure you want to remove this note? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 shadow-lg shadow-red-500/20 transition-all active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NoteCard;
