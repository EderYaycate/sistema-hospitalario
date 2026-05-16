import mongoose from "mongoose";

const rolSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  estado: { type: Boolean, default: true }
});

export default mongoose.model("Rol", rolSchema); 
