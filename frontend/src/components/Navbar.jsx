import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, HardHat, LogOut, Ticket } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Función para resaltar el botón de la página actual
  const isActive = (path) => location.pathname === path ? 'bg-blue-700' : 'hover:bg-blue-500';

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo y Nombre del Sistema */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/tickets')}>
              <div className="bg-white p-1 rounded">
                <LayoutDashboard className="text-blue-600" size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight">ESFOT Tickets</span>
            </div>

            {/* Menú de Navegación entre Módulos */}
            <div className="hidden md:flex items-center gap-2">
              <Link to="/tickets" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${isActive('/tickets')}`}>
                <Ticket size={18} />
                Tickets
              </Link>
              <Link to="/clientes" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${isActive('/clientes')}`}>
                <Users size={18} />
                Clientes
              </Link>
              <Link to="/tecnicos" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${isActive('/tecnicos')}`}>
                <HardHat size={18} />
                Técnicos
              </Link>
            </div>
          </div>

          {/* Sección de Usuario y Logout */}
          <div className="flex items-center gap-6">
            <div className="flex flex-col text-right">
              <span className="text-xs text-blue-200">Usuario Activo</span>
              <span className="text-sm font-bold uppercase tracking-wide">
                Bienvenido - {user?.nombre || 'Usuario'}
              </span>
            </div>
            
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md active:scale-95"
            >
              <LogOut size={16} />
              Salir
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;