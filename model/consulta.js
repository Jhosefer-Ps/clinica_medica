export class Consulta {
  #status;
  constructor(data_consulta, descricao, status, id_paciente, id_medico) {
    this.data_consulta = data_consulta;
    this.descricao = descricao;
    this.#status = status;
    this.id_paciente = id_paciente;
    this.id_medico = id_medico;
  }

  validar() {
    if (!this.data_consulta) {
      const erro = new Error("Data de consulta invalida");
      erro.status = 400;

      throw erro;
    }

    if (!["Agendada", "Concluída", "Cancelada"].includes(this.#status)) {
      const erro = new Error("status invalido");
      erro.status = 400;

      throw erro;
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("O id deve ser maior que 0.");
    }
  }

  get status() {
    return this.#status;
  }
}
