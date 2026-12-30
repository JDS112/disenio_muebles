import {test, before, after} from "node:test"
import assert from "node:assert/strict"
import {randomUUID} from "node:crypto"
import mongoose from "mongoose"
import bcrypt from "bcrypt"

// Usa una base propia y descartable. TEST_MONGO_URL permite apuntar a otro servidor.
process.env.MONGO_URI = `${process.env.TEST_MONGO_URL || "mongodb://127.0.0.1:27017"}/muebles_test_${randomUUID().slice(0, 8)}`
process.env.JWT_SECRET = randomUUID()
const {connect} = await import("../src/db.js")
const {default: app} = await import("../src/app.js")
const {default: User} = await import("../src/models/user.js")
const {default: Pedido} = await import("../src/models/pedido.js")
const {default: Cliente} = await import("../src/models/cliente.js")

const password = randomUUID()
let server, url
const cookies = {}

const api = async (method, path, {como, body} = {}) => {
    const res = await fetch(url + path, {
        method,
        headers: {"Content-Type": "application/json", ...(como && {Cookie: cookies[como]})},
        body: body && JSON.stringify(body),
    })
    return {status: res.status, body: await res.json(), cookie: res.headers.get("set-cookie")}
}
const pedido = (nroPedido, extra) => ({nroPedido, idCliente: "1", idMueble: "1", cantidad: "1", fechaPedido: "2026-01-01", fechaEntrega: "2026-02-01", seña: "1", estado: "Pendiente", labrado: "No", ...extra})

before(async () => {
    await connect()
    const hash = await bcrypt.hash(password, 4)
    const roles = ["admin", "recepcionista", "jefeCarpintero", "carpintero", "carpinteroLabrado"]
    await User.create(roles.map((rol, i) => ({uid: i + 1, username: rol, email: `${rol}@example.com`, rol, estado: "Disponible", password: hash})))
    server = app.listen(0, "127.0.0.1")
    await new Promise(r => server.once("listening", r))
    url = `http://127.0.0.1:${server.address().port}/api`
    for (const rol of roles) {
        const res = await api("POST", "/login", {body: {email: `${rol}@example.com`, password}})
        assert.equal(res.status, 200)
        assert.match(res.cookie, /HttpOnly/)
        assert.match(res.cookie, /SameSite=Strict/)
        cookies[rol] = res.cookie.split(";")[0]
    }
})
after(async () => {
    server?.close()
    await mongoose.connection.dropDatabase()
    await mongoose.disconnect()
})

const rutas = [
    ["GET", "/me", "admin recepcionista jefeCarpintero carpintero carpinteroLabrado"],
    ["POST", "/register", "admin"],
    ["GET", "/users", "admin jefeCarpintero"],
    ["PUT", "/users/999", "admin"],
    ["DELETE", "/users/999", "admin"],
    ["GET", "/getClientes", "admin recepcionista"],
    ["POST", "/addCliente", "admin recepcionista"],
    ["PUT", "/updateCliente/999", "admin"],
    ["DELETE", "/deleteCliente/999", "admin"],
    ["GET", "/getMuebles", "admin recepcionista"],
    ["POST", "/addMueble", "admin"],
    ["PUT", "/updateMueble/999", "admin"],
    ["DELETE", "/deleteMueble/999", "admin"],
    ["GET", "/getPedidos", "admin jefeCarpintero carpintero carpinteroLabrado"],
    ["POST", "/addPedido", "admin recepcionista"],
    ["PUT", "/updatePedido/999", "admin"],
    ["DELETE", "/deletePedido/999", "admin"],
    ["PUT", "/asignarPedido/999", "admin jefeCarpintero"],
    ["PUT", "/finalizarPedido/999", "carpintero carpinteroLabrado"],
]
test("cada ruta exige sesion y el rol correcto", async () => {
    for (const [method, path, permitidos] of rutas) {
        const body = method === "GET" ? undefined : {}
        assert.equal((await api(method, path, {body})).status, 401, `${method} ${path} sin sesion`)
        for (const rol of Object.keys(cookies)) {
            const {status} = await api(method, path, {como: rol, body})
            assert.equal(status !== 403, permitidos.split(" ").includes(rol), `${method} ${path} como ${rol}: ${status}`)
            assert.ok(status < 500, `${method} ${path} como ${rol}: ${status}`)
        }
    }
})

test("la contraseña no sale de la API y un token falso no sirve", async () => {
    const {body} = await api("GET", "/users", {como: "admin"})
    assert.equal(body.length, 5)
    assert.ok(body.every(u => !("password" in u)))
    assert.ok(!("password" in (await api("GET", "/me", {como: "admin"})).body))
    cookies.falso = "token=" + cookies.admin.slice(6, -4) + "AAAA"
    assert.equal((await api("GET", "/users", {como: "falso"})).status, 401)
    delete cookies.falso
})

