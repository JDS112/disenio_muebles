import mongoose from "mongoose";

// Evita que un filtro reciba operadores de MongoDB enviados por el cliente, como {"$ne": null}.
mongoose.set("sanitizeFilter", true)

export const connect = () => mongoose.connect(process.env.MONGO_URI)
