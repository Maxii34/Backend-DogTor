import Turnos from "../models/Turnos.js";

export const crearTurno = async (req, res) => {
  try {
    const nuevoTurno = new Turnos(req.body);
    const turnoGuardado = await nuevoTurno.save();

    res.status(201).json({
      message: "Turno creado exitosamente",
      turno: turnoGuardado,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear el turno" });
  }
};

export const listarTurnos = async (req, res) => {
  try {
    const turnos = await Turnos.find();
    res.status(200).json(turnos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al listar los turnos" });
  }
};

export const borrarTurno = async (req, res) => {
  try {
    console.log(req.params.id);
    const turnoBorrado = await Turnos.findByIdAndDelete(req.params.id);
    if (!turnoBorrado) {
      res.status(404).json({ message: "El turno no fue encontrado" });
    }
    res.status(200).json({ message: "El turno fue borrado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al borrar el turno" });
  }
};

export const turnoEditado = async (req, res) => {
  try {
    console.log(req.params.id);
    const TurnoAdcualizado = await Turnos.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!TurnoAdcualizado) {
      res.status(404).json({ message: "El turno no fue encontrado" });
    }
    res.status(200).json({ message: "El turno fue editado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al editar el turno" });
  }
};

export const obtenerTurno = async (req, res) => {
  try {
    console.log(req.params.id);
    const turnoObtenido = await Turnos.findById(req.params.id);
    if (!turnoObtenido) {
      res.status(404).json({ message: "El turno no fue encontrado" });
    }
    res.status(200).json(turnoObtenido);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener el turno" });
  }
};

export const turnosPaginados = async (req, res) => {
  try {
    console.log(req.query);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    if (page < 1 || limit < 1) {
      return res
        .status(400)
        .json({ message: "Parámetros de página inválidos" });
    }

    const maxLimit = Math.min(limit, 50);
    const skip = (page - 1) * maxLimit;

    const [turnosSolt, totalTurnos] = await Promise.all([
      Turnos.find().skip(skip).limit(maxLimit),
      Turnos.countDocuments(),
    ]);

    const totalPaginas = Math.ceil(totalTurnos / maxLimit);

    res.status(200).json({
      turnos: turnosSolt,
      paginaActual: page,
      totalTurnos,
      cantidadPaginas: totalPaginas,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al obtener los turnos paginados" });
  }
};