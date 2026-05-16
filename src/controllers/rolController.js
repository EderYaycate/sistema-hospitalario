import Rol from "../models/Rol.js";

// CREAR
export const crearRol = async (req, res) => {
  try {
    const rol = await Rol.create(req.body);
    return res.status(201).json({ ok: true, data: rol });
  } catch (error) {
    return res.status(400).json({ ok: false, mensaje: error.message });
  }
};

// LISTAR
export const obtenerRoles = async (req, res) => {
  try {
    const roles = await Rol.find();
    return res.json({ ok: true, data: roles });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: "Error del servidor" });
  }
};

// OBTENER POR ID
export const obtenerRol = async (req, res) => {
  try {
    const rol = await Rol.findById(req.params.id);
    if (!rol) return res.status(404).json({ ok: false, mensaje: "Rol no encontrado" });
    return res.json({ ok: true, data: rol });
  } catch (error) {
    return res.status(400).json({ ok: false, mensaje: "ID inválido" });
  }
};

// ACTUALIZAR
export const actualizarRol = async (req, res) => {
  try {
    const rol = await Rol.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!rol) return res.status(404).json({ ok: false, mensaje: "Rol no encontrado" });
    return res.json({ ok: true, data: rol });
  } catch (error) {
    return res.status(400).json({ ok: false, mensaje: error.message });
  }
};

// ELIMINAR
export const eliminarRol = async (req, res) => {
  try {
    const rol = await Rol.findByIdAndDelete(req.params.id);
    if (!rol) return res.status(404).json({ ok: false, mensaje: "Rol no encontrado" });
    return res.json({ ok: true, mensaje: "Rol eliminado" });
  } catch (error) {
    return res.status(400).json({ ok: false, mensaje: "ID inválido" });
  }
}; 
