import { Router } from "express";

import {
  criarPaciente,
  listarTodosPacientes,
  buscarPacientePorId,
  editarPaciente,
  excluirPaciente,
} from "../controller/pacienteController.js";

const router = Router();

router.post("/", criarPaciente);
router.get("/", listarTodosPacientes);
router.get("/:id", buscarPacientePorId);
router.put("/:id", editarPaciente);
router.delete("/:id", excluirPaciente);

export default router;
