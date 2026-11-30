import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';

export function Navbar() {
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userRole = localStorage.getItem('userRole');

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <header id="header" className="site-header">
      <div className="user-access">
        {isLoggedIn && userRole === 'admin' && (
          <>
            <Link to="/admin" className="btn-admin">⚙️ Acceso Admin</Link>
            <span> | </span>
          </>
        )}

        {!isLoggedIn ? (
          <>
            <Link to="/login">Iniciar sesión</Link> | 
            <Link to="/registro">Registrar usuario</Link>
          </>
        ) : (
          <button 
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--cafe-carey)',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
          >
            Cerrar sesión
          </button>
        )}
      </div>
      
      <nav className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/carrito" className="cart-link cart-link-right">
          🛒 Carrito ({totalItems})
        </Link>
      </nav>
    </header>
  );
}