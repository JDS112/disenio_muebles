import mongoose from "mongoose"

const pedidoSchema = mongoose.Schema({
    nroPedido: {
        type: Number,
        unique: true,
    },
    idCliente: {
        type: String,
        required: true,
    },
    idMueble: {
        type: String,
        required: true,
    },
    cantidad: {
        type: String,
        required: true,
    },
    fechaPedido: {
        type: String,
        required: true,
    },
    fechaEntrega: {
        type: String,
        required: true,
    },
    seña: {
        type: String,
        required: true,
    },
    estado: {
        type: String,
        required: true,
    },
    carpintero: {
        type: String,
        required: false,
    },
    labrado: {
        type: String,
        required: true,
    }

})

pedidoSchema.statics.generateNroPedido = async function () {
    const lastPedido = await this.findOne({}, {}, { sort: { 'nroPedido': -1 } });
    const count = lastPedido ? lastPedido.nroPedido : 0;
    return count+1 ;
  };
const pedidoModel = mongoose.model('Pedido', pedidoSchema)
export default pedidoModel