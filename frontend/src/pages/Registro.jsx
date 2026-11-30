import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';

export function Registro() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [mostrar, setMostrar] = useState(false);
  const [registrando, setRegistrando] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (registrando) return;

    if (!formData.nombre.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setError('');
    setMostrar(true);
    setRegistrando(true);

    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="registro-page">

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
              ✅ ¡Formulario validado con éxito!
            </strong>
          </Toast.Header>

          <Toast.Body>
            ¡Bienvenido a Michi Panadería! 🐾
          </Toast.Body>
        </Toast>
      </ToastContainer>

      <h2>Crear Cuenta</h2>

      {error && (
        <div className="mensaje-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="forma-grupo">
          <label htmlFor="nombre">
            Nombre completo
          </label>

          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Tu nombre completo"
            required
          />
        </div>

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

        <div className="forma-grupo">
          <label htmlFor="confirmPassword">
            Confirmar contraseña
          </label>

          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" disabled={registrando}>
          {registrando ? 'Registrando...' : 'Registrarse'}
        </button>

      </form>

      <p style={{
        textAlign: 'center',
        marginTop: '1.5rem',
        fontSize: '0.9rem',
        color: 'var(--cafe-carey)'
      }}>
        ¿Ya tienes cuenta?{' '}

        <Link
          to="/login"
          style={{
            color: 'var(--naranjo-atigrado)',
            fontWeight: 'bold'
          }}
        >
          Inicia sesión aquí
        </Link>
      </p>

    </div>
  );
}
