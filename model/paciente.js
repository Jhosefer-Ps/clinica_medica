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
      throw new Error("Nome deve conter mais de 3 caracteres.");
    }

    if (!this.cpf || this.cpf.trim().length !== 11) {
      throw new Error("Cpf deve conter exatamente 11 caracteres.");
    }

    if (
      !this.telefone ||
      this.telefone.trim().length > 11 ||
      this.telefone.trim().length < 10
    ) {
      throw new Error(
        "O numero de telefone deve conter exatamente 11 ou 10 caracteres.",
      );
    }

    if (!this.email || this.email.trim().length < 3) {
      throw new Error("O email deve conter mais de 3 caracteres.");
    }
  }

  static validarId(id) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID do paciente deve ser um número inteiro positivo");
    }
  }
}
