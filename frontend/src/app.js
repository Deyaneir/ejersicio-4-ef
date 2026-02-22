import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Tickets from './pages/Tickets';
import Clientes from './pages/Clientes';
import Tecnicos from './pages/Tecnicos';

function App() { // La función debe llamarse igual que el export
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/tecnicos" element={<Tecnicos />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

// ESTA LÍNEA ES LA QUE FALTA O ESTÁ MAL:
export default App;