import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { FiMoon, FiSun, FiLogOut } from 'react-icons/fi';

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Create Room', to: '/create-room' },
  { label: 'Join Room', to: '/join-room' },
  { label: 'Profile', to: '/profile' },
  { label: 'Settings', to: '/settings' }
];

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('codechat-theme');
    setDarkMode(theme === 'dark');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode ? 'dark' : 'light';
    setDarkMode(!darkMode);
    localStorage.setItem('codechat-theme', newTheme);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-surfaceDark transition-colors duration-300">
      <header className="border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/80 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-xl font-semibold text-primary">CodeChat</Link>
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100">
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            {user && pathname !== '/' && (
              <button type="button" onClick={logout} className="rounded-full bg-primary px-4 py-2 text-white transition hover:bg-blue-600">
                <FiLogOut className="inline-block mr-2" /> Logout
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
