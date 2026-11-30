import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/templates/MainLayout/MainLayout';

import { Home } from './pages/Home';
import { Productos } from './pages/Productos';
import { ProductoDetalle } from './pages/ProductoDetalle';
import { Carrito } from './pages/Carrito';
import { Admin } from './pages/Admin';
import { Login } from './pages/Login';
import { Contactos } from './pages/Contactos';
import { Locales } from './pages/Locales';
import { Terminos } from './pages/Terminos';
import { Registro } from './pages/Registro';
import { RutaProtegidaAdmin } from './routes/RutaProtegidaAdmin';

export default function App() {
  return (
    <Router>
      <Routes>

        <Route
          path="/admin"
          element={
            <RutaProtegidaAdmin>
              <Admin />
            </RutaProtegidaAdmin>
          }
        />

        <Route
          path="/*"
          element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/productos/:id" element={<ProductoDetalle />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/contactos" element={<Contactos />} />
                <Route path="/locales" element={<Locales />} />
                <Route path="/terminos" element={<Terminos />} />
              </Routes>
            </MainLayout>
          }
        />

      </Routes>
    </Router>
  );
}
