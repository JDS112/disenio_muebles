/* eslint-disable react/prop-types */
import {useContext, useState} from "react"
import {useQuery, useQueryClient} from "react-query"
import {asignarPedido} from "../api/pedidoApi.js"
import {getUsers} from "../api/userApi.js"
import {mensajeError} from "../api/axios.js"
import {AppContext} from "../context/AppContext.jsx"
import {nombreMueble, ROLES} from "../formato.js"
import Avatar from "./Avatar.jsx"
import {Dialogo, PieDialogo} from "./Dialogo.jsx"

function AsignarCarpintero({pedido, alCerrar}) {
  const {data, isError} = useQuery("users", getUsers)
  const cache = useQueryClient()
  const {avisar} = useContext(AppContext)
  const [elegido, setElegido] = useState(null)
  const [error, setError] = useState("")
  const [enviando, setEnviando] = useState(false)
  const rol = pedido.labrado === "Si" ? "carpinteroLabrado" : "carpintero"
  const disponibles = data?.data.filter(user => user.rol === rol && user.estado === "Disponible")

  const asignar = async e => {
    e.preventDefault()
    setEnviando(true)
    setError("")
    try {
      await asignarPedido(pedido.nroPedido, elegido.uid)
      avisar(`Pedido #${pedido.nroPedido} asignado a ${elegido.username}`)
      alCerrar()
    } catch (error) {
      setError(mensajeError(error))
      setElegido(null)
      setEnviando(false)
    }
    cache.invalidateQueries()
  }
  return (
    <Dialogo titulo={`Asignar pedido #${pedido.nroPedido}`} alCerrar={alCerrar}>
      <form onSubmit={asignar}>
        <fieldset className="px-6 pb-6">
          <legend className="mb-3">{nombreMueble(pedido)}. {pedido.labrado === "Si" ? "Lleva labrado: solo puede tomarlo un carpintero de labrado." : "Elegí quién lo va a hacer."}</legend>
          {isError && <p role="alert">No se pudo cargar el equipo. Cerrá esta ventana y probá de nuevo.</p>}
          {!data && !isError && <p role="status">Cargando el equipo…</p>}
          {disponibles?.length === 0 && <p>Ahora no hay ningún {ROLES[rol].toLowerCase()} disponible. Se liberan al terminar su pedido.</p>}
          {disponibles?.map(user => (
            <label key={user.uid} className="flex min-h-14 cursor-pointer items-center gap-3 rounded px-3 transition-colors duration-150 hover:bg-realce has-[:checked]:bg-accion/25 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accion-claro">
              <input type="radio" name="carpintero" className="h-5 w-5" checked={elegido?.uid === user.uid} onChange={() => setElegido(user)}/>
              <Avatar nombre={user.username} uid={user.uid} estado={user.estado}/>
              <span className="min-w-0 truncate font-medium text-titulo">{user.username}</span>
            </label>
          ))}
        </fieldset>
        <PieDialogo error={error}>
          <button type="button" className="boton-suave" onClick={alCerrar}>Cancelar</button>
          <button type="submit" className="boton-accion" disabled={!elegido || enviando}>Asignar pedido</button>
        </PieDialogo>
      </form>
    </Dialogo>
  )
}

export default AsignarCarpintero
