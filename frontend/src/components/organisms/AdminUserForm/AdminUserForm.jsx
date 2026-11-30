import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';

export function AdminUserForm({ onAddUser }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [rol, setRol] = useState('Cliente');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim()) return;

    onAddUser({
      nombre,
      email,
      rol
    });

    setNombre('');
    setEmail('');
    setRol('Cliente');
    alert('¡Usuario agregado con éxito! 🐾');
  };

  return (
    <section id="nuevo-usuario" className="admin-cartas">
      <h2>Nuevo Usuario</h2>
      <form onSubmit={handleSubmit} className="admin-forma">
        <div className="forma-grupo">
          <label htmlFor="nombre-usuario">Nombre Completo:</label>
          <input
            type="text"
            id="nombre-usuario"
            placeholder="Ej. Pedro Michi"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="forma-grupo">
          <label htmlFor="email-usuario">Correo Electrónico:</label>
          <input
            type="email"
            id="email-usuario"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="forma-grupo">
          <label htmlFor="rol-usuario">Rol de Usuario:</label>
          <select
            id="rol-usuario"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
          >
            <option value="Cliente">Cliente</option>
            <option value="Administrador">Administrador</option>
          </select>
        </div>

        <div className="acciones-forma">
          <Button type="submit">Guardar Usuario</Button>
        </div>
      </form>
    </section>
  );
}