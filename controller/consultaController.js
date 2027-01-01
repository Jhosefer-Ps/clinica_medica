import { Consulta } from "../model/consulta.js";
import {
  cadastrarConsulta,
  listarConsultas,
  listarConsultaId,
  listarConsultasDetalhadas,
  atualizarConsulta,
  deletarConsulta,
} from "../repository/consultaRepository.js";

import { listarMedicoId } from "../repository/medicoRepository.js";

import { listarPacienteId } from "../repository/pacienteRepository.js";

export async function criarConsulta(req, res) {
  try {
    const { data_consulta, descricao, status, id_paciente, id_medico } =
      req.body;

    if (!data_consulta || !status || !id_paciente || !id_medico) {
      return res.status(400).json({
        mensagem:
          "Data de consulta, status, id do paciente e do medico são obrigatórios para o cadastro."
      });
    }

    const paciente = await listarPacienteId(id_paciente);
    const medico = await listarMedicoId(id_medico);

    if (!paciente) {
      return res.status(404).json({
        mensagem: "paciente não encontrado, verificar id do paciente."
      });
    }

    if (!medico) {
      return res.status(404).json({
        mensagem: "medico não encontrado, verificar id do medico."
      });
    }

    const consulta = new Consulta(
      data_consulta,
      descricao,
      status,
      id_paciente,
      id_medico,
    );

    consulta.validar();

    const id = await cadastrarConsulta(consulta);

    return res.status(201).json({
      id,
      consulta,
    });
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message,
    });
  }
}

export async function buscarConsultas(req, res) {
  try {
    const consultas = await listarConsultas();

    return res.status(200).json(consultas);
  } catch (erro) {
    return res.status(500).json({
      mensagem: "Erro interno do servidor."
    });
  }
}

export async function buscarConsultaPorId(req, res) {
  try {
    const id = Number(req.params.id);

    Consulta.validarId(id);

    const consulta = await listarConsultaId(id);

    if (!consulta) {
      return res.status(404).json({
        mensagem: "Consulta não encontrada."
      });
    }

    return res.status(200).json(consulta);
  } catch (erro) {
    console.error(erro);

    return res.status(500).json({
      mensagem: "Erro interno do servidor."
    });
  }
}

export async function buscarConsultasDetalhadas(req, res) {
  try {
    const consultas = await listarConsultasDetalhadas();

    return res.status(200).json(consultas);
  } catch (erro) {
    
    return res.status(500).json({
      mensagem : "Erro interno do servidor."
    })
  }
}

export async function editarConsulta(req, res) {
  try {
    const id = Number(req.params.id);

    Consulta.validarId(id);

    const { data_consulta, descricao, status, id_paciente, id_medico } =
      req.body;

    if (!data_consulta || !status || !id_paciente || !id_medico) {
      return res.status(400).json({
        mensagem:
          "data da consulta, status da consulta, id do paciente e do medico são obrigatórios!"
      });
    }

    const paciente = await listarPacienteId(id_paciente);
    const medico = await listarMedicoId(id_medico);

    if (!paciente) {
      return res.status(404).json({
        mensagem: "paciente não encontrado, verificar id do paciente."
      });
    }

    if (!medico) {
      return res.status(404).json({
        mensagem: "medico não encontrado, verificar id do medico."
      });
    }

    const consulta = new Consulta(
      data_consulta,
      descricao,
      status,
      id_paciente,
      id_medico,
    );
    
    consulta.validar();

    const linhas_afetadas = await atualizarConsulta(id, consulta);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "Consulta não encontrada, verificar o id para consulta."
      });
    }

    return res.status(200).json(consulta);
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message
    });
  }
}

export async function excluirConsulta(req, res) {
  try {
    const id = Number(req.params.id);

    Consulta.validarId(id);

    const linhas_afetadas = await deletarConsulta(id);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "Consulta não encontrada, verificar o id da consulta."
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      mensagem: "Erro interno no servidor."
    });
  }
}
