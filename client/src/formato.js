export const ROLES = {
  admin: "Administrador",
  recepcionista: "Recepcionista",
  jefeCarpintero: "Jefe de carpinteros",
  carpintero: "Carpintero",
  carpinteroLabrado: "Carpintero de labrado",
}

export const ESTADOS = ["Pendiente", "En Proceso", "Finalizado", "Retirado"]

const aFecha = texto => new Date(`${texto}T00:00`)

export const fecha = texto => {
  const valor = aFecha(texto)
  return isNaN(valor) ? texto : valor.toLocaleDateString("es", {day: "numeric", month: "short", year: "numeric"})
}

export const dinero = texto => {
  const valor = Number(texto)
  return texto === "" || isNaN(valor) ? texto : "$ " + valor.toLocaleString("es-AR")
}

// Solo tiene sentido mientras el pedido no esta terminado.
export const plazo = ({estado, fechaEntrega}) => {
  if (estado !== "Pendiente" && estado !== "En Proceso") return null
  const dias = Math.round((aFecha(fechaEntrega) - new Date().setHours(0, 0, 0, 0)) / 86400000)
  if (isNaN(dias)) return null
  if (dias < 0) return {texto: dias === -1 ? "Atrasado 1 día" : `Atrasado ${-dias} días`, clase: "text-peligro-claro"}
  if (dias === 0) return {texto: "Se entrega hoy", clase: "text-espera"}
  return {texto: dias === 1 ? "Falta 1 día" : `Faltan ${dias} días`, clase: dias <= 7 ? "text-espera" : "text-tenue"}
}

export const nombreMueble = pedido => pedido.mueble ?? `Mueble ${pedido.idMueble} (eliminado)`
export const nombreCliente = pedido => pedido.cliente ?? `Cliente ${pedido.idCliente} (eliminado)`
