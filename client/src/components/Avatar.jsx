/* eslint-disable react/prop-types */
const COLORES = ["#3d49c7", "#1f6f4a", "#8a4b12", "#8b2f5c", "#1d6480", "#63429b"]

function Avatar({nombre, uid = 0, estado}) {
  const iniciales = nombre.trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase()
  return (
    <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{backgroundColor: COLORES[uid % COLORES.length]}} aria-hidden="true">
      {iniciales}
      {estado && <span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-[3px] border-panel ${estado === "Disponible" ? "bg-ok" : "bg-espera"}`}/>}
    </span>
  )
}

export default Avatar
