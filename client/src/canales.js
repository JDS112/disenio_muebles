import {useSearchParams} from "react-router-dom"

// canales: {id, nombre, filtro}. El primero es el que se ve al entrar y lleva id "".
export const useCanales = (canales, filas = []) => {
  const [parametros] = useSearchParams()
  const actual = canales.find(c => c.id === parametros.get("ver")) ?? canales[0]
  return {
    canal: actual.id,
    canales: canales.map(({id, nombre, filtro}) => ({id, nombre, cantidad: filas.filter(filtro).length})),
    visibles: filas.filter(actual.filtro),
  }
}

export const todos = () => true
