import muebleModel from "../models/mueble.js"
import {responderError} from "../errores.js"

export const addMueble = async(req, res) => {
    try {
        const {descripcion, tamañoSugerido, labrado, precio} = req.body
        const newMueble = new muebleModel({
            uid: await muebleModel.generateCustomId(),
            descripcion: descripcion,
            tamañoSugerido: tamañoSugerido,
            labrado: labrado,
            precio: precio,
        })

        const muebleSaved = await newMueble.save()
        res.json(muebleSaved)
    } catch (error) {
        responderError(res, error, "Error al crear el mueble")
    }
}

export const getMuebles = async(req, res) =>{
    try {
        const muebles = await muebleModel.find()
        res.json(muebles)
    } catch (error) {
        responderError(res, error, "Error al obtener los muebles")
    }
}

export const deleteMueble = async (req, res) => {
    try {
        const uid = req.params.uid;
        const mueble = await muebleModel.findOneAndDelete({uid: uid});
        if(!mueble){
            return res.status(404).json({error: "Mueble no encontrado"})
        }

        res.json({message: "Mueble eliminado correctamente"})
    } catch (error) {
        responderError(res, error, "Error al eliminar el mueble")
    }
}

export const updateMueble = async (req, res) => {
    const uid = req.params.uid;
    const { descripcion, tamañoSugerido, labrado, precio } = req.body;

    try {
        const muebleFound = await muebleModel.findOne({ uid: uid });
  
        if (!muebleFound) {
            return res.status(404).json({ error: "Mueble no encontrado" });
        }
      
        muebleFound.descripcion = descripcion || muebleFound.descripcion
        muebleFound.tamañoSugerido= tamañoSugerido || muebleFound.tamañoSugerido
        muebleFound.labrado = labrado || muebleFound.labrado
        muebleFound.precio = precio || muebleFound.precio
        const updatedMueble = await muebleFound.save();
  
        res.json(updatedMueble);
    } catch (error) {
        responderError(res, error, "Error al actualizar el mueble")
    }
}