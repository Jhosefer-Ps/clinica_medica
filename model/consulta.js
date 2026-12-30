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
      throw new Error(
        "Deve ser preenchida, a formataão deve ser ''AAAA/MM/DD'' .",
      );
    }

    if (!["Agendada", "Concluída", "Cancelada"].includes(this.#status)) {
      throw new Error("Status inválido.");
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
