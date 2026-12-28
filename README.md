# Sistema de gestión para una mueblería

Aplicación full stack para llevar los pedidos de una mueblería, desde que entran hasta que el carpintero los termina. Cada rol ve solo lo que necesita.

| Rol | Qué puede hacer |
| --- | --- |
| Administrador | Gestionar muebles, empleados, clientes y pedidos |
| Recepcionista | Cargar clientes y pedidos |
| Jefe de carpinteros | Asignar cada pedido pendiente a un carpintero disponible |
| Carpintero | Ver sus pedidos asignados y marcarlos como terminados |

**Stack:** React, Vite, Tailwind CSS, React Query, Node.js, Express, MongoDB Atlas y Mongoose.

## Cómo correrlo

Requisitos: Node.js 22.12 o superior y un cluster de MongoDB Atlas.

```bash
# API
cd api
npm install
cp .env.example .env   # completar MONGO_URI (Atlas), JWT_SECRET y SEED_PASSWORD
npm run seed           # datos de prueba (solo sobre una base vacía)
npm start

# Cliente, en otra terminal
cd client
npm install
npm run dev            # http://localhost:5173
```

El seed crea `admin@example.com`, `recepcion@example.com`, `jefe@example.com`, `carpintero@example.com`, `carpintero2@example.com` y `labrado@example.com`, todos con la contraseña de `SEED_PASSWORD`.

## Seguridad

- Sesión con JWT en una cookie `HttpOnly` y `SameSite=Strict`.
- La API controla el rol en cada ruta; el cliente solo decide qué pantalla mostrar.
- Contraseñas con bcrypt, que nunca salen en una respuesta.
- Límite de intentos en el login y reCAPTCHA opcional, verificado en el servidor.
- La asignación de carpinteros es atómica: dos pedidos simultáneos no pueden tomar al mismo.

## Tests

```bash
cd api
npm test   # usa una base temporal en un MongoDB local, nunca la de Atlas
```
