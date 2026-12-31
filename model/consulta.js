export class Consulta {
  #status;
  constructor(data_consulta, descricao, status, id_paciente, id_medico) {
    this.data_consulta = data_consulta ? new Date(data_consulta) : null;
    this.descricao = descricao;
    this.#status = status;
    this.id_paciente = id_paciente;
    this.id_medico = id_medico;
  }

  validar() {
    if (
      !this.data_consulta ||
      Number.isNaN(this.data_consulta.getTime()) ||
      this.data_consulta < new Date("2026-12-14 18:55:00")
    ) {
      const erro = new Error(
        "Data de consulta invalida, use AAAA-MM-DD 00:00:00e a data deverá ser posterior de 14-12-2026.",
      );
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
