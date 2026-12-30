/* eslint-disable react/prop-types */
const TRAZOS = {
  inicio: "M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5",
  mueble: "M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3zM6 18v2M18 18v2",
  equipo: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7M18.5 14.5A6 6 0 0 1 22 20v1",
  cliente: "M6 3h13v18H6zM3 7.5h3M3 12h3M3 16.5h3M12.5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 17a3.5 3.5 0 0 1 7 0",
  pedido: "M9 4H5v17h14V4h-4M9 2.5h6v4H9zM8.5 12h7M8.5 16h5",
  canal: "M5 9h15M4 15h15M10 4L8 20M16 4l-2 16",
  buscar: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  mas: "M12 5v14M5 12h14",
  editar: "M4 20l1-4.5L16.5 4 20 7.5 8.5 19zM14 6.5l3.5 3.5",
  borrar: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6",
  salir: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9",
  menu: "M4 6h16M4 12h16M4 18h16",
  cerrar: "M6 6l12 12M18 6L6 18",
  listo: "M5 12.5l4.5 4.5L19 7.5",
  descargar: "M12 4v11M7.5 11l4.5 4.5 4.5-4.5M4 20h16",
  subir: "M7 14l5-5 5 5",
  bajar: "M7 10l5 5 5-5",
}

function Icono({nombre, className = "h-5 w-5"}) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRAZOS[nombre]}/>
    </svg>
  )
}

export default Icono
