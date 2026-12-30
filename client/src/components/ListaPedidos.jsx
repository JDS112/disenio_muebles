/* eslint-disable react/prop-types */
import Icono from "./Icono.jsx"
import Estado from "./Estado.jsx"
import {dinero, fecha, nombreCliente, nombreMueble, plazo} from "../formato.js"

function ListaPedidos({pedidos, accion, propios}) {
  return (
    <ul className="py-2">
      {pedidos.map(pedido => {
        const tiempo = plazo(pedido)
        return (
          <li key={pedido.nroPedido} className="flex gap-4 px-4 py-4 transition-colors duration-150 hover:bg-barra/25 sm:px-6">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-realce text-titulo"><Icono nombre="mueble"/></span>
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h2 className="break-words font-semibold">{nombreMueble(pedido)}</h2>
                  <span className="text-sm text-tenue">pedido #{pedido.nroPedido}</span>
                  <Estado>{pedido.estado}</Estado>
                  {pedido.labrado === "Si" && <Estado>Labrado</Estado>}
                </div>
                <p className="mt-0.5 break-words">{pedido.cantidad} {pedido.cantidad === "1" ? "unidad" : "unidades"} para {nombreCliente(pedido)}{!propios && pedido.nombreCarpintero && <>, a cargo de {pedido.nombreCarpintero}</>}</p>
                <p className="mt-0.5 text-sm text-tenue">
                  {tiempo && <span className={`font-semibold ${tiempo.clase}`}>{tiempo.texto}. </span>}
                  Pedido el {fecha(pedido.fechaPedido)}, entrega el {fecha(pedido.fechaEntrega)}. Seña: {dinero(pedido.seña)}
                </p>
              </div>
              {accion?.(pedido)}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default ListaPedidos
