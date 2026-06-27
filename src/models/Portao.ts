export class Portao {
  private numero: number;
  private ocupado: boolean;

  constructor(numero: number) {
    this.numero = numero;
    this.ocupado = false;
  }

  getNumero(): number {
    return this.numero;
  }

  isOcupado(): boolean {
    return this.ocupado;
  }

  ocupar(): void {
    if (this.ocupado) {
      throw new Error(`Portão ${this.numero} já está ocupado.`);
    }
    this.ocupado = true;
  }

  liberar(): void {
    if (!this.ocupado) {
      throw new Error(`Portão ${this.numero} já está livre.`);
    }
    this.ocupado = false;
  }
}
