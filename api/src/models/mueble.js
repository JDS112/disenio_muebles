import mongoose from "mongoose"

const muebleSchema = mongoose.Schema({
    uid: {
        type: Number,
        unique: true,
    },
    descripcion: {
        type: String, 
        required: true,
    },
    tamañoSugerido: {
        type: String,
        required: true,
    },
    labrado: {
        type: String,
        required: true,
    },
    precio: {
        type: String,
        required: true,
    },
})
muebleSchema.statics.generateCustomId = async function () {
    const lastUser = await this.findOne({}, {}, { sort: { 'uid': -1 } });
    const count = lastUser ? lastUser.uid : 0;
    return count+1 ;
  };
const muebleModel = mongoose.model("Mueble", muebleSchema)
export default muebleModel