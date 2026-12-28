import axios from "axios"

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    withCredentials:true
})

export const mensajeError = error => error.response?.data?.error || "No se pudo conectar con el servidor"

export const mostrarError = error => alert(mensajeError(error))

export default instance
