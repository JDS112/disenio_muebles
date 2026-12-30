import {useQuery} from "react-query"
import {Link} from "react-router-dom"
import {getPedidos} from "../../api/pedidoApi.js"
import {useCanales} from "../../canales.js"
import Consulta from "../../components/Consulta.jsx"
import ListaPedidos from "../../components/ListaPedidos.jsx"
import Panel from "../../components/Panel.jsx"
import Vacio from "../../components/Vacio.jsx"

const activo = p => p.estado === "Pendiente" || p.estado === "En Proceso"
const CANALES = [
  {id: "", nombre: "Próximas entregas", filtro: activo},
  {id: "atrasados", nombre: "Atrasados", filtro: p => activo(p) && p.fechaEntrega < new Date().toLocaleDateString("en-CA")},
  {id: "sin-asignar", nombre: "Sin asignar", filtro: p => p.estado === "Pendiente"},
]

function HomePage() {
  const consulta = useQuery("pedidos", getPedidos)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const ordenados = [...visibles].sort((a, b) => a.fechaEntrega.localeCompare(b.fechaEntrega))
  return (
    <Panel titulo="Inicio" canales={canales} canal={canal} equipo
      pie={<p className="mt-8 px-2 text-xs leading-relaxed text-tenue">Proyecto desarrollado por: John Soliz</p>}>
      <Consulta consulta={consulta}>{pedidos => {
        if (ordenados.length) return <ListaPedidos pedidos={ordenados}/>
        if (pedidos.length) return <Vacio icono="listo" titulo="Nada pendiente por acá">No hay pedidos en esta lista.</Vacio>
        return (
          <>
            <Vacio icono="pedido" titulo="Prepará el taller">Para que un pedido llegue al carpintero hacen falta cuatro cosas.</Vacio>
            <ol className="max-w-lg list-inside list-decimal space-y-3 px-4 marker:text-tenue sm:px-6">
              {[["/admin/mueble", "Cargá los muebles del catálogo"], ["/admin/empleado", "Agregá a los carpinteros"], ["/admin/cliente", "Registrá un cliente"], ["/admin/pedido", "Tomá el primer pedido"]].map(([ruta, texto]) => (
                <li key={ruta}><Link to={ruta} className="font-medium text-accion-claro underline underline-offset-4 hover:text-titulo">{texto}</Link></li>
              ))}
            </ol>
          </>
        )
      }}</Consulta>
    </Panel>
  )
}

export default HomePage
