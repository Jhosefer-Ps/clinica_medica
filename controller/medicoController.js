import { json } from "express";
import { Medico } from "../model/medico.js";
import {
  cadastrarMedico,
  listarMedicos,
  listarMedicoId,
  atualizarMedico,
  deletarMedico,
} from "../repository/medicoRepository.js";

export async function criarMedico(req, res) {
  try {
    const { nome, crm, especialidade, telefone } = req.body;

    if (!nome || !crm || !especialidade || !telefone) {
      return res.status(400).json({
        mensagem:
          "Nome, crm, especialidade e telefone são obrigatórios o preenchimento",
      });
    }

    const medicos = await listarMedicos();

    for (let i = 0; i < medicos.length; i++) {
      if (medicos[i].crm === crm) {
        return res.status(409).json({
          mensagem: `Este CRM esta sendo usado por ${medicos[i].nome}, cujo id é ${medicos[i].id_medico}`,
        });
      }
    }

    const medico = new Medico(nome, crm, especialidade, telefone);

    medico.validar();

    const id = await cadastrarMedico(medico);

    return res.status(201).json({
      id,
      medico,
    });
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message,
    });
  }
}

export async function buscarMedicos(req, res) {
  try {
    const medicos = await listarMedicos();

    return res.status(200).json(medicos);
  } catch (erro) {
    return res.status(500).json({
      mensagem: "Erro interno do servidor.",
    });
  }
}

export async function buscarMedicoPorId(req, res) {
  try {
    const id = Number(req.params.id);

    Medico.validarId(id);

    const medico = await listarMedicoId(id);

    if (!medico) {
      return res.status(404).json({
        mensagem: "Medico não encontrado.",
      });
    }

    return res.status(200).json({ medico });
  } catch (erro) {
    console.error(erro);

    return res.status(500).json({
      mensagem: "Erro interno do servidor.",
    });
  }
}

export async function editarMedico(req, res) {
  try {
    const { nome, crm, especialidade, telefone } = req.body;

    if (!nome || !crm || !especialidade || !telefone) {
      return res.status(400).json({
        mensagem:
          "Nome, crm, especialidade e telefone são obrigarórios, certifique-se de preencher todos.",
      });
    }

    const id = Number(req.params.id);

    Medico.validarId(id);

    const medicos = await listarMedicos();

    for (let i = 0; i < medicos.length; i++) {
      if (medicos[i].crm === crm && medicos[i].id_medico !== id) {
        return res.status(409).json({
          mensagem: `Este CRM esta sendo usado por ${medicos[i].nome}, cujo id é ${medicos[i].id_medico}`,
        });
      }
    }

    const medico = new Medico(nome, crm, especialidade, telefone);

    medico.validar();

    const linhas_afetadas = await atualizarMedico(id, medico);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "Medico não encontrado.",
      });
    }

    return res.status(200).json(medico);
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message,
    });
  }
}

export async function excluirMedico(req, res) {
  try {
    const id = Number(req.params.id);

    Medico.validarId(id);

    const linhas_afetadas = await deletarMedico(id);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "Medico não encontrado.",
      });
    }

    return res.status(204).send();
  } catch (erro) {
    console.error(erro);

    return res.status(500).json({
      mensagem: "Erro interno do servidor.",
    });
  }
}
