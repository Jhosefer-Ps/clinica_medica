import conexao from "../config/conexao.js";

export async function cadastrarPaciente(paciente) {
  const sql =
    "INSERT INTO pacientes (nome, cpf, telefone, email, data_nascimento) VALUES (?, ?, ?, ?, ?)";
  const [resultado] = await conexao.execute(sql, [
    paciente.nome,
    paciente.cpf,
    paciente.telefone,
    paciente.email,
    paciente.data_nascimento,
  ]);

  return resultado.insertId;
}

export async function listarPacientes() {
  const sql = "SELECT * FROM pacientes ORDER BY id_paciente";
  const [resultado] = await conexao.execute(sql);

  return resultado;
}

export async function listarPacienteId(id) {
  const sql = "SELECT * FROM pacientes WHERE id_paciente = ?";
  const [resultado] = await conexao.execute(sql, [id]);

  return resultado[0];
}

export async function atualizarPaciente(id, paciente) {
  const sql =
    "UPDATE pacientes SET nome = ?, cpf = ?, telefone = ?, email = ?, data_nascimento = ? WHERE id_paciente = ?";
  const [resultado] = await conexao.execute(sql, [
    paciente.nome,
    paciente.cpf,
    paciente.telefone,
    paciente.email,
    paciente.data_nascimento,
    id,
  ]);

  return resultado.affectedRows;
}

export async function deletarPaciente(id) {
  const sql = "DELETE FROM pacientes WHERE id_paciente = ?";
  const [resultado] = await conexao.execute(sql, [id]);

  return resultado.affectedRows;
}
