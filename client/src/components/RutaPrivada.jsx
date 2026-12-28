import {useContext} from "react"
import {Navigate, Outlet} from "react-router-dom"
import {AppContext} from "../context/AppContext.jsx"

export const INICIO = {
  admin: "/admin/inicio",
  recepcionista: "/recepcionista",
  jefeCarpintero: "/jefe",
  carpintero: "/carpintero",
  carpinteroLabrado: "/carpintero",
}

// Solo decide que pantalla mostrar: los permisos reales los controla la API.
function RutaPrivada({roles}) {
  const {user} = useContext(AppContext)
  if (user === undefined) return null
  if (!user) return <Navigate to="/" replace/>
  if (!roles.includes(user.rol)) return <Navigate to={INICIO[user.rol]} replace/>
  return <Outlet/>
}

export default RutaPrivada
