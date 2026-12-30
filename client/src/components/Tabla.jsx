/* eslint-disable react/prop-types */
import {useState} from "react"
import Icono from "./Icono.jsx"

const comparar = new Intl.Collator("es", {numeric: true, sensitivity: "base"}).compare
const normalizar = texto => String(texto ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

// Una celda que empieza con estos caracteres se ejecutaria como formula al abrir el archivo en Excel.
const celdaCsv = valor => `"${String(valor ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`

const descargarCsv = (nombre, columnas, filas) => {
  const lineas = [columnas.map(c => celdaCsv(c.titulo)), ...filas.map(fila => columnas.map(c => celdaCsv(c.valor(fila))))]
  const enlace = document.createElement("a")
  enlace.href = URL.createObjectURL(new Blob(["\ufeff" + lineas.map(l => l.join(",")).join("\r\n")], {type: "text/csv"}))
  enlace.download = `${nombre}.csv`
  enlace.click()
  URL.revokeObjectURL(enlace.href)
}

// columnas: {titulo, valor(fila), ver?(fila)}. La primera identifica la fila y da el orden inicial.
function Tabla({nombre, columnas, filas, clave, acciones, vacio, recientesPrimero = false}) {
  const [busqueda, setBusqueda] = useState("")
  const [orden, setOrden] = useState({columna: columnas[0].titulo, desc: recientesPrimero})
  if (!filas.length) return vacio

  const texto = normalizar(busqueda.trim())
  const {valor: valorOrden} = columnas.find(c => c.titulo === orden.columna)
  const visibles = filas
    .filter(fila => columnas.some(c => normalizar(c.valor(fila)).includes(texto)))
    .sort((a, b) => comparar(valorOrden(a) ?? "", valorOrden(b) ?? "") * (orden.desc ? -1 : 1))
  return (
    <div>
      <div className="flex items-center gap-2 px-4 py-3 sm:px-6">
        <label className="relative block w-full max-w-xs">
          <span className="sr-only">Buscar en {nombre}</span>
          <Icono nombre="buscar" className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-tenue"/>
          <input type="search" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar" className="campo !h-10 !pl-9"/>
        </label>
        <button className="boton-icono" aria-label="Descargar CSV" title="Descargar CSV" onClick={() => descargarCsv(nombre, columnas, visibles)}><Icono nombre="descargar"/></button>
      </div>
      {visibles.length === 0
        ? <p className="px-4 py-6 sm:px-6">Nada coincide con “{busqueda}”.</p>
        : (
          <table role="table" className="w-full text-left text-sm max-xl:block">
            <thead role="rowgroup" className="max-xl:sr-only">
              <tr role="row" className="border-b border-linea">
                {columnas.map(({titulo}) => {
                  const activa = orden.columna === titulo
                  return (
                    <th role="columnheader" key={titulo} aria-sort={activa ? (orden.desc ? "descending" : "ascending") : undefined} className="px-2 py-1 first:pl-4">
                      <button className="flex min-h-9 items-center gap-1 whitespace-nowrap rounded px-2 font-semibold text-tenue hover:text-titulo" onClick={() => setOrden({columna: titulo, desc: activa && !orden.desc})}>
                        {titulo}
                        <Icono nombre={activa && orden.desc ? "bajar" : "subir"} className={`h-4 w-4 ${activa ? "" : "invisible"}`}/>
                      </button>
                    </th>
                  )
                })}
                {acciones && <th role="columnheader"><span className="sr-only">Acciones</span></th>}
              </tr>
            </thead>
            <tbody role="rowgroup" className="max-xl:block">
              {visibles.map(fila => (
                <tr role="row" key={fila[clave]} className="border-b border-linea/60 transition-colors duration-150 hover:bg-realce/50 max-xl:relative max-xl:block max-xl:px-4 max-xl:py-3 sm:max-xl:px-6">
                  {columnas.map(({titulo, valor, ver}, i) => (
                    <td role="cell" key={titulo} className={`px-4 py-2 tabular-nums first:pl-6 max-xl:flex max-xl:gap-3 max-xl:p-0 max-xl:py-0.5 max-xl:first:pl-0 ${i === 0 ? "font-semibold text-titulo max-xl:pr-24 max-xl:text-base" : ""}`}>
                      {i > 0 && <span aria-hidden="true" className="w-24 shrink-0 text-tenue xl:hidden">{titulo}</span>}
                      <span className="min-w-0 break-words">{ver ? ver(fila) : valor(fila)}</span>
                    </td>
                  ))}
                  {acciones && <td role="cell" className="whitespace-nowrap py-1 pr-4 text-right max-xl:absolute max-xl:right-2 max-xl:top-1 max-xl:p-0">{acciones(fila)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        )}
    </div>
  )
}

export default Tabla
