import { Aeronave } from "./Aeronave";

export class CompanhiaAerea {
  private codigo: string;
  private nome: string;
  private paisOrigem: string;
  private aeronaves: Aeronave[] = [];

  constructor(codigo: string, nome: string, paisOrigem: string) {
    this.codigo = codigo;
    this.nome = nome;
    this.paisOrigem = paisOrigem;
  }

  getCodigo(): string {
    return this.codigo;
  }

  getNome(): string {
    return this.nome;
  }

  getPaisOrigem(): string {
    return this.paisOrigem;
  }

  adicionarAeronave(aeronave: Aeronave): void {
    this.aeronaves.push(aeronave);
  }

  getAeronaves(): Aeronave[] {
    return [...this.aeronaves];
  }
}
