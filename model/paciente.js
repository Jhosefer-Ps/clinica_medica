export class Paciente {
  constructor(nome, cpf, telefone, email, data_nascimento) {
    this.nome = nome;
    this.cpf = cpf;
    this.telefone = telefone;
    this.email = email;
    this.data_nascimento = data_nascimento ? new Date(data_nascimento) : null;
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

    if (!this.data_nascimento || Number.isNaN(this.data_nascimento.getTime())) {
      const erro = new Error(
        "Data de nacimento inválidos, preencha com o formato AAAA-MM-DD",
      );
      erro.status = 400;

      throw erro;
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      const erro = new Error(
        "ID do paciente deve ser um número inteiro positivo",
      );
      erro.status = 400;

      throw erro;
    }
  }
}
