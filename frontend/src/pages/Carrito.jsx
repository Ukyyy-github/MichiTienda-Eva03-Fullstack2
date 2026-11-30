import { useState } from 'react';
import { useCart } from '../context/CartContext';

export function Carrito() {
  const {
    carrito,
    eliminarDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    totalPrecio
  } = useCart();

  const [seleccionados, setSeleccionados] = useState([]);

  const seleccionarProducto = (id) => {
    setSeleccionados(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const todosSeleccionados =
    carrito.length > 0 &&
    carrito.every(item => seleccionados.includes(item.id));

  const seleccionarTodos = () => {
    setSeleccionados(
      todosSeleccionados ? [] : carrito.map(item => item.id)
    );
  };

  const eliminarSeleccionados = () => {
    seleccionados.forEach(id => eliminarDelCarrito(id));
    setSeleccionados([]);
  };

  const eliminarProducto = (id) => {
    eliminarDelCarrito(id);
    setSeleccionados(prev => prev.filter(item => item !== id));
  };

  const eliminarTodo = () => {
    vaciarCarrito();
    setSeleccionados([]);
  };

  const formatoPrecio = (precio) =>
    precio.toLocaleString('es-CL');

  if (!carrito || carrito.length === 0) {
    return (
      <div className="carrito-container"
        style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <h2>Tu Carrito de Compras</h2>
        <p>El carrito está vacío. ¡Agrega unos michipanes! 🐾</p>
      </div>
    );
  }

  return (
    <div className="carrito-container">

      <h2 style={{
        color: 'var(--cafe-carey)',
        borderBottom: '3px solid var(--salmon-principal)',
        paddingBottom: '0.5rem'
      }}>
        Tu Carrito de Compras
      </h2>

      <div className="d-flex flex-wrap gap-2 align-items-center my-3">

        <label className="me-auto">
          <input
            type="checkbox"
            className="form-check-input me-2"
            checked={todosSeleccionados}
            onChange={seleccionarTodos}
          />
          Seleccionar todos
        </label>

        <button
          className="btn btn-outline-danger btn-sm"
          disabled={!carrito.some(item =>
            seleccionados.includes(item.id)
          )}
          onClick={eliminarSeleccionados}
        >
          Eliminar seleccionados
        </button>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={eliminarTodo}
        >
          Vaciar carrito
        </button>

      </div>

      <div className="carrito-lista">

        {carrito.map(item => (

          <div key={item.id} className="carrito-item">

            <input
              type="checkbox"
              className="form-check-input me-2"
              aria-label={`Seleccionar ${item.nombre}`}
              checked={seleccionados.includes(item.id)}
              onChange={() => seleccionarProducto(item.id)}
            />

            <img
              src={item.img}
              alt={item.nombre}
              className="carrito-item-img"
            />

            <div className="carrito-item-detalles">

              <h3>{item.nombre}</h3>

              <span className="precio-unitario">
                ${formatoPrecio(item.precio)} c/u
              </span>

              <span>
                Subtotal: ${formatoPrecio(item.subtotal)}
              </span>

            </div>

            <div className="carrito-item-acciones">

              <div className="d-flex align-items-center gap-2">

                <button
                  className="btn btn-outline-secondary btn-sm"
                  aria-label={`Disminuir cantidad de ${item.nombre}`}
                  onClick={() =>
                    item.cantidad === 1
                      ? eliminarProducto(item.id)
                      : actualizarCantidad(item.id, item.cantidad - 1)
                  }
                >
                  −
                </button>

                <strong>{item.cantidad}</strong>

                <button
                  className="btn btn-outline-secondary btn-sm"
                  aria-label={`Aumentar cantidad de ${item.nombre}`}
                  onClick={() =>
                    actualizarCantidad(item.id, item.cantidad + 1)
                  }
                >
                  +
                </button>

              </div>

              <button
                className="btn-eliminar"
                onClick={() => eliminarProducto(item.id)}
              >
                Eliminar
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className="carrito-resumen">

        <h3>Total: ${formatoPrecio(totalPrecio)}</h3>

        <button className="btn-action">
          Proceder al Pago
        </button>

      </div>

    </div>
  );
}
