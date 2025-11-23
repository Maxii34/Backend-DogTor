import { Router } from "express";
import {
  crearTurno,
  listarTurnos,
  borrarTurno,
  turnoEditado,
  obtenerTurno,
  turnosPaginados,
} from "../controllers/productos.controllers.js";
import validacionIDTurnos from "../middlewares/validacionIDTurnos.js";
import validarTurnos from "../middlewares/ValidacionTurnos.js";
import validarToken from "../middlewares/validarToken.js";

const router = Router();

//http://localhost:3000/api/productos/
router.route("/")
.post([validarToken,validarTurnos], crearTurno)
.get(listarTurnos);
router.route("/paginacion")
.get(validarToken, turnosPaginados);
router.route("/:id")
  .delete([validarToken, validacionIDTurnos], borrarTurno)
  .put([validarToken, validacionIDTurnos, validarTurnos], turnoEditado)
  .get(validacionIDTurnos, obtenerTurno);

export default router;
