import { Router } from "express";

import {
  criarMedico,
  buscarMedicos,
  buscarMedicoPorId,
  editarMedico,
  excluirMedico,
} from "../controller/medicoController.js";

const router = Router();

router.post("/", criarMedico);
router.get("/", buscarMedicos);
router.get("/:id", buscarMedicoPorId);
router.put("/:id", editarMedico);
router.delete("/:id", excluirMedico);

export default router;
