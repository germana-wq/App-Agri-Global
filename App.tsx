
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import EnsayoDetail from './components/EnsayoDetail';
import { AgriGlobalIcon, LogoutIcon } from './components/Icons';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  return (
    <header className="bg-[#153f38] shadow-sm">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center">
          <AgriGlobalIcon className="h-8 w-8 text-white" />
          <h1 className="text-2xl font-bold text-white ml-2">AgriGlobal I+D</h1>
        </div>
        {user && (
          <div className="flex items-center space-x-4">
            <span className="text-white font-medium hidden sm:block">
              Hola, {user.username.charAt(0).toUpperCase() + user.username.slice(1)}
            </span>
            <button
              onClick={logout}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#153f38] focus:ring-white"
            >
              <LogoutIcon className="w-5 h-5 mr-2" />
              Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

const Layout: React.FC = () => (
  <div className="min-h-screen bg-gray-100">
    <Header />
    <main>
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Outlet />
      </div>
    </main>
  </div>
);

const ProtectedRoute: React.FC = () => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <Layout />;
};

const App: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ensayo/:id" element={<EnsayoDetail />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