test("editar un empleado no le cambia la contraseña y valida los datos", async () => {
    const nuevo = {username: "Nueva", email: "nueva@example.com", rol: "carpintero", estado: "Ocupado", password}
    const {status, body} = await api("POST", "/register", {como: "admin", body: nuevo})
    assert.equal(status, 201)
    assert.equal((await api("POST", "/register", {como: "admin", body: nuevo})).status, 409)
    assert.equal((await api("POST", "/register", {como: "admin", body: {...nuevo, email: "b@example.com", password: "corta"}})).status, 400)
    assert.equal((await api("POST", "/register", {como: "admin", body: {...nuevo, email: "c@example.com", rol: "dueño"}})).status, 400)
    assert.equal((await api("PUT", `/users/${body.uid}`, {como: "admin", body: {...body, username: "Editada", password: ""}})).status, 200)
    const login = await api("POST", "/login", {body: {email: nuevo.email, password}})
    assert.equal(login.status, 200)
    assert.equal(login.body.username, "Editada")
    cookies.nueva = login.cookie.split(";")[0]
    await api("DELETE", `/users/${body.uid}`, {como: "admin"})
    assert.equal((await api("GET", "/me", {como: "nueva"})).status, 401, "un usuario borrado pierde el acceso")
    delete cookies.nueva
})

test("los datos de tarjeta no se guardan ni se devuelven", async () => {
    await Cliente.collection.insertOne({uid: 50, nombre: "Viejo", domicilio: "x", telefono: "1", nroTarjeta: "0000"})
    const {body} = await api("POST", "/addCliente", {como: "recepcionista", body: {nombre: "A", domicilio: "B", telefono: "1", nroTarjeta: "0000"}})
    assert.ok(!("nroTarjeta" in body))
    const lista = await api("GET", "/getClientes", {como: "admin"})
    assert.equal(lista.body.length, 2)
    assert.ok(!JSON.stringify(lista.body).includes("nroTarjeta"))
    const editado = await api("PUT", "/updateCliente/50", {como: "admin", body: {nombre: "Editado"}})
    assert.deepEqual([editado.body.nombre, editado.body.domicilio, "nroTarjeta" in editado.body], ["Editado", "x", false])
})

test("editar un mueble guarda los cambios", async () => {
    const {body} = await api("POST", "/addMueble", {como: "admin", body: {descripcion: "Mesa", tamañoSugerido: "1m", labrado: "No", precio: "10"}})
    const editado = await api("PUT", `/updateMueble/${body.uid}`, {como: "admin", body: {precio: "20"}})
    assert.deepEqual([editado.body.descripcion, editado.body.tamañoSugerido, editado.body.precio], ["Mesa", "1m", "20"])
})

test("flujo del pedido: asignar, trabajar y finalizar", async () => {
    await Pedido.create([pedido(1), pedido(2), pedido(3, {labrado: "Si"})])
    const asignar = (nro, carpintero) => api("PUT", `/asignarPedido/${nro}`, {como: "jefeCarpintero", body: {carpintero}})
    assert.equal((await asignar(3, 4)).status, 409, "un pedido labrado necesita un carpintero de labrado")
    const simultaneas = await Promise.all([asignar(1, "4"), asignar(2, "4")])
    assert.deepEqual(simultaneas.map(r => r.status).sort(), [200, 409], "no se asigna dos veces al mismo carpintero")
    const nro = simultaneas.find(r => r.status === 200).body.nroPedido

    const propios = await api("GET", "/getPedidos", {como: "carpintero"})
    assert.deepEqual(propios.body.map(p => p.nroPedido), [nro], "el carpintero solo ve lo suyo")
    assert.equal((await api("PUT", `/finalizarPedido/${nro}`, {como: "carpinteroLabrado"})).status, 404)
    assert.equal((await api("PUT", `/finalizarPedido/${nro}`, {como: "carpintero"})).body.estado, "Finalizado")
    assert.equal((await User.findOne({uid: 4})).estado, "Disponible")
})

test("los pedidos traen nombres, sin exponer los datos de contacto del cliente", async () => {
    const {body: cliente} = await api("POST", "/addCliente", {como: "admin", body: {nombre: "Ana", domicilio: "Calle privada", telefono: "555"}})
    const {body: mueble} = await api("POST", "/addMueble", {como: "admin", body: {descripcion: "Banco", tamañoSugerido: "1m", labrado: "No", precio: "10"}})
    await Pedido.create([pedido(20, {idCliente: String(cliente.uid), idMueble: String(mueble.uid), carpintero: "4", estado: "En Proceso"}), pedido(21, {idCliente: "9999"})])
    const {body} = await api("GET", "/getPedidos", {como: "jefeCarpintero"})
    const conNombres = body.find(p => p.nroPedido === 20)
    assert.deepEqual([conNombres.cliente, conNombres.mueble, conNombres.nombreCarpintero], ["Ana", "Banco", "carpintero"])
    assert.ok(!JSON.stringify(body).includes("Calle privada"))
    assert.ok(!("cliente" in body.find(p => p.nroPedido === 21)), "un cliente borrado no rompe la lista")
})

// Va ultimo: agota el limite de intentos.
test("el login rechaza operadores de MongoDB y frena la fuerza bruta", async () => {
    assert.equal((await api("POST", "/login", {body: {email: {$ne: null}, password: {$ne: null}}})).status, 400)
    const estados = []
    for (let i = 0; i < 11; i++) estados.push((await api("POST", "/login", {body: {email: "admin@example.com", password: "incorrecta"}})).status)
    assert.equal(estados[0], 401)
    assert.equal(estados.at(-1), 429)
})
