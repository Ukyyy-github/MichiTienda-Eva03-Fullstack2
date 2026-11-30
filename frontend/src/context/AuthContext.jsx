import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { login as apiLogin, registrar as apiRegistrar, renovarSesion } from '../services/api';
import { getSession, saveSession, clearSession, isExpired } from '../services/session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true); // true mientras se restaura la sesión

  // Al cargar o recargar la página se recupera la sesión guardada.
  useEffect(() => {
    let activo = true;

    const restaurar = async () => {
      const guardada = getSession();

      if (guardada?.accessToken && !isExpired(guardada.accessToken)) {
        if (activo) setUsuario(guardada.usuario);
      } else if (guardada?.refreshToken && !isExpired(guardada.refreshToken, 0)) {
        try {
          await renovarSesion(); // access token vencido: se renueva con el refresh token
          if (activo) setUsuario(getSession()?.usuario ?? null);
        } catch {
          clearSession();
        }
      } else {
        clearSession();
      }
      if (activo) setCargando(false);
    };

    restaurar();

    // api.js avisa cuando la sesión ya no se puede renovar
    const alCerrar = () => setUsuario(null);
    window.addEventListener('auth:logout', alCerrar);
    return () => {
      activo = false;
      window.removeEventListener('auth:logout', alCerrar);
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const d = await apiLogin(email, password);
    const datosUsuario = { id: d.id, email: d.email, nombre: d.nombre, rol: d.rol };
    saveSession({
      accessToken: d.accessToken,
      refreshToken: d.refreshToken,
      usuario: datosUsuario
    });
    setUsuario(datosUsuario);
    return datosUsuario;
  }, []);

  const registrar = useCallback((datos) => apiRegistrar(datos), []);

  const logout = useCallback(() => {
    clearSession();
    setUsuario(null);
  }, []);

  const tieneRol = (...roles) => !!usuario && roles.includes(usuario.rol);

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, registrar, logout, tieneRol }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
