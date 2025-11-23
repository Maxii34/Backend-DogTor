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
    const page = req.query.page || 1;
    const limit = req.query.limit || 10;
    const skip = (page - 1) * limit;

    const [turnosSolt, totalTurnos] = await Promise.all([
      Turnos.find().skip(skip).limit(limit),
      Turnos.countDocuments(),
    ]);

    res.status(200).json({
      turnos: turnosSolt,
      paginaActual: page,
      totalTurnos,
      cantidadPaginas: Math.ceil(totalTurnos / limit),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al obtener los turnos paginados" });
  }
};
