import pedidoModel from "../models/pedido.js"
import userModel from "../models/user.js"
import clienteModel from "../models/cliente.js"
import muebleModel from "../models/mueble.js"
import {responderError} from "../errores.js"

export const addPedido = async(req, res) => {
    try {
        const{idCliente, idMueble, cantidad, fechaPedido, fechaEntrega, seña, estado, labrado} = req.body
        
        const newPedido = new pedidoModel({
            nroPedido: await pedidoModel.generateNroPedido(),
            idCliente: idCliente,
            idMueble: idMueble,
            cantidad: cantidad,
            fechaPedido: fechaPedido,
            fechaEntrega: fechaEntrega,
            seña: seña,
            estado: estado,
            labrado: labrado,
        })

        const pedidoSaved = await newPedido.save()
        res.json(pedidoSaved)
    } catch (error) {
        responderError(res, error, "Error al crear el pedido")
    }
}

export const getPedidos = async (req, res) => {
    try {
        const esCarpintero = req.user.rol.startsWith("carpintero")
        // shortcut: trae todos los nombres en cada pedido; pasar a $lookup si hay miles de clientes.
        const [pedidos, clientes, muebles, usuarios] = await Promise.all([
            pedidoModel.find(esCarpintero ? {carpintero: String(req.user.uid)} : {}).lean(),
            clienteModel.find({}, "uid nombre").lean(),
            muebleModel.find({}, "uid descripcion").lean(),
            userModel.find({}, "uid username").lean(),
        ])
        const nombres = (lista, campo) => new Map(lista.map(item => [String(item.uid), item[campo]]))
        const porCliente = nombres(clientes, "nombre")
        const porMueble = nombres(muebles, "descripcion")
        const porCarpintero = nombres(usuarios, "username")
        res.json(pedidos.map(pedido => ({
            ...pedido,
            cliente: porCliente.get(pedido.idCliente),
            mueble: porMueble.get(pedido.idMueble),
            nombreCarpintero: porCarpintero.get(pedido.carpintero),
        })))
    } catch (error) {
        responderError(res, error, "Error al obtener los pedidos")
    }
}

export const deletePedido = async(req, res) => {
    const nroPedido = req.params.nroPedido
    try {
        const pedido = await pedidoModel.findOneAndDelete({nroPedido: nroPedido})
        if(!pedido){
            return res.status(404).json({ error: "Pedido no encontrado" });
        }
        res.json({ message: "Pedido eliminado correctamente" });
    } catch (error) {
        responderError(res, error, "Error al eliminar el pedido")
    }
}
export const updatePedido = async(req, res) => {
    const nroPedido = req.params.nroPedido;
    const{idCliente, idMueble, cantidad, fechaPedido, fechaEntrega, seña, estado, carpintero , labrado} = req.body
    try {
        const pedidoFound = await pedidoModel.findOne({nroPedido:nroPedido});
        if(!pedidoFound) {
            return res.status(404).json({ error: "Pedido no encontrado" });
        }

        pedidoFound.idCliente = idCliente || pedidoFound.idCliente
        pedidoFound.idMueble = idMueble || pedidoFound.idMueble
        pedidoFound.cantidad = cantidad || pedidoFound.cantidad
        pedidoFound.fechaPedido = fechaPedido || pedidoFound.fechaPedido
        pedidoFound.fechaEntrega = fechaEntrega || pedidoFound.fechaEntrega
        pedidoFound.seña = seña || pedidoFound.seña
        pedidoFound.estado = estado || pedidoFound.estado
        pedidoFound.carpintero = carpintero || pedidoFound.carpintero
        pedidoFound.labrado = labrado || pedidoFound.labrado

        const updatedPedido = await pedidoFound.save()

        res.json(updatedPedido)
    } catch (error) {
        responderError(res, error, "Error al actualizar el pedido")
    } 
}

export const asignarPedido = async (req, res) => {
    const nroPedido = req.params.nroPedido
    try {
        const pedido = await pedidoModel.findOne({nroPedido, estado: "Pendiente"})
        if (!pedido) {
            return res.status(404).json({ error: "No hay un pedido pendiente con ese numero" })
        }
        // Se reserva al carpintero en una sola operacion para que dos asignaciones a la vez no lo tomen dos veces.
        const carpintero = await userModel.findOneAndUpdate({
            uid: req.body.carpintero,
            rol: pedido.labrado === "Si" ? "carpinteroLabrado" : "carpintero",
            estado: "Disponible",
        }, {estado: "Ocupado"})
        if (!carpintero) {
            return res.status(409).json({ error: "Ese carpintero no esta disponible para este pedido" })
        }
        const asignado = await pedidoModel.findOneAndUpdate(
            {nroPedido, estado: "Pendiente"},
            {carpintero: String(carpintero.uid), estado: "En Proceso"},
            {returnDocument: "after"},
        )
        if (!asignado) {
            await userModel.updateOne({_id: carpintero._id}, {estado: "Disponible"})
            return res.status(409).json({ error: "El pedido ya fue asignado" })
        }
        res.json(asignado)
    } catch (error) {
        responderError(res, error, "Error al asignar el pedido")
    }
}

export const finalizarPedido = async (req, res) => {
    try {
        const pedido = await pedidoModel.findOneAndUpdate(
            {nroPedido: req.params.nroPedido, carpintero: String(req.user.uid), estado: "En Proceso"},
            {estado: "Finalizado"},
            {returnDocument: "after"},
        )
        if (!pedido) {
            return res.status(404).json({ error: "No tenes un pedido en proceso con ese numero" })
        }
        await userModel.updateOne({_id: req.user._id}, {estado: "Disponible"})
        res.json(pedido)
    } catch (error) {
        responderError(res, error, "Error al finalizar el pedido")
    }
}
