import mongoose from "mongoose";

const clienteSchema = mongoose.Schema({
    uid: {
        type: Number,
        unique: true,
    },
    nombre: {
        type: String,
        required: true,
    },
    domicilio: {
        type: String,
        required: true,
    },
    telefono: {
        type: String,
        required: true,
    }
})

clienteSchema.statics.generateCustomId = async function () {
    const lastUser = await this.findOne({}, {}, { sort: { 'uid': -1 } });
    const count = lastUser ? lastUser.uid : 0;
    return count+1 ;
  };
const clienteMoldel = mongoose.model('Cliente', clienteSchema)
export default clienteMoldel