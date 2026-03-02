import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-8">
      <div className="text-gray-500 italic">
        Selamat datang kembali, <span className="font-semibold text-gray-800">{user?.name}</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
          {user?.role}
        </div>
        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-bold">
          {user?.name?.charAt(0)}
        </div>
      </div>
    </header>
  );
};

export default Navbar;