import {useState} from "react"
import {useQuery} from "react-query"
import {deletePedido, getPedidos} from "../../api/pedidoApi.js"
import {todos, useCanales} from "../../canales.js"
import AccionesFila from "../../components/AccionesFila.jsx"
import BotonCrear from "../../components/BotonCrear.jsx"
import Consulta from "../../components/Consulta.jsx"
import Eliminar from "../../components/Eliminar.jsx"
import Estado from "../../components/Estado.jsx"
import Panel from "../../components/Panel.jsx"
import Tabla from "../../components/Tabla.jsx"
import Vacio from "../../components/Vacio.jsx"
import {FormPedido} from "../../components/formularios.jsx"
import {dinero, ESTADOS, fecha, nombreCliente, nombreMueble, plazo} from "../../formato.js"

const CANALES = [
  {id: "", nombre: "Todos los pedidos", filtro: todos},
  ...ESTADOS.map(estado => ({id: estado, nombre: estado, filtro: p => p.estado === estado})),
]
const COLUMNAS = [
  {titulo: "Pedido", valor: p => p.nroPedido, ver: p => `#${p.nroPedido}`},
  {titulo: "Mueble", valor: nombreMueble, ver: p => <><span className="text-titulo">{nombreMueble(p)}</span> <span className="whitespace-nowrap text-tenue">× {p.cantidad}</span></>},
  {titulo: "Cliente", valor: nombreCliente},
  {titulo: "Estado", valor: p => p.estado, ver: p => <Estado>{p.estado}</Estado>},
  {titulo: "Carpintero", valor: p => p.nombreCarpintero ?? "", ver: p => p.nombreCarpintero ?? <span className="text-tenue">Sin asignar</span>},
  {titulo: "Pedido el", valor: p => p.fechaPedido, ver: p => <span className="whitespace-nowrap">{fecha(p.fechaPedido)}</span>},
  {titulo: "Entrega", valor: p => p.fechaEntrega, ver: p => {
    const tiempo = plazo(p)
    return <><span className="whitespace-nowrap">{fecha(p.fechaEntrega)}</span>{tiempo && <span className={`block whitespace-nowrap text-xs ${tiempo.clase}`}>{tiempo.texto}</span>}</>
  }},
  {titulo: "Seña", valor: p => p.seña, ver: p => <span className="whitespace-nowrap">{dinero(p.seña)}</span>},
]

function PedidoPage() {
  const consulta = useQuery("pedidos", getPedidos)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const [dialogo, setDialogo] = useState(null)
  const cerrar = () => setDialogo(null)
  return (
    <Panel titulo="Pedidos" canales={canales} canal={canal} acciones={<BotonCrear onClick={() => setDialogo({tipo: "form"})}>Nuevo pedido</BotonCrear>}>
      <Consulta consulta={consulta}>{pedidos => (
        <Tabla key={canal} nombre="pedidos" columnas={COLUMNAS} filas={visibles} clave="nroPedido" recientesPrimero
          vacio={pedidos.length
            ? <Vacio icono="pedido" titulo="No hay pedidos en este estado">Cuando un pedido pase a “{canal}”, lo vas a ver acá.</Vacio>
            : <Vacio icono="pedido" titulo="Todavía no hay pedidos">Cargá el primero con “Nuevo pedido”. Vas a necesitar un cliente y un mueble.</Vacio>}
          acciones={fila => <AccionesFila nombre={`el pedido ${fila.nroPedido}`} alEditar={() => setDialogo({tipo: "form", fila})} alEliminar={() => setDialogo({tipo: "eliminar", fila})}/>}/>
      )}</Consulta>
      {dialogo?.tipo === "form" && <FormPedido editar={dialogo.fila} alCerrar={cerrar}/>}
      {dialogo?.tipo === "eliminar" && <Eliminar tipo="pedido" nombre={`el pedido #${dialogo.fila.nroPedido}`} borrar={() => deletePedido(dialogo.fila.nroPedido)} alCerrar={cerrar}/>}
    </Panel>
  )
}

export default PedidoPage
