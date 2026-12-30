export class Paciente {
  constructor(nome, cpf, telefone, email, data_nascimento) {
    this.nome = nome;
    this.cpf = cpf;
    this.telefone = telefone;
    this.email = email;
    this.data_nascimento = data_nascimento;
  }

  validar() {
    if (!this.nome || this.nome.trim().length < 3) {
      const erro = new Error("nome Inválido.");
      erro.status = 400;

      throw erro;
    }

    if (!this.cpf || this.cpf.trim().replace(/\D/g, "").length !== 11) {
      const erro = new Error("cpf inválido.");
      erro.status = 400;

      throw erro;
    }

    if (
      !this.telefone ||
      this.telefone.trim().length > 11 ||
      this.telefone.trim().length < 10
    ) {
      const erro = new Error("Telefone invalido");
      erro.status = 400;

      throw erro;
    }

    if (!this.email || this.email.trim().length < 3) {
      const erro = new Error("email invalido");
      erro.status = 400;

      throw erro;
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID do paciente deve ser um número inteiro positivo");
    }
  }
}
