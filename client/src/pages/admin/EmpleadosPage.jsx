import {useContext, useState} from "react"
import {useQuery} from "react-query"
import {deleteEmpleado, getUsers} from "../../api/userApi.js"
import {todos, useCanales} from "../../canales.js"
import AccionesFila from "../../components/AccionesFila.jsx"
import Avatar from "../../components/Avatar.jsx"
import BotonCrear from "../../components/BotonCrear.jsx"
import Consulta from "../../components/Consulta.jsx"
import Eliminar from "../../components/Eliminar.jsx"
import Panel from "../../components/Panel.jsx"
import Tabla from "../../components/Tabla.jsx"
import Vacio from "../../components/Vacio.jsx"
import {FormEmpleado} from "../../components/formularios.jsx"
import {AppContext} from "../../context/AppContext.jsx"
import {ROLES} from "../../formato.js"

const CANALES = [
  {id: "", nombre: "Todo el personal", filtro: todos},
  {id: "oficina", nombre: "Oficina", filtro: u => u.rol === "admin" || u.rol === "recepcionista"},
  {id: "taller", nombre: "Taller", filtro: u => u.rol !== "admin" && u.rol !== "recepcionista"},
]
const COLUMNAS = [
  {titulo: "Nombre", valor: u => u.username, ver: u => <span className="flex items-center gap-3"><Avatar nombre={u.username} uid={u.uid}/><span className="min-w-0 break-words">{u.username}</span></span>},
  {titulo: "Rol", valor: u => ROLES[u.rol]},
  {titulo: "Correo", valor: u => u.email, ver: u => <span className="break-all">{u.email}</span>},
  {titulo: "ID", valor: u => u.uid},
]

function EmpleadosPage() {
  const {user} = useContext(AppContext)
  const consulta = useQuery("users", getUsers)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const [dialogo, setDialogo] = useState(null)
  const cerrar = () => setDialogo(null)
  return (
    <Panel titulo="Empleados" canales={canales} canal={canal} equipo acciones={<BotonCrear onClick={() => setDialogo({tipo: "form"})}>Nuevo empleado</BotonCrear>}>
      <Consulta consulta={consulta}>{() => (
        <Tabla key={canal} nombre="empleados" columnas={COLUMNAS} filas={visibles} clave="uid"
          vacio={<Vacio icono="equipo" titulo="No hay nadie en este grupo">Agregá un empleado y elegí su rol para que aparezca acá.</Vacio>}
          // Sin eliminar en la fila propia: borrarse a uno mismo deja el sistema sin acceso.
          acciones={fila => <AccionesFila nombre={fila.username} alEditar={() => setDialogo({tipo: "form", fila})} alEliminar={fila.uid === user.uid ? undefined : () => setDialogo({tipo: "eliminar", fila})}/>}/>
      )}</Consulta>
      {dialogo?.tipo === "form" && <FormEmpleado editar={dialogo.fila} alCerrar={cerrar}/>}
      {dialogo?.tipo === "eliminar" && <Eliminar tipo="empleado" nombre={dialogo.fila.username} borrar={() => deleteEmpleado(dialogo.fila.uid)} alCerrar={cerrar}/>}
    </Panel>
  )
}

export default EmpleadosPage
