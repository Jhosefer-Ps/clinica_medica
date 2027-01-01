import { Router } from "express";

import {
  criarConsulta,
  buscarConsultas,
  buscarConsultaPorId,
  buscarConsultasDetalhadas,
  editarConsulta,
  excluirConsulta,
} from "../controller/consultaController.js";

const router = Router();

router.post("/", criarConsulta);
router.get("/", buscarConsultas);
router.get("/buscarDetalhada", buscarConsultasDetalhadas);
router.get("/:id", buscarConsultaPorId);
router.put("/:id", editarConsulta);
router.delete("/:id", excluirConsulta);

export default router;
