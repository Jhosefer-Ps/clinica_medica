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

export async function listarConsultasDetalhadas() {
  const sql = 'SELECT c.id_consulta as id, c.data_consulta, c.descricao, c.status_consulta, m.id_medico, m.nome as nome_medico, m.especialidade, p.id_paciente, p.nome as nome_paciente FROM consultas c INNER JOIN medicos m ON c.fk_id_medicos = m.id_medico INNER JOIN pacientes p ON c.fk_id_pacientes = p.id_paciente GROUP BY id, c.data_consulta, c.descricao, c.status_consulta, m.id_medico, nome_medico, m.especialidade, p.id_paciente, nome_paciente ORDER BY id asc'

  const [resultado] = await conexao.execute(sql);

  return resultado;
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
