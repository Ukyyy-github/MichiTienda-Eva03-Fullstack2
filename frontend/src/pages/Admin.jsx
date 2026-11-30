import { useState } from 'react';
import { AdminLayout } from '../components/templates/AdminLayout/AdminLayout';
import { AdminProductTable } from '../components/organisms/AdminProductTable/AdminProductTable';
import { AdminProductForm } from '../components/organisms/AdminProductForm/AdminProductForm';
import { AdminUserTable } from '../components/organisms/AdminUserTable/AdminUserTable';
import { AdminUserForm } from '../components/organisms/AdminUserForm/AdminUserForm';
import { productos as productosIniciales } from '../data/productosData';

export function Admin() {
  const [listaProductos, setListaProductos] = useState(productosIniciales);
  const [productoEditando, setProductoEditando] = useState(null);

  const [contadorUserId, setContadorUserId] = useState(101);
  const [listaUsuarios, setListaUsuarios] = useState([
    { id: 100, nombre: 'Michi Admin', email: 'admin@michipanaderia.cl', rol: 'Administrador' }
  ]);

  const handleSaveProduct = (producto) => {
    if (productoEditando) {
      setListaProductos(prev => prev.map(p => p.id === producto.id ? producto : p));
      setProductoEditando(null);
    } else {
      setListaProductos(prev => [...prev, producto]);
      alert('¡Producto agregado con éxito!');
    }
  };

  const handleDeleteProduct = (id) => {
    setListaProductos(prev => prev.filter(p => p.id !== id));
  };

  const handleAddUser = (nuevoUsuario) => {
    const usuarioConId = {
      ...nuevoUsuario,
      id: contadorUserId
    };
    setListaUsuarios(prev => [...prev, usuarioConId]);
    setContadorUserId(prev => prev + 1);
  };

  const handleDeleteUser = (id) => {
    setListaUsuarios(prev => prev.filter(u => u.id !== id));
  };

  return (
    <AdminLayout>
      <section id="dashboard" className="admin-cartas">
        <h2>Bienvenido al Panel Administrador</h2>
        <p>Desde aquí puedes gestionar el inventario de la tienda y los usuarios registrados.</p>

        <div className="dashboard-estadisticas">
          <div className="caja-estadistica">
            <h4>Total Productos</h4>
            <span className="numero-estadistica">{listaProductos.length}</span>
          </div>
          <div className="caja-estadistica">
            <h4>Usuarios Registrados</h4>
            <span className="numero-estadistica">{listaUsuarios.length}</span>
          </div>
        </div>
      </section>

      <AdminProductTable
        productos={listaProductos}
        onEdit={(prod) => setProductoEditando(prod)}
        onDelete={handleDeleteProduct}
      />

      <AdminProductForm
        productoEditando={productoEditando}
        onSave={handleSaveProduct}
        onCancel={() => setProductoEditando(null)}
      />

      <AdminUserTable
        usuarios={listaUsuarios}
        onDeleteUser={handleDeleteUser}
      />

      <AdminUserForm
        onAddUser={handleAddUser}
      />
    </AdminLayout>
  );
}