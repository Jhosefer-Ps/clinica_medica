export class Medico {
  constructor(nome, crm, especialidade, telefone) {
    this.nome = nome;
    this.crm = crm;
    this.especialidade = especialidade;
    this.telefone = telefone;
  }

  validar() {
    if (!this.nome || this.nome.trim().length < 3) {
      throw new Error("O nome deve conter mais de 3 caracteres.");
    }

    if (!this.crm || this.crm.trim().length !== 20) {
      throw new Error("A crm deve conter exatamente 20 caracteres.");
    }

    if (!this.especialidade || this.especialidade.trim().length < 3) {
      throw new Error("A especialidade deve conter mais de 3 caracteres.");
    }

    if (!this.telefone || this.telefone.trim().length !== 11) {
      throw new Error("O telefone deve conter mais de 11 caracteres.");
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("O id deve ser maior que 0.");
    }
  }
}
