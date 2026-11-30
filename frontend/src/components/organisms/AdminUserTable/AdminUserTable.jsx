import { Button } from '../../atoms/Button/Button';

export function AdminUserTable({ usuarios, onDeleteUser }) {
  return (
    <section id="mostrar-usuarios" className="admin-cartas">
      <div className="header-cartas">
        <h2>Mostrar Usuarios</h2>
        <a href="#nuevo-usuario" className="btn-action">+ Nuevo Usuario</a>
      </div>

      <table className="admin-tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>No hay usuarios registrados.</td>
            </tr>
          ) : (
            usuarios.map((usr) => (
              <tr key={usr.id}>
                <td>#{usr.id}</td>
                <td>{usr.nombre}</td>
                <td>{usr.email}</td>
                <td>{usr.rol}</td>
                <td className="table-acciones">
                  <Button variant="danger" onClick={() => onDeleteUser(usr.id)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}