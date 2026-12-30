import {useState} from "react"
import {useQuery} from "react-query"
import {getPedidos} from "../api/pedidoApi.js"
import {useCanales} from "../canales.js"
import AsignarCarpintero from "../components/AsignarCarpintero.jsx"
import Consulta from "../components/Consulta.jsx"
import ListaPedidos from "../components/ListaPedidos.jsx"
import Panel from "../components/Panel.jsx"
import Vacio from "../components/Vacio.jsx"

const CANALES = [
  {id: "", nombre: "Pedidos pendientes", filtro: p => p.estado === "Pendiente"},
  {id: "en-proceso", nombre: "En proceso", filtro: p => p.estado === "En Proceso"},
  {id: "finalizados", nombre: "Finalizados", filtro: p => p.estado === "Finalizado"},
]

function JefePage() {
  const consulta = useQuery("pedidos", getPedidos)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const [pedido, setPedido] = useState(null)
  const ordenados = [...visibles].sort((a, b) => a.fechaEntrega.localeCompare(b.fechaEntrega))
  return (
    <Panel titulo="Pedidos" canales={canales} canal={canal} equipo>
      <Consulta consulta={consulta}>{() => ordenados.length
        ? <ListaPedidos pedidos={ordenados} accion={pedido => pedido.estado === "Pendiente" && <button className="boton-accion" onClick={() => setPedido(pedido)}>Asignar carpintero</button>}/>
        : <Vacio icono="listo" titulo={canal ? "No hay pedidos en esta lista" : "No hay pedidos pendientes"}>{canal ? "Los pedidos aparecen acá a medida que avanza el taller." : "Cuando recepción cargue uno nuevo, lo vas a ver acá."}</Vacio>
      }</Consulta>
      {pedido && <AsignarCarpintero pedido={pedido} alCerrar={() => setPedido(null)}/>}
    </Panel>
  )
}

export default JefePage
