import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';

export function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [mostrar, setMostrar] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [ingresando, setIngresando] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (ingresando) return;

    if (!formData.email.includes('@')) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    const adminEmails = [
      'admin@michi.com',
      'administrador@michi.com'
    ];

    const emailIngresado = formData.email.toLowerCase().trim();
    const esAdmin = adminEmails.includes(emailIngresado);

    localStorage.setItem(
      'userRole',
      esAdmin ? 'admin' : 'cliente'
    );

    localStorage.setItem('isLoggedIn', 'true');

    setMensaje(
      esAdmin
        ? '¡Bienvenido Administrador!'
        : '¡Bienvenido a Michi Panadería! 🐾'
    );

    setMostrar(true);
    setIngresando(true);

    setTimeout(() => {
      navigate(esAdmin ? '/admin' : '/');
    }, 2000);
  };

  return (
    <div className="login-page">

      <ToastContainer
        position="top-end"
        className="position-fixed p-3"
        style={{ zIndex: 9999 }}
      >
        <Toast
          show={mostrar}
          onClose={() => setMostrar(false)}
          delay={3000}
          autohide
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto">
              ✅ ¡Sesión iniciada con éxito!
            </strong>
          </Toast.Header>

          <Toast.Body>
            {mensaje}
          </Toast.Body>
        </Toast>
      </ToastContainer>

      <h2>Iniciar Sesión</h2>

      {error && (
        <div className="mensaje-error">{error}</div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="forma-grupo">
          <label htmlFor="email">
            Correo electrónico
          </label>

          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ejemplo@michi.com"
            required
          />
        </div>

        <div className="forma-grupo">
          <label htmlFor="password">
            Contraseña
          </label>

          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" disabled={ingresando}>
          {ingresando ? 'Ingresando...' : 'Ingresar'}
        </button>

      </form>

      <p style={{
        textAlign: 'center',
        marginTop: '1.5rem',
        fontSize: '0.9rem',
        color: 'var(--cafe-carey)'
      }}>
        ¿Aún no tienes cuenta?{' '}

        <Link
          to="/registro"
          style={{
            color: 'var(--naranjo-atigrado)',
            fontWeight: 'bold'
          }}
        >
          Regístrate aquí
        </Link>
      </p>

    </div>
  );
}
