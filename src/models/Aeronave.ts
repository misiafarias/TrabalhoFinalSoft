import { CompanhiaAerea } from "./CompanhiaAerea";

export class Aeronave {
  private matricula: string;
  private modelo: string;
  private capacidade: number;
  private companhiaAerea: CompanhiaAerea;

  constructor(
    matricula: string,
    modelo: string,
    capacidade: number,
    companhiaAerea: CompanhiaAerea
  ) {
    if (capacidade <= 0) {
      throw new Error("Capacidade da aeronave deve ser maior que zero.");
    }
    this.matricula = matricula;
    this.modelo = modelo;
    this.capacidade = capacidade;
    this.companhiaAerea = companhiaAerea;
  }

  getMatricula(): string {
    return this.matricula;
  }

  getModelo(): string {
    return this.modelo;
  }

  getCapacidade(): number {
    return this.capacidade;
  }

  getCompanhiaAerea(): CompanhiaAerea {
    return this.companhiaAerea;
  }
}
