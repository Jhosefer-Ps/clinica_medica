export class Medico {
  constructor(nome, crm, especialidade, telefone) {
    this.nome = nome;
    this.crm = crm;
    this.especialidade = especialidade;
    this.telefone = telefone;
  }

  validar() {
    if (!this.nome || this.nome.trim().length < 3) {
      const erro = new Error("nome invalido");
      erro.status = 400;

      throw erro;
    }

    if (!this.crm || this.crm.trim().length !== 20) {
      const erro = new Error("crm invalido");
      erro.status = 400;

      throw erro;
    }

    if (!this.especialidade || this.especialidade.trim().length < 3) {
      const erro = new Error("especialidade invalido");
      erro.status = 400;

      throw erro;
    }

    if (!this.telefone || this.telefone.trim().length !== 11) {
      const erro = new Error("Telefone invalido");
      erro.status = 400;

      throw erro;
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("O id deve ser maior que 0.");
    }
  }
}
