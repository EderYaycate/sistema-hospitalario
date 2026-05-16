import { Router } from "express";
import {
  crearRol,
  obtenerRoles,
  obtenerRol,
  actualizarRol,
  eliminarRol
} from "../controllers/rolController.js";

const router = Router();

router.post("/", crearRol);
router.get("/", obtenerRoles);
router.get("/:id", obtenerRol);
router.put("/:id", actualizarRol);
router.delete("/:id", eliminarRol);

export default router; 
