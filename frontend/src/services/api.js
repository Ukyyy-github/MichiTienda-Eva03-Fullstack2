const API_URL = import.meta.env.VITE_API_URL;

export const obtenerProductos = async () => {
  const response = await fetch(`${API_URL}/api/productos`);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const datos = await response.json();

  const productos = Array.isArray(datos)
    ? datos
    : datos.value;

  if (!Array.isArray(productos)) {
    throw new Error("Formato de productos incorrecto");
  }

  return productos.map(producto => ({
    ...producto,
    precio: Number(producto.precio),
    img: producto.imagenUrl
  }));
};

export const obtenerCategorias = async () => {
  const response = await fetch(`${API_URL}/api/categorias`);

  if (!response.ok) {
    throw new Error("Error al obtener las categorías");
  }

  const datos = await response.json();

  const categorias = Array.isArray(datos)
    ? datos
    : datos.value;

  if (!Array.isArray(categorias)) {
    throw new Error("Formato de categorías incorrecto");
  }

  return categorias;
};
