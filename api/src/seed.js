import mongoose from "mongoose"
import bcrypt from "bcrypt"
import {connect} from "./db.js"
import userModel from "./models/user.js"
import clienteModel from "./models/cliente.js"
import muebleModel from "./models/mueble.js"
import pedidoModel from "./models/pedido.js"

// Carga datos ficticios. Solo corre sobre una base sin usuarios.
if (!process.env.SEED_PASSWORD || process.env.SEED_PASSWORD.length < 8) {
    console.error("Defini SEED_PASSWORD en .env (minimo 8 caracteres)")
    process.exit(1)
}
await connect()
if (await userModel.countDocuments()) {
    console.error("La base ya tiene usuarios: no se cargo nada")
    process.exit(1)
}

const password = await bcrypt.hash(process.env.SEED_PASSWORD, 10)
const usuarios = [
    ["Administracion", "admin@example.com", "admin", "Disponible"],
    ["Recepcion", "recepcion@example.com", "recepcionista", "Disponible"],
    ["Jefatura", "jefe@example.com", "jefeCarpintero", "Disponible"],
    ["Carpinteria", "carpintero@example.com", "carpintero", "Ocupado"],
    ["Carpinteria 2", "carpintero2@example.com", "carpintero", "Disponible"],
    ["Labrado", "labrado@example.com", "carpinteroLabrado", "Disponible"],
]
await userModel.create(usuarios.map(([username, email, rol, estado], i) => ({uid: i + 1, username, email, rol, estado, password})))
await clienteModel.create([
    {uid: 1, nombre: "Cliente Uno", domicilio: "Calle Ejemplo 100", telefono: "555-0101"},
    {uid: 2, nombre: "Cliente Dos", domicilio: "Calle Ejemplo 200", telefono: "555-0102"},
    {uid: 3, nombre: "Cliente Tres", domicilio: "Calle Ejemplo 300", telefono: "555-0103"},
])
await muebleModel.create([
    {uid: 1, descripcion: "Mesa de comedor", tamañoSugerido: "180 x 90 cm", labrado: "No", precio: "320000"},
    {uid: 2, descripcion: "Biblioteca", tamañoSugerido: "200 x 120 cm", labrado: "No", precio: "280000"},
    {uid: 3, descripcion: "Silla tallada", tamañoSugerido: "45 x 45 cm", labrado: "Si", precio: "110000"},
])
await pedidoModel.create([
    {nroPedido: 1, idCliente: "1", idMueble: "1", cantidad: "1", fechaPedido: "2026-12-01", fechaEntrega: "2027-01-15", seña: "100000", estado: "En Proceso", carpintero: "4", labrado: "No"},
    {nroPedido: 2, idCliente: "2", idMueble: "2", cantidad: "2", fechaPedido: "2026-12-10", fechaEntrega: "2027-01-25", seña: "150000", estado: "Pendiente", labrado: "No"},
    {nroPedido: 3, idCliente: "3", idMueble: "3", cantidad: "6", fechaPedido: "2026-12-12", fechaEntrega: "2027-02-05", seña: "200000", estado: "Pendiente", labrado: "Si"},
])
console.log("Datos de prueba cargados:", usuarios.map(([, email]) => email).join(", "))
await mongoose.disconnect()
