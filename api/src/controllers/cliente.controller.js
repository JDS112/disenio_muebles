import clienteModel from "../models/cliente.js"
import {responderError} from "../errores.js"

// Los registros viejos pueden conservar datos de tarjeta: solo se devuelven estos campos.
const CAMPOS = "uid nombre domicilio telefono"

export const addCliente = async (req, res) => {
    try {
        const {nombre, domicilio, telefono} = req.body
        const newCliente = new clienteModel({
            uid: await clienteModel.generateCustomId(),
            nombre: nombre,
            domicilio: domicilio,
            telefono: telefono,
        })

        const clienteSaved = await newCliente.save()

        res.json(clienteSaved)
    } catch (error) {
        responderError(res, error, "Error al crear el cliente")
    }
}

export const getClientes = async (req, res) => {
    try {
        const clientes = await clienteModel.find().select(CAMPOS);
        res.json(clientes)
    } catch (error) {
        responderError(res, error, "Error al obtener los clientes")
    }
}

export const deleteCliente = async (req, res) => {
    try {
        const uid = req.params.uid;
        const cliente = await clienteModel.findOneAndDelete({uid: uid});
        if(!cliente){
            return res.status(404).json({error: "Cliente no encontrado"})
        }

        res.json({message: "Cliente eliminado correctamente"})
    } catch (error) {
        responderError(res, error, "Error al eliminar el cliente")
    }
}

export const updateCliente = async (req, res) => {
    const uid = req.params.uid;
    const {nombre, domicilio, telefono} = req.body;

    try {
        const clienteFound = await clienteModel.findOne({ uid: uid }).select(CAMPOS);
  
        if (!clienteFound) {
            return res.status(404).json({ error: "Cliente no encontrado" });
        }
      
        clienteFound.nombre = nombre || clienteFound.nombre
        clienteFound.domicilio = domicilio || clienteFound.domicilio
        clienteFound.telefono = telefono || clienteFound.telefono
        const updatedCliente = await clienteFound.save();
  
        res.json(updatedCliente);
    } catch (error) {
        responderError(res, error, "Error al actualizar el cliente")
    }
}