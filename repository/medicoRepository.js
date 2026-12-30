import conexao from "../config/conexao.js";

export async function cadastrarMedico(medico) {
  const sql =
    "INSERT INTO medicos(nome, crm, especialidade, telefone) VALUES (?, ?, ?, ?)";

  const [resultado] = await conexao.execute(sql, [
    medico.nome,
    medico.crm,
    medico.especialidade,
    medico.telefone,
  ]);

  return resultado.insertId;
}

export async function listarMedicos() {
  const sql = "SELECT * FROM medicos ORDER BY id_medico";

  const [resultado] = await conexao.execute(sql);

  return resultado;
}

export async function listarMedicoId(id) {
  const sql = "SELECT * from medicos WHERE id_medico = ?";

  const [resultado] = await conexao.execute(sql, [id]);

  return resultado[0];
}

export async function atualizarMedico(medico, id) {
  const sql =
    "UPDATE medicos SET nome = ?, crm = ?, especialidade = ?, telefone = ? WHERE id_medico = ?";

  const [resultado] = await conexao.execute(sql, [
    medico.nome,
    medico.crm,
    medico.especialidade,
    medico.telefone,
    id,
  ]);

  return resultado.affectedRows;
}

export async function deletarMedico(id) {
  const sql = "DELETE FROM medicos WHERE id_medico = ?";

  const [resultado] = await conexao.execute(sql, [id]);

  return resultado.affectedRows;
}
