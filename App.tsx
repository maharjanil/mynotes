
import React, { useState, useEffect, useCallback } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  onSnapshot, 
  setDoc, 
  doc, 
  deleteDoc, 
  query, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { Note, Page, Theme, SyncStatus, UserProfile } from './types';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import FavoritePage from './pages/FavoritePage';
import AboutPage from './pages/AboutPage';
import LoginScreen from './components/LoginScreen';

// PASTE YOUR FIREBASE CONFIG HERE FROM FIREBASE CONSOLE
const firebaseConfig = {
  apiKey: "AIzaSyDUyqW5dbSz3SKmwGePba-1E9eMm7ESkmk",
  authDomain: "mynotes-app-29daa.firebaseapp.com",
  projectId: "mynotes-app-29daa",
  storageBucket: "mynotes-app-29daa.firebasestorage.app",
  messagingSenderId: "970706162939",
  appId: "1:970706162939:web:11f7427f6c6e17709ecc5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const App: React.FC = () => {
  const [fbUser, setFbUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Data State
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('notes_app_theme');
    return (saved as Theme) || 'light';
  });
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    lastSync: null,
    isSyncing: false,
    error: null
  });

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFbUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Real-time Listener
  useEffect(() => {
    if (!fbUser) {
      setNotes([]);
      return;
    }

    setSyncStatus(prev => ({ ...prev, isSyncing: true }));
    
    // Subscribe to users/{uid}/notes
    const notesRef = collection(db, 'users', fbUser.uid, 'notes');
    const q = query(notesRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData: Note[] = snapshot.docs.map(doc => ({
        ...(doc.data() as Omit<Note, 'id'>),
        id: doc.id
      }));
      setNotes(notesData);
      setSyncStatus({ lastSync: Date.now(), isSyncing: false, error: null });
    }, (error) => {
      console.error("Firestore error:", error);
      setSyncStatus(prev => ({ ...prev, isSyncing: false, error: "Firestore connection error" }));
    });

    return () => unsubscribe();
  }, [fbUser]);

  // Theme effect
  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('notes_app_theme', theme);
  }, [theme]);

  const handleLogout = async () => {
    await signOut(auth);
    setIsSidebarOpen(false);
    setCurrentPage(Page.Home);
  };

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addNote = async (title: string, text: string, color: string) => {
    if (!fbUser) return;
    const noteId = Date.now().toString();
    const newNote = {
      title,
      text,
      color,
      isFavorite: false,
      createdAt: Date.now(),
    };
    
    try {
      await setDoc(doc(db, 'users', fbUser.uid, 'notes', noteId), newNote);
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  const deleteNote = async (id: string) => {
    if (!fbUser) return;
    try {
      await deleteDoc(doc(db, 'users', fbUser.uid, 'notes', id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  const updateNote = async (id: string, updates: Partial<Note>) => {
    if (!fbUser) return;
    try {
      const noteRef = doc(db, 'users', fbUser.uid, 'notes', id);
      await setDoc(noteRef, updates, { merge: true });
    } catch (err) {
      console.error("Error updating note:", err);
    }
  };

  const toggleFavorite = async (id: string) => {
    const note = notes.find(n => n.id === id);
    if (note) {
      await updateNote(id, { isFavorite: !note.isFavorite });
    }
  };

  if (loading) return null;

  if (!fbUser) {
    return <LoginScreen auth={auth} />;
  }

  const activeProfile: UserProfile = {
    uid: fbUser.uid,
    username: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
    email: fbUser.email || '',
    authProvider: 'firebase_email'
  };

  const renderPage = () => {
    const filtered = (n: Note[]) => {
      if (!searchQuery.trim()) return n;
      const q = searchQuery.toLowerCase();
      return n.filter(note => note.title.toLowerCase().includes(q) || note.text.toLowerCase().includes(q));
    };

    switch (currentPage) {
      case Page.Home:
        return <HomePage notes={filtered(notes)} isSearching={!!searchQuery} onAdd={addNote} onDelete={deleteNote} onUpdate={updateNote} onToggleFavorite={toggleFavorite} />;
      case Page.Favorites:
        return <FavoritePage notes={filtered(notes.filter(n => n.isFavorite))} isSearching={!!searchQuery} onDelete={deleteNote} onUpdate={updateNote} onToggleFavorite={toggleFavorite} />;
      case Page.About:
        return (
          <AboutPage 
            syncStatus={syncStatus} 
            onLogout={handleLogout}
            profile={activeProfile}
          />
        );
      default:
        return <HomePage notes={filtered(notes)} isSearching={!!searchQuery} onAdd={addNote} onDelete={deleteNote} onUpdate={updateNote} onToggleFavorite={toggleFavorite} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar 
        onMenuClick={() => setIsSidebarOpen(true)} 
        theme={theme} 
        onThemeToggle={toggleTheme} 
        currentPage={currentPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isSyncing={syncStatus.isSyncing}
      />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        currentPage={currentPage} 
        onPageChange={(page) => {
          setCurrentPage(page);
          setIsSidebarOpen(false);
          setSearchQuery(''); 
        }} 
        syncStatus={syncStatus}
        onLogout={handleLogout}
        profile={activeProfile}
      />

      <main className="flex-1 container mx-auto px-4 py-6 max-w-2xl">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
