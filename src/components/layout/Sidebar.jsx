import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  UserGroupIcon, 
  AcademicCapIcon,
  ClipboardDocumentListIcon,
  CogIcon,
  CloudIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', path: '/', icon: HomeIcon },
    { name: 'Membros', path: '/membros', icon: UserGroupIcon },
    { name: 'Instrutores', path: '/instrutores', icon: AcademicCapIcon },
    { name: 'Treinos', path: '/treinos', icon: ClipboardDocumentListIcon },
    { name: 'Equipamentos', path: '/equipamentos', icon: CogIcon },
    { name: 'API Demo', path: '/api-demo', icon: CloudIcon },
  ];

  const isCurrentPage = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/dashboard')) {
      return true;
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={onClose}
        >
          <div className="fixed inset-0 bg-gray-600 opacity-75"></div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 bg-gray-800">
            <h2 className="text-white text-lg font-semibold">Menu</h2>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose} // Fechar sidebar no mobile após navegação
                className={`group flex items-center w-full px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isCurrentPage(item.path)
                    ? 'bg-gray-700 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;