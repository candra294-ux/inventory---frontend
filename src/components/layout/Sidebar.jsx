import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Barang / Stok', path: '/items', icon: '📦' },
    { name: 'Kategori', path: '/categories', icon: '📁' },
    { name: 'Transaksi', path: '/transactions', icon: '🔄' },
    { name: 'Laporan', path: '/reports', icon: '📄' },
  ];

  return (
    <div className="w-64 bg-slate-800 text-white min-h-screen flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        Manajemen Stok Persediaan <span className="text-blue-400">Rumah Sakit</span>
      </div>
      
      <nav className="flex-1 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-6 py-3 transition-colors ${
              location.pathname === item.path 
                ? 'bg-blue-600 border-r-4 border-white' 
                : 'hover:bg-slate-700'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button 
          onClick={logout}
          className="w-full flex items-center px-4 py-2 text-red-400 hover:bg-red-500 hover:text-white rounded transition"
        >
          <span className="mr-3">🚪</span> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;