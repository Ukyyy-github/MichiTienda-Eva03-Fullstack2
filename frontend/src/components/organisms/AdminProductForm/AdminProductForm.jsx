import { useState, useEffect } from 'react';
import { Button } from '../../atoms/Button/Button';

export function AdminProductForm({ productoEditando, onSave, onCancel }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState('');

  useEffect(() => {
    if (productoEditando) {
      setNombre(productoEditando.nombre || '');
      setPrecio(productoEditando.precio || '');
      setImagen(productoEditando.img || '');
    } else {
      setNombre('');
      setPrecio('');
      setImagen('');
    }
  }, [productoEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: productoEditando ? productoEditando.id : Date.now(),
      nombre,
      precio: Number(precio),
      img: imagen || '/imagenes/michipancito.webp'
    });
    setNombre('');
    setPrecio('');
    setImagen('');
  };

  return (
    <section id="nuevo-producto" className="admin-cartas">
      <h2>{productoEditando ? 'Editar Producto' : 'Nuevo Producto'}</h2>
      <form onSubmit={handleSubmit} className="admin-forma">
        <div className="forma-grupo">
          <label htmlFor="nombre-producto">Nombre del Producto:</label>
          <input
            type="text"
            id="nombre-producto"
            placeholder="Ej. Michi Pastelito"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="forma-grupo">
          <label htmlFor="precio-producto">Precio ($):</label>
          <input
            type="number"
            id="precio-producto"
            placeholder="Ej. 3500"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>

        <div className="acciones-forma">
          <Button type="submit">{productoEditando ? 'Actualizar' : 'Guardar Producto'}</Button>
          {productoEditando && (
            <Button variant="danger" onClick={onCancel}>
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}