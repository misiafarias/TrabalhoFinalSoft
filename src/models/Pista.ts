export class Pista {
  private codigo: string;
  private ocupada: boolean;

  constructor(codigo: string) {
    this.codigo = codigo;
    this.ocupada = false;
  }

  getCodigo(): string {
    return this.codigo;
  }

  isOcupada(): boolean {
    return this.ocupada;
  }

  ocupar(): void {
    if (this.ocupada) {
      throw new Error(`Pista ${this.codigo} já está ocupada.`);
    }
    this.ocupada = true;
  }

  liberar(): void {
    if (!this.ocupada) {
      throw new Error(`Pista ${this.codigo} já está livre.`);
    }
    this.ocupada = false;
  }
}
