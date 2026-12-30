/* eslint-disable react/prop-types */
import {useContext} from "react"
import {useQuery, useQueryClient} from "react-query"
import {AppContext} from "../context/AppContext.jsx"
import {addCliente, getClientes, updateCliente} from "../api/clienteApi.js"
import {addMueble, getMuebles, updateMueble} from "../api/muebleApi.js"
import {addPedido, updatePedido} from "../api/pedidoApi.js"
import {addEmpleado, updateEmpleado} from "../api/userApi.js"
import {ESTADOS, ROLES} from "../formato.js"
import {Dialogo} from "./Dialogo.jsx"
import Formulario from "./Formulario.jsx"

// Sin `editar`, el formulario crea; con un registro, lo modifica.
const useGuardar = mensaje => {
  const cache = useQueryClient()
  const {avisar} = useContext(AppContext)
  return async promesa => {
    await promesa
    cache.invalidateQueries()
    avisar(mensaje)
  }
}

const inicial = (campos, registro) => Object.fromEntries(campos.map(({nombre}) => [nombre, registro?.[nombre] ?? ""]))

export function FormCliente({editar, alCerrar}) {
  const guardar = useGuardar(editar ? "Cliente actualizado" : "Cliente agregado")
  const campos = [
    {nombre: "nombre", etiqueta: "Nombre", ancho: true},
    {nombre: "domicilio", etiqueta: "Domicilio"},
    {nombre: "telefono", etiqueta: "Teléfono", type: "tel"},
  ]
  return <Formulario titulo={editar ? "Editar cliente" : "Nuevo cliente"} accion={editar ? "Guardar cambios" : "Agregar cliente"}
    campos={campos} valores={inicial(campos, editar)} alCerrar={alCerrar}
    alGuardar={datos => guardar(editar ? updateCliente(editar.uid, datos) : addCliente(datos))}/>
}

export function FormMueble({editar, alCerrar}) {
  const guardar = useGuardar(editar ? "Mueble actualizado" : "Mueble agregado")
  const campos = [
    {nombre: "descripcion", etiqueta: "Descripción", ancho: true},
    {nombre: "tamañoSugerido", etiqueta: "Tamaño sugerido", placeholder: "180 x 90 cm"},
    {nombre: "precio", etiqueta: "Precio ($)", inputMode: "decimal"},
    {nombre: "labrado", etiqueta: "¿Lleva labrado?", opciones: [["No", "No"], ["Si", "Sí"]]},
  ]
  return <Formulario titulo={editar ? "Editar mueble" : "Nuevo mueble"} accion={editar ? "Guardar cambios" : "Agregar mueble"}
    campos={campos} valores={{...inicial(campos, editar), labrado: editar?.labrado ?? "No"}} alCerrar={alCerrar}
    alGuardar={datos => guardar(editar ? updateMueble(editar.uid, datos) : addMueble(datos))}/>
}

export function FormEmpleado({editar, alCerrar}) {
  const guardar = useGuardar(editar ? "Empleado actualizado" : "Empleado agregado")
  const roles = Object.entries(ROLES)
  const campos = [
    {nombre: "username", etiqueta: "Nombre", autoComplete: "off"},
    {nombre: "rol", etiqueta: "Rol", opciones: editar ? roles : [["", "Elegí un rol"], ...roles]},
    {nombre: "email", etiqueta: "Correo electrónico", type: "email", autoComplete: "off"},
    {
      nombre: "password", etiqueta: "Contraseña", type: "password", autoComplete: "new-password",
      placeholder: editar ? "Sin cambios" : "Mínimo 8 caracteres",
      reglas: {required: editar ? false : "Completá este campo", minLength: {value: 8, message: "Usá al menos 8 caracteres"}},
    },
  ]
  return <Formulario titulo={editar ? "Editar empleado" : "Nuevo empleado"} accion={editar ? "Guardar cambios" : "Agregar empleado"}
    campos={campos} valores={inicial(campos, editar)} alCerrar={alCerrar}
    alGuardar={datos => guardar(editar ? updateEmpleado(editar.uid, datos) : addEmpleado({...datos, estado: "Disponible"}))}/>
}

export function FormPedido({editar, alCerrar}) {
  const guardar = useGuardar(editar ? "Pedido actualizado" : "Pedido agregado")
  const clientes = useQuery("clientes", getClientes)
  const muebles = useQuery("muebles", getMuebles)
  const titulo = editar ? `Editar pedido #${editar.nroPedido}` : "Nuevo pedido"
  if (!clientes.data || !muebles.data) {
    return (
      <Dialogo titulo={titulo} alCerrar={alCerrar}>
        <p role="status" className="px-6 pb-6">{clientes.isError || muebles.isError ? "No se pudieron cargar los clientes y muebles. Cerrá esta ventana y probá de nuevo." : "Cargando clientes y muebles…"}</p>
      </Dialogo>
    )
  }
  const faltan = [!clientes.data.data.length && "un cliente", !muebles.data.data.length && "un mueble"].filter(Boolean)
  if (faltan.length) {
    return (
      <Dialogo titulo={titulo} alCerrar={alCerrar}>
        <p className="px-6 pb-6">Para cargar un pedido, primero tiene que haber {faltan.join(" y ")}.</p>
      </Dialogo>
    )
  }
  // Un pedido viejo puede apuntar a un registro borrado: se deja vacio para obligar a elegir otro.
  const lista = (datos, texto, invitacion) => [["", invitacion], ...datos.map(item => [String(item.uid), item[texto]])]
  const vigente = (datos, uid) => datos.some(item => String(item.uid) === uid) ? uid : ""
  const campos = [
    {nombre: "idCliente", etiqueta: "Cliente", opciones: lista(clientes.data.data, "nombre", "Elegí un cliente")},
    {nombre: "idMueble", etiqueta: "Mueble", opciones: lista(muebles.data.data, "descripcion", "Elegí un mueble")},
    {nombre: "cantidad", etiqueta: "Cantidad", inputMode: "numeric"},
    {nombre: "seña", etiqueta: "Seña ($)", inputMode: "decimal"},
    {nombre: "fechaPedido", etiqueta: "Fecha del pedido", type: "date"},
    {nombre: "fechaEntrega", etiqueta: "Fecha de entrega", type: "date"},
    {nombre: "estado", etiqueta: "Estado", opciones: ESTADOS.map(estado => [estado, estado])},
  ]
  const valores = editar
    ? {...inicial(campos, editar), idCliente: vigente(clientes.data.data, editar.idCliente), idMueble: vigente(muebles.data.data, editar.idMueble)}
    : {...inicial(campos), estado: "Pendiente", fechaPedido: new Date().toLocaleDateString("en-CA")}
  const enviar = datos => {
    const {labrado} = muebles.data.data.find(mueble => String(mueble.uid) === datos.idMueble)
    const pedido = {...datos, labrado}
    return guardar(editar ? updatePedido(editar.nroPedido, pedido) : addPedido(pedido))
  }
  return <Formulario titulo={titulo} accion={editar ? "Guardar cambios" : "Agregar pedido"} campos={campos} valores={valores} alCerrar={alCerrar} alGuardar={enviar}/>
}
