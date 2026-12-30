---
name: Diseño de Muebles
colors:
  barra: "#1e1f22"
  panel: "#2b2d31"
  fondo: "#313338"
  realce: "#3b3d44"
  linea: "#414349"
  titulo: "#f2f3f5"
  cuerpo: "#dbdee1"
  tenue: "#b0b4bc"
  accion: "#5865f2"
  marca: "#f6e58d"
  ok: "#57d28f"
  espera: "#f5bd4f"
  peligro: "#c9303a"
---

# Design

## Idea
El taller como un servidor de Discord: las secciones son servidores, los estados del pedido son canales y los carpinteros son miembros con presencia (verde disponible, ámbar ocupado). Identidad propia: nunca el logo ni la marca de Discord.

## Color
Los valores viven en `client/tailwind.config.js`.
- Capas de más oscura a más clara: `barra` (íconos y campos), `panel` (canales, equipo, pie de diálogos), `fondo` (contenido), `realce` (hover y botón secundario).
- `accion` solo para la acción principal y la selección. `peligro` solo para eliminar y errores.
- `marca`, el amarillo de la animación del sillón, solo para el ícono, el login y la etiqueta Labrado.
- Estados: Pendiente `espera`, En Proceso `accion`, Finalizado `ok`, Retirado gris. Siempre con texto, nunca solo color.

## Tipografía
Sans del sistema. Encabezado 18px, filas 14 a 16px, apoyo 12 a 14px. Números tabulares en las tablas.

## Estructura (`Panel.jsx`)
Barra de 72px, canales de 240px con el usuario abajo, contenido y equipo de 240px. Debajo de 1024px la navegación pasa a un cajón; debajo de 1280px, también el equipo, y las tablas se apilan. El canal elegido va en la URL (`?ver=`).

## Componentes
- `Tabla`: administración. Busca, ordena y descarga CSV.
- `ListaPedidos`: trabajo del día (inicio, jefe, carpintero), como mensajes y sin tarjetas.
- `Formulario` y `Confirmar`, sobre `<dialog>` nativo. Los errores se muestran adentro.
- `Vacio`: dice qué falta y cómo seguir.
- `.boton-accion`, `.boton-suave`, `.boton-peligro`, `.boton-icono` y `.campo` en `index.css`.
- `Icono`: un solo trazo de 1.8. Sin emojis.

## Movimiento
Entre 150 y 200ms, solo para cambios de estado. Se anula con `prefers-reduced-motion`.

## Textos
Español con voseo. Los botones nombran la acción ("Asignar pedido"); los errores dicen cómo seguir.
