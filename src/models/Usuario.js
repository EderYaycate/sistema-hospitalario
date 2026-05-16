import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  contrasena: { type: String, required: true },
  roles: [{ type: mongoose.Schema.Types.ObjectId, ref: "Rol" }]
});

export default mongoose.model("Usuario", usuarioSchema); 
