/* eslint-disable react/prop-types */
const ESTILOS = {
  "Pendiente": "bg-espera/15 text-espera",
  "En Proceso": "bg-accion/25 text-accion-claro",
  "Finalizado": "bg-ok/15 text-ok",
  "Retirado": "bg-realce text-tenue",
  "Labrado": "bg-marca/15 text-marca",
}

function Estado({children}) {
  return <span className={`inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-semibold ${ESTILOS[children] ?? "bg-realce text-tenue"}`}>{children}</span>
}

export default Estado
