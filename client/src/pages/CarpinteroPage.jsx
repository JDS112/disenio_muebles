import {useContext, useState} from "react"
import {useQuery, useQueryClient} from "react-query"
import {finalizarPedido, getPedidos} from "../api/pedidoApi.js"
import {useCanales} from "../canales.js"
import Consulta from "../components/Consulta.jsx"
import {Confirmar} from "../components/Dialogo.jsx"
import ListaPedidos from "../components/ListaPedidos.jsx"
import Panel from "../components/Panel.jsx"
import Vacio from "../components/Vacio.jsx"
import {AppContext} from "../context/AppContext.jsx"
import {nombreMueble} from "../formato.js"

const CANALES = [
  {id: "", nombre: "Para hacer", filtro: p => p.estado === "En Proceso"},
  {id: "terminados", nombre: "Terminados", filtro: p => p.estado === "Finalizado" || p.estado === "Retirado"},
]

function CarpinteroPage() {
  const consulta = useQuery("pedidos", getPedidos)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const [pedido, setPedido] = useState(null)
  const {avisar} = useContext(AppContext)
  const cache = useQueryClient()
  return (
    <Panel titulo="Mis pedidos" canales={canales} canal={canal}>
      <Consulta consulta={consulta}>{() => visibles.length
        ? <ListaPedidos propios pedidos={visibles} accion={pedido => pedido.estado === "En Proceso" && <button className="boton-accion max-sm:min-h-12" onClick={() => setPedido(pedido)}>Marcar terminado</button>}/>
        : <Vacio icono={canal ? "pedido" : "listo"} titulo={canal ? "Todavía no terminaste pedidos" : "Sin pedidos asignados"}>{canal ? "Cuando marques uno como terminado, queda guardado acá." : "Cuando el jefe te asigne un pedido, lo vas a ver acá."}</Vacio>
      }</Consulta>
      {pedido && (
        <Confirmar titulo="Marcar como terminado" accion="Marcar terminado" alCerrar={() => setPedido(null)} alConfirmar={async () => {
          await finalizarPedido(pedido.nroPedido)
          cache.invalidateQueries()
          avisar(`Pedido #${pedido.nroPedido} terminado`)
        }}>
          ¿Terminaste <strong className="text-titulo">{nombreMueble(pedido)}</strong> (pedido #{pedido.nroPedido})? Vas a quedar disponible para que te asignen otro.
        </Confirmar>
      )}
    </Panel>
  )
}

export default CarpinteroPage
