import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {/* Ícone 404 */}
        <div className="mb-6">
          <div className="text-6xl font-bold text-gray-300 mb-2">404</div>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded"></div>
        </div>

        {/* Mensagem */}
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Página não encontrada
        </h1>
        
        <p className="text-gray-600 mb-8">
          Ops! A página que você está procurando não existe ou foi movida para outro local.
        </p>

        {/* Botões de ação */}
        <div className="space-y-3">
          <Link to="/" className="block">
            <Button className="w-full flex items-center justify-center gap-2">
              <HomeIcon className="h-5 w-5" />
              Voltar ao Dashboard
            </Button>
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            Voltar à página anterior
          </button>
        </div>

        {/* Links úteis */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-3">Ou acesse uma das páginas:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link 
              to="/membros" 
              className="text-sm text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
            >
              Membros
            </Link>
            <Link 
              to="/instrutores" 
              className="text-sm text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
            >
              Instrutores
            </Link>
            <Link 
              to="/treinos" 
              className="text-sm text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
            >
              Treinos
            </Link>
            <Link 
              to="/equipamentos" 
              className="text-sm text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
            >
              Equipamentos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;