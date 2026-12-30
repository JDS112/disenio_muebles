# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Personal de una mueblería. Administración y recepción trabajan en PC; el jefe de carpinteros y los carpinteros también entran desde el celular, en el taller.

## Product Purpose
Llevar cada pedido desde que entra hasta que el carpintero lo termina. Cada rol ve solo lo que necesita.

## Operating Context
- Recepción carga clientes y pedidos.
- El jefe asigna cada pedido pendiente a un carpintero disponible; los muebles labrados solo van a carpinteros de labrado.
- El carpintero ve sus pedidos y los marca como terminados.
- Administración gestiona muebles, empleados, clientes y pedidos.

## Capabilities and Constraints
- Estados del pedido: Pendiente, En Proceso, Finalizado, Retirado.
- Un carpintero está Disponible u Ocupado; la API lo decide al asignar y al finalizar.
- Los permisos los controla la API; el cliente solo decide qué mostrar.

## Brand Commitments
- Interfaz con la estructura de Discord (barra de íconos, canales, contenido, miembros), con nombre e identidad propios. Nunca usar el logo ni la marca de Discord.
- Crédito: "Proyecto desarrollado por: John Soliz".

## Evidence on Hand
- `client/src/assets/mueble.gif`, animación propia usada en el login.
- `api/src/seed.js` carga datos ficticios. No hay clientes ni testimonios reales.

## Product Principles
1. Un pedido se entiende sin buscar IDs: cliente, mueble y fecha a la vista.
2. La disponibilidad del equipo se ve antes de asignar.
3. Lo que no se puede deshacer se confirma.
4. Los errores se explican donde ocurren.
