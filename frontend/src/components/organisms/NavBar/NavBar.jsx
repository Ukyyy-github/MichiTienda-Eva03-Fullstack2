import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useAuth } from '../../../context/AuthContext';

export function Navbar() {
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const isLoggedIn = isAuthenticated || localStorage.getItem('isLoggedIn') === 'true';
  const rawRole = (user?.rol || user?.role || localStorage.getItem('userRole') || '').toUpperCase();
  const isAdmin = rawRole.includes('ADMIN');
  const isVendedor = rawRole.includes('VENDEDOR');
  const displayName = user?.nombre || user?.username || user?.email;

  const handleLogout = () => {
    if (logout) logout();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <header id="header" className="site-header">
      <div className="site-header-inner">
        <div className="user-access">
          <span className="header-tagline">🥐 Panadería artesanal con cariño gatuno</span>

          <div className="user-access-actions">
            {isLoggedIn && isAdmin && (
              <Link to="/admin" className="btn-admin">
                ⚙️ Acceso Admin
              </Link>
            )}

            {isLoggedIn && (isVendedor || isAdmin) && (
              <Link to="/vendedor" className="btn-admin btn-vendedor">
                🧾 Panel Vendedor
              </Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link to="/login">Iniciar sesión</Link>
                <span className="sep">|</span>
                <Link to="/registro" className="link-registro">Registrar usuario</Link>
              </>
            ) : (
              <>
                {displayName && (
                  <span className="user-greeting">🐾 Hola, <strong>{displayName}</strong></span>
                )}
                <button onClick={handleLogout} className="btn-logout">
                  Cerrar sesión
                </button>
              </>
            )}
          </div>
        </div>

        <div className="header-main-row">
          <Link to="/" className="brand-link">
            <span className="brand-badge" aria-hidden="true">🐱</span>
            <div className="brand-info">
              <span className="brand-name">Michi Panadería</span>
              <span className="brand-sub">Horneado fresco cada día</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Navegación principal">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Inicio
            </NavLink>
            <NavLink to="/productos" className={({ isActive }) => (isActive ? 'active' : '')}>
              Productos
            </NavLink>
            <NavLink to="/locales" className={({ isActive }) => (isActive ? 'active' : '')}>
              Locales
            </NavLink>
            <NavLink to="/contactos" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contactos
            </NavLink>
            <Link to="/carrito" className="cart-link cart-link-right">
              🛒 Carrito <span className="cart-count">{totalItems}</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}