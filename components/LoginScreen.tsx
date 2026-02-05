
import React, { useState } from 'react';
import { 
  Auth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from 'firebase/auth';

interface LoginScreenProps {
  auth: Auth;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ auth }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      let msg = err.message.replace('Firebase:', '').trim();
      if (msg.includes('auth/invalid-credential')) msg = "Invalid email or password.";
      if (msg.includes('auth/email-already-in-use')) msg = "This email is already registered.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-brand-600 to-brand-800 dark:from-gray-950 dark:to-gray-900">
      <div className="w-full max-w-sm animate-in fade-in zoom-in-95 duration-700">
        <div className="bg-white dark:bg-gray-900 rounded-[3rem] shadow-2xl overflow-hidden border border-white/10">
          <div className="p-8 pb-4 text-center">
            <div className="w-24 h-24 bg-brand-50 dark:bg-brand-900/30 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner rotate-3 overflow-hidden border-4 border-white dark:border-gray-800">
               <i className={`fa-solid ${isRegistering ? 'fa-user-plus' : 'fa-user-shield'} text-4xl text-brand-600 dark:text-brand-400`}></i>
            </div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">
              {isRegistering ? 'Signup' : 'Welcome'}
            </h1>
            <p className="text-gray-400 text-sm font-medium">
              Create a profile to sync your notes
            </p>
          </div>

          <form onSubmit={handleEmailAuth} className="p-8 pt-2 space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-gray-800 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-gray-800 dark:text-white"
              />
            </div>

            {error && (
              <div className="flex items-center justify-center space-x-2 text-red-500 text-[10px] font-bold animate-pulse text-center bg-red-50 dark:bg-red-900/10 py-2 rounded-xl border border-red-100 dark:border-red-900/30">
                <i className="fa-solid fa-circle-exclamation"></i>
                <span className="leading-tight">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-2xl font-bold shadow-xl shadow-brand-500/40 transition-all active:scale-95 flex items-center justify-center"
            >
              {isLoading ? (
                <i className="fa-solid fa-circle-notch fa-spin"></i>
              ) : (
                isRegistering ? 'Create Account' : 'Sign In'
              )}
            </button>

            <div className="text-center pt-2">
              <button 
                type="button"
                onClick={() => setIsRegistering(!isRegistering)}
                className="text-xs font-bold text-gray-400 hover:text-brand-600 transition-colors"
              >
                {isRegistering ? 'Already have an account? Log in' : 'New here? Create an account'}
              </button>
            </div>
          </form>
        </div>
        <div className="flex flex-col items-center mt-8 space-y-2 opacity-40">
           <i className="fa-solid fa-fire text-white text-xl"></i>
           <p className="text-white text-[9px] uppercase tracking-[0.2em] font-bold">
             Real-time Firebase Sync
           </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
