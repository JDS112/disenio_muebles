/* eslint-disable react/prop-types */
import {useState} from "react"
import {useQuery} from "react-query"
import {deleteCliente, getClientes} from "../../api/clienteApi.js"
import {todos, useCanales} from "../../canales.js"
import AccionesFila from "../../components/AccionesFila.jsx"
import BotonCrear from "../../components/BotonCrear.jsx"
import Consulta from "../../components/Consulta.jsx"
import Eliminar from "../../components/Eliminar.jsx"
import Panel from "../../components/Panel.jsx"
import Tabla from "../../components/Tabla.jsx"
import Vacio from "../../components/Vacio.jsx"
import {FormCliente, FormPedido} from "../../components/formularios.jsx"

const CANALES = [{id: "", nombre: "Todos los clientes", filtro: todos}]
const COLUMNAS = [
  {titulo: "Nombre", valor: c => c.nombre},
  {titulo: "Domicilio", valor: c => c.domicilio},
  {titulo: "Teléfono", valor: c => c.telefono},
  {titulo: "ID", valor: c => c.uid},
]

// Recepcion puede cargar clientes y pedidos, pero no editar ni eliminar.
function ClientePage({recepcion}) {
  const consulta = useQuery("clientes", getClientes)
  const {canal, canales} = useCanales(CANALES, consulta.data?.data)
  const [dialogo, setDialogo] = useState(null)
  const cerrar = () => setDialogo(null)
  return (
    <Panel titulo="Clientes" canales={canales} canal={canal} acciones={<>
      <BotonCrear secundario={recepcion} onClick={() => setDialogo({tipo: "form"})}>Nuevo cliente</BotonCrear>
      {recepcion && <BotonCrear onClick={() => setDialogo({tipo: "pedido"})}>Nuevo pedido</BotonCrear>}
    </>}>
      <Consulta consulta={consulta}>{clientes => (
        <Tabla nombre="clientes" columnas={COLUMNAS} filas={clientes} clave="uid"
          vacio={<Vacio icono="cliente" titulo="Todavía no hay clientes">Agregá el primero para poder cargarle pedidos.</Vacio>}
          acciones={recepcion ? undefined : cliente => <AccionesFila nombre={cliente.nombre} alEditar={() => setDialogo({tipo: "form", fila: cliente})} alEliminar={() => setDialogo({tipo: "eliminar", fila: cliente})}/>}/>
      )}</Consulta>
      {dialogo?.tipo === "form" && <FormCliente editar={dialogo.fila} alCerrar={cerrar}/>}
      {dialogo?.tipo === "pedido" && <FormPedido alCerrar={cerrar}/>}
      {dialogo?.tipo === "eliminar" && <Eliminar tipo="cliente" nombre={dialogo.fila.nombre} borrar={() => deleteCliente(dialogo.fila.uid)} alCerrar={cerrar}/>}
    </Panel>
  )
}

export default ClientePage
