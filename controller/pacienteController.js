import { json } from "express";
import { Paciente } from "../model/paciente.js";
import {
  listarPacientes,
  listarPacienteId,
  cadastrarPaciente,
  atualizarPaciente,
  deletarPaciente,
} from "../repository/pacienteRepository.js";

export async function criarPaciente(req, res) {
  try {
    const { nome, cpf, telefone, email, data_nascimento } = req.body;

    if (!nome || !cpf || !telefone || !email || !data_nascimento) {
      return res.status(400).json({
        mensagem: "Obrigatório preencher nome, cpf, email e data_nascimento.",
      });
    }

    const pacientes = await listarPacientes();

    for (let i = 0; i < pacientes.length; i++) {
      if (pacientes[i].cpf === cpf) {
        return res.status(409).json({
          mensagem: `O cpf está cadastrado no paciente ${pacientes[i].nome}, cujo nº de id é ${pacientes[i].id_paciente}.`,
        });
      }

      if (pacientes[i].email === email) {
        return res.status(409).json({
          mensagem: `O email está cadastrado no paciente ${pacientes[i].nome}, cujo nº de id é ${pacientes[i].id_paciente}.`,
        });
      }
    }

    const paciente = new Paciente(nome, cpf, telefone, email, data_nascimento);

    paciente.validar();

    const id = await cadastrarPaciente(paciente);

    return res.status(201).json({
      id_paciente: id,
      paciente,
    });
  } catch (erro) {
    console.error(erro); // mensagem de erro mais detalhada no terminal.

    return res.status(erro.status || 500).json({
      mensagem: erro.message, // somente titulo do erro pro cliente.
    });
  }
}

export async function listarTodosPacientes(req, res) {
  try {
    const pacientes = await listarPacientes();

    return res.status(200).json(pacientes);
  } catch (erro) {
    return res.status(500).json({
      mensagem: "Erro ao listar todos os pacientes.",
    });
  }
}

export async function buscarPacientePorId(req, res) {
  try {
    const id = Number(req.params.id);

    Paciente.validarId(id);

    const paciente = await listarPacienteId(id);

    if (!paciente) {
      return res.status(404).json({
        mensagem: "Paciente não encontrado.",
      });
    }

    return res.status(200).json(paciente);
  } catch (erro) {
    console.error(erro);

    return res.status(500).json({
      mensagem: "Erro interno no servidor.",
    });
  }
}

export async function editarPaciente(req, res) {
  try {
    const { nome, cpf, telefone, email, data_nascimento } = req.body;

    if (!nome || !cpf || !telefone || !email || !data_nascimento) {
      return res.status(400).json({
        mensagem: "Obrigatório preencher nome, cpf, email e data_nascimento.",
      });
    }
    const id = Number(req.params.id);
    Paciente.validarId(id);

    const pacientes = await listarPacientes();

    for (let i = 0; i < pacientes.length; i++) {
      if (pacientes[i].cpf === cpf && pacientes[i].id_paciente !== id) {
        return res.status(409).json({
          mensagem: `O cpf está cadastrado no paciente ${pacientes[i].nome}, cujo nº de id é ${pacientes[i].id_paciente}.`,
        });
      }

      if (pacientes[i].email === email && pacientes[i].id_paciente !== id) {
        return res.status(409).json({
          mensagem: `O email está cadastrado no paciente ${pacientes[i].nome}, cujo nº de id é ${pacientes[i].id_paciente}.`,
        });
      }
    }

    const paciente = new Paciente(nome, cpf, telefone, email, data_nascimento);
    paciente.validar();

    const linhas_afetadas = await atualizarPaciente(id, paciente);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "paciente não encontrado.",
      });
    }
    return res.status(200).json({
      mensagem: "Paciente atualizado com sucesso.",
    });
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message,
    });
  }
}

export async function excluirPaciente(req, res) {
  try {
    const id = Number(req.params.id);

    Paciente.validarId(id);

    const linhas_afetadas = await deletarPaciente(id);

    if (linhas_afetadas === 0) {
      return res.status(404).json({
        mensagem: "Paciente não encontrado, verifique o id corretamente.",
      });
    }

    return res.status(200).json({
      mensagem: "Paciente excluido com sucesso.",
    });
  } catch (erro) {
    console.error(erro);

    return res.status(erro.status || 500).json({
      mensagem: erro.message,
    });
  }
}
