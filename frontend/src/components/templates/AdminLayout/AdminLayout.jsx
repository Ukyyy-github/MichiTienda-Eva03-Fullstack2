import { Link } from 'react-router-dom';

export function AdminLayout({ children }) {
  return (
    <div className="admin-body">
      <div className="admin-estructura">
        <aside className="admin-menu lateral">
          <nav className="admin-menu">
            <div className="menu-grupo">
              <h3>📌 Panel Home</h3>
              <a href="#dashboard" className="menu-item activo">Dashboard General</a>
            </div>

            <div className="menu-grupo">
              <h3>🍞 Gestión Productos</h3>
              <a href="#mostrar-productos" className="menu-item">Mostrar Productos</a>
              <a href="#nuevo-producto" className="menu-item">Nuevo Producto</a>
            </div>

            <div className="menu-grupo">
              <h3>👥 Gestión Usuarios</h3>
              <a href="#mostrar-usuarios" className="menu-item">Mostrar Usuarios</a>
              <a href="#nuevo-usuario" className="menu-item">Nuevo Usuario</a>
            </div>

            <div className="menu-grupo" style={{ marginTop: '20px' }}>
              <Link to="/" className="menu-item">⬅ Volver a la Tienda</Link>
            </div>
          </nav>
        </aside>

        <main className="admin-contenido">
          {children}
        </main>
      </div>
    </div>
  );
}