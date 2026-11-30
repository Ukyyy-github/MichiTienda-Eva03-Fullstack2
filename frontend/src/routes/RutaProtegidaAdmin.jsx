import { Navigate } from 'react-router-dom';

export function RutaProtegidaAdmin({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userRole = localStorage.getItem('userRole');

  if (!isLoggedIn || userRole !== 'admin') {
    alert('Acceso denegado: Esta sección es exclusiva para administradores.');
    return <Navigate to="/login" replace />;
  }

  return children;
}