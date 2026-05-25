import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore.js';
import { useUiStore } from '../store/uiStore.js';
import Avatar from '../components/Avatar.jsx';
import ToastStack from '../components/Toast.jsx';

export default function AppLayout({ children }) {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const darkMode = useUiStore(s => s.darkMode);
  const toggleDarkMode = useUiStore(s => s.toggleDarkMode);
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <header className="bg-white dark:bg-gray-800 shadow-sm px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-bold text-lg text-indigo-600 dark:text-indigo-400">KanbanFlow</span>
            <nav className="flex gap-4 text-sm font-medium">
              <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Tablero</Link>
              <Link to="/usuarios" className="hover:text-indigo-600 dark:hover:text-indigo-400">Usuarios</Link>
              <Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400">Dashboard</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleDarkMode} className="text-xl" title="Modo oscuro">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Avatar nombre={user?.nombre} size="sm" />
            <span className="text-sm hidden sm:block">{user?.nombre}</span>
            <button onClick={handleLogout} className="text-sm text-red-500 hover:underline">Salir</button>
          </div>
        </header>
        <main className="p-4">{children}</main>
        <ToastStack />
      </div>
    </div>
  );
}
