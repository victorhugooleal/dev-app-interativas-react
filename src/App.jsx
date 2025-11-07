import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Membros from './pages/Membros';
import Instrutores from './pages/Instrutores';
import Treinos from './pages/Treinos';
import Equipamentos from './pages/Equipamentos';
import NotFound from './pages/NotFound';
import TestPage from './pages/TestPage';
import ApiDemo from './pages/ApiDemo';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/membros" element={<Membros />} />
            <Route path="/instrutores" element={<Instrutores />} />
            <Route path="/treinos" element={<Treinos />} />
            <Route path="/equipamentos" element={<Equipamentos />} />
            <Route path="/test" element={<TestPage />} />
            <Route path="/api-demo" element={<ApiDemo />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
