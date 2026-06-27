export abstract class Usuario {
  protected id: number;
  protected nome: string;
  protected login: string;
  protected senha: string;

  constructor(id: number, nome: string, login: string, senha: string) {
    this.id = id;
    this.nome = nome;
    this.login = login;
    this.senha = senha;
  }

  autenticar(login: string, senha: string): boolean {
    return this.login === login && this.senha === senha;
  }

  logout(): void {
    // encerra sessão do usuário
  }

  getId(): number {
    return this.id;
  }

  getNome(): string {
    return this.nome;
  }

  getLogin(): string {
    return this.login;
  }
}
