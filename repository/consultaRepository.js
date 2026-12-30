import conexao from "../config/conexao.js";

export async function cadastrarConsulta(consulta) {
  const sql =
    "INSERT INTO consultas(data_consulta, descricao, status_consulta, fk_id_pacientes, fk_id_medicos) VALUES(?, ?, ?, ?, ?)";

  const [resultado] = await conexao.execute(sql, [
    consulta.data_consulta,
    consulta.descricao,
    consulta.status,
    consulta.id_paciente,
    consulta.id_medico,
  ]);

  return resultado.insertId;
}

export async function listarConsultas() {
  const sql = "SELECT * FROM consultas ORDER BY id_consulta";

  const [resultado] = await conexao.execute(sql);

  return resultado;
}

export async function listarConsultaId(id) {
  const sql = "SELECT * FROM consultas WHERE id_consulta = ?";

  const [resultado] = await conexao.execute(sql, [id]);

  return resultado[0];
}

export async function atualizarConsulta(id, consulta) {
  const sql =
    "UPDATE consultas SET data_consulta = ?, descricao = ?, status_consulta = ?, fk_id_pacientes = ?, fk_id_medicos = ? WHERE id_consulta = ?";

  const [resultado] = await conexao.execute(sql, [
    consulta.data_consulta,
    consulta.descricao,
    consulta.status,
    consulta.id_paciente,
    consulta.id_medico,
    id,
  ]);

  return resultado.affectedRows;
}

export async function deletarConsulta(id) {
  const sql = "DELETE FROM consultas WHERE id_consulta = ?";

  const [resultado] = await conexao.execute(sql, [id]);

  return resultado.affectedRows;
}
