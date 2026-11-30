import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useAuth } from '../../../context/AuthContext';
import { ROLES } from '../../../services/roles';

export function Navbar() {
  const { totalItems } = useCart();
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header id="header" className="site-header">
      <div className="user-access">
        {/* El acceso al panel solo se muestra al administrador */}
        {usuario?.rol === ROLES.ADMIN && (
          <>
            <Link to="/admin" className="btn-admin">⚙️ Acceso Admin</Link>
            <span> | </span>
          </>
        )}

        {!usuario ? (
          <>
            <Link to="/login">Iniciar sesión</Link> |
            <Link to="/registro">Registrar usuario</Link>
          </>
        ) : (
          <>
            <span style={{ color: 'var(--cafe-carey)', fontSize: '0.85rem' }}>
              Hola, {usuario.nombre} 🐾
            </span>
            <span> | </span>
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
          </>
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
