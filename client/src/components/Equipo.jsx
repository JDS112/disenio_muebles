/* eslint-disable react/prop-types */
import {useQuery} from "react-query"
import {getUsers} from "../api/userApi.js"
import {ROLES} from "../formato.js"
import Avatar from "./Avatar.jsx"

// Los carpinteros como miembros de un servidor: su presencia es su disponibilidad.
function Equipo() {
  const {data, isError} = useQuery("users", getUsers)
  const carpinteros = data?.data.filter(user => user.rol.startsWith("carpintero")) ?? []
  const grupos = [["Disponibles", "Disponible"], ["Ocupados", "Ocupado"]]
  return (
    <div className="h-full overflow-y-auto px-2 py-5">
      {isError && <p className="px-2 text-sm">No se pudo cargar el equipo.</p>}
      {data && !carpinteros.length && <p className="px-2 text-sm text-tenue">Todavía no hay carpinteros. Agregalos desde Empleados.</p>}
      {grupos.map(([titulo, estado]) => {
        const miembros = carpinteros.filter(user => user.estado === estado)
        return miembros.length > 0 && (
          <section key={estado} className="mb-6">
            <h2 className="mb-1 px-2 text-sm font-semibold !text-tenue">{titulo}: {miembros.length}</h2>
            <ul>
              {miembros.map(user => (
                <li key={user.uid} className="flex items-center gap-3 px-2 py-1.5">
                  <Avatar nombre={user.username} uid={user.uid} estado={user.estado}/>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate font-medium text-titulo">{user.username}</span>
                    <span className="block truncate text-xs text-tenue">{ROLES[user.rol]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

export default Equipo
