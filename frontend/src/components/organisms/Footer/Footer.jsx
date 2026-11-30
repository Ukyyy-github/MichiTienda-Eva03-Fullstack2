import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer-content">
        <p>© 2026 Michi Panadería - Todos los derechos reservados</p>
        <div className="footer-links">
          <Link to="/locales">Locales</Link>
          <Link to="/contactos">Contactos</Link>
          <Link to="/terminos">Términos y Condiciones</Link>
        </div>
      </div>
    </footer>
  );
}