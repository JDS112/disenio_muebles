/* eslint-disable react/prop-types */
import {useState} from "react"
import {useQuery} from "react-query"
import {deleteMueble, getMuebles} from "../../api/muebleApi.js"
import {todos, useCanales} from "../../canales.js"
import AccionesFila from "../../components/AccionesFila.jsx"
import BotonCrear from "../../components/BotonCrear.jsx"
import Consulta from "../../components/Consulta.jsx"
import Eliminar from "../../components/Eliminar.jsx"
import Estado from "../../components/Estado.jsx"
import Panel from "../../components/Panel.jsx"
import Tabla from "../../components/Tabla.jsx"
import Vacio from "../../components/Vacio.jsx"
import {FormMueble, FormPedido} from "../../components/formularios.jsx"
import {dinero} from "../../formato.js"

const CANALES = [
  {id: "", nombre: "Todos los muebles", filtro: todos},
  {id: "labrados", nombre: "Labrados", filtro: m => m.labrado === "Si"},
  {id: "lisos", nombre: "Sin labrar", filtro: m => m.labrado !== "Si"},
]
const COLUMNAS = [
  {titulo: "Descripción", valor: m => m.descripcion},
  {titulo: "Tamaño", valor: m => m.tamañoSugerido},
  {titulo: "Labrado", valor: m => m.labrado, ver: m => m.labrado === "Si" ? <Estado>Labrado</Estado> : "No"},
  {titulo: "Precio", valor: m => m.precio, ver: m => dinero(m.precio)},
  {titulo: "ID", valor: m => m.uid},
]

function MueblesPage({recepcion}) {
  const consulta = useQuery("muebles", getMuebles)
  const {canal, canales, visibles} = useCanales(CANALES, consulta.data?.data)
  const [dialogo, setDialogo] = useState(null)
  const cerrar = () => setDialogo(null)
  return (
    <Panel titulo="Muebles" canales={canales} canal={canal} acciones={recepcion
      ? <BotonCrear onClick={() => setDialogo({tipo: "pedido"})}>Nuevo pedido</BotonCrear>
      : <BotonCrear onClick={() => setDialogo({tipo: "form"})}>Nuevo mueble</BotonCrear>}>
      <Consulta consulta={consulta}>{muebles => (
        <Tabla key={canal} nombre="muebles" columnas={COLUMNAS} filas={visibles} clave="uid"
          vacio={muebles.length
            ? <Vacio icono="mueble" titulo="No hay muebles de este tipo">Elegí “Todos los muebles” para ver el catálogo completo.</Vacio>
            : <Vacio icono="mueble" titulo="El catálogo está vacío">{recepcion ? "Administración tiene que cargar los muebles antes de tomar pedidos." : "Agregá el primer mueble para poder incluirlo en un pedido."}</Vacio>}
          acciones={recepcion ? undefined : mueble => <AccionesFila nombre={mueble.descripcion} alEditar={() => setDialogo({tipo: "form", fila: mueble})} alEliminar={() => setDialogo({tipo: "eliminar", fila: mueble})}/>}/>
      )}</Consulta>
      {dialogo?.tipo === "form" && <FormMueble editar={dialogo.fila} alCerrar={cerrar}/>}
      {dialogo?.tipo === "pedido" && <FormPedido alCerrar={cerrar}/>}
      {dialogo?.tipo === "eliminar" && <Eliminar tipo="mueble" nombre={dialogo.fila.descripcion} borrar={() => deleteMueble(dialogo.fila.uid)} alCerrar={cerrar}/>}
    </Panel>
  )
}

export default MueblesPage
