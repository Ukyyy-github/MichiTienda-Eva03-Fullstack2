# ðŸ¾ Michi PanaderÃ­a â€” Tienda online (EvaluaciÃ³n Parcial 3, DSY1104)

AplicaciÃ³n web de tienda online con **frontend React (Vite)** y **backend Spring Boot** conectado a **PostgreSQL en Neon**.
Ambos se despliegan juntos en **un solo servicio de Render** (el backend sirve el frontend compilado).

Link desde Vercel: https://michitienda-cl.vercel.app/

## Estructura

```
backend/    API REST (Spring Boot 4, Java 21, JPA, Spring Security + JWT, Swagger)
frontend/   React + Vite + react-bootstrap
Dockerfile  Compila el frontend, lo incluye en el JAR del backend y arranca todo
```

## Roles y permisos

| Rol | QuÃ© puede hacer |
|---|---|
| **Administrador** | Acceso total: CRUD de productos y usuarios, ver Ã³rdenes, comprar. |
| **Vendedor** | Solo ver la lista de productos y su detalle, y la lista de Ã³rdenes y su detalle. Su vista no muestra nada mÃ¡s. |
| **Cliente** | Solo la tienda: ver productos, usar el carrito y comprar. |

Las restricciones se aplican en **dos capas**: el frontend oculta/redirige las pantallas no permitidas (`RutaProtegida`) y el backend rechaza igualmente las peticiones sin permiso (401 sin token, 403 con rol insuficiente).

## CÃ³mo funciona la seguridad

1. `POST /api/v1/auth/login` valida email y contraseÃ±a (BCrypt) y devuelve un **access token** (15 min) y un **refresh token** (7 dÃ­as), ademÃ¡s del rol.
2. El frontend guarda la sesiÃ³n en `localStorage` (`services/session.js`), por eso **sobrevive a recargas de pÃ¡gina**.
3. Cada llamada (`services/api.js`) envÃ­a `Authorization: Bearer <token>`. Si el token venciÃ³, se renueva solo con `POST /api/v1/auth/refresh`; si el refresh tambiÃ©n venciÃ³, se cierra la sesiÃ³n.
4. `JwtAuthFilter` valida el token en cada peticiÃ³n y `SecurityConfig` decide quÃ© rol accede a quÃ© ruta.

## Variables de entorno (Render)

| Variable | DescripciÃ³n |
|---|---|
| `DB_USER`, `DB_PASSWORD` | Credenciales de la base de datos en Neon |
| `DB_URL` *(opcional)* | URL JDBC de Neon (`jdbc:postgresql://.../neondb?sslmode=require`) |
| `JWT_SECRET` | Clave en **base64** de al menos 32 bytes |

## Preparar la base de datos (Neon)

Las tablas deben existir (`ddl-auto=validate`). AdemÃ¡s, crear el rol del vendedor una vez, desde el *SQL Editor* de Neon:

```sql
INSERT INTO roles (nombre) VALUES ('ROLE_VENDEDOR') ON CONFLICT (nombre) DO NOTHING;
```

Los usuarios Vendedor y Administrador se crean desde el panel de administraciÃ³n (ðŸž GestiÃ³n Usuarios).

## Ejecutar en local

```bash
# Backend (puerto 8080) â€” definir DB_USER, DB_PASSWORD y JWT_SECRET en el entorno
cd backend && ./mvnw spring-boot:run

# Frontend (puerto 5173) â€” /api se redirige al backend gracias a vite.config.js
cd frontend && npm install && npm run dev
```

## Despliegue en Render

*Web Service* con **Runtime = Docker**, **Root Directory** vacÃ­o (raÃ­z del repo) y **Dockerfile Path** `backend/Dockerfile`.
Health check: `/actuator/health`. La URL pÃºblica sirve la tienda en `/` y Swagger en `/swagger-ui/index.html`.

## API REST

Todas las rutas estÃ¡n versionadas bajo `/api/v1`. DocumentaciÃ³n interactiva en **`/swagger-ui/index.html`**
(botÃ³n *Authorize*: pegar el `accessToken` obtenido en `/api/v1/auth/login`).

| Recurso | Ruta | Acceso |
|---|---|---|
| AutenticaciÃ³n | `/api/v1/auth/login`, `/register`, `/refresh` | PÃºblico |
| Productos / CategorÃ­as / Locales | `GET /api/v1/productos`, `/categorias`, `/locales` | PÃºblico |
| Productos (crear, editar, eliminar) | `POST/PUT/DELETE /api/v1/productos` | Administrador |
| Usuarios y Roles | `/api/v1/usuarios`, `/api/v1/roles` | Administrador |
| Ã“rdenes (ver) | `GET /api/v1/boletas`, `/detalles-boleta` | Administrador, Vendedor |
| Ã“rdenes (comprar) | `POST /api/v1/boletas`, `/detalles-boleta` | Cliente, Administrador |

## Manual de usuario

### Cliente
1. **Registrarse:** menÃº *Registrar usuario* â†’ completar nombre, apellido, correo y contraseÃ±a (mÃ­nimo 6 caracteres).
2. **Iniciar sesiÃ³n:** menÃº *Iniciar sesiÃ³n*. La sesiÃ³n se mantiene aunque recargues la pÃ¡gina.
3. **Comprar:** en *Productos* usa *Agregar al Carrito*; en *Carrito* ajusta cantidades, elige el local de retiro y presiona **Proceder al Pago**. VerÃ¡s el nÃºmero de boleta.
4. **Cerrar sesiÃ³n:** botÃ³n *Cerrar sesiÃ³n* en la parte superior.

### Vendedor
Al iniciar sesiÃ³n entra directo a su panel: **Productos** (con *Ver detalle*) y **Ã“rdenes** (con *Ver detalle* de cada boleta). No tiene acceso a la tienda ni a la administraciÃ³n.

### Administrador
Al iniciar sesiÃ³n entra a `/admin`:
- **GestiÃ³n Productos:** crear, editar y eliminar productos (nombre, descripciÃ³n, precio, stock, categorÃ­a, imagen).
- **GestiÃ³n Usuarios:** crear usuarios con cualquier rol y eliminarlos.
- **Ã“rdenes:** ver todas las boletas y su detalle.
- *Volver a la Tienda* permite comprar como un cliente.

> Si intentas entrar a una pÃ¡gina que tu rol no permite, el sistema te redirige a tu pÃ¡gina de inicio.
