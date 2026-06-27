import { StatusVoo } from "../enums/StatusVoo";
import { Aeronave } from "./Aeronave";
import { Portao } from "./Portao";
import { Pista } from "./Pista";

const TRANSICOES_VALIDAS: Record<StatusVoo, StatusVoo[]> = {
  [StatusVoo.PROGRAMADO]: [
    StatusVoo.EMBARCANDO,
    StatusVoo.ATRASADO,
    StatusVoo.CANCELADO,
  ],
  [StatusVoo.EMBARCANDO]: [StatusVoo.EM_VOO, StatusVoo.ATRASADO, StatusVoo.CANCELADO],
  [StatusVoo.ATRASADO]: [
    StatusVoo.EMBARCANDO,
    StatusVoo.CANCELADO,
  ],
  [StatusVoo.CANCELADO]: [],
  [StatusVoo.EM_VOO]: [StatusVoo.POUSADO],
  [StatusVoo.POUSADO]: [StatusVoo.FINALIZADO],
  [StatusVoo.FINALIZADO]: [],
};

export class Voo {
  private numero: string;
  private origem: string;
  private destino: string;
  private horarioPrevistoPartida: Date;
  private horarioPrevistoChegada: Date;
  private status: StatusVoo;
  private aeronave: Aeronave;
  private portao: Portao | null = null;
  private pista: Pista | null = null;
  private horarioPartida: Date | null = null;
  private horarioChegada: Date | null = null;

  constructor(
    numero: string,
    origem: string,
    destino: string,
    horarioPrevistoPartida: Date,
    horarioPrevistoChegada: Date,
    aeronave: Aeronave
  ) {
    this.numero = numero;
    this.origem = origem;
    this.destino = destino;
    this.horarioPrevistoPartida = horarioPrevistoPartida;
    this.horarioPrevistoChegada = horarioPrevistoChegada;
    this.aeronave = aeronave;
    this.status = StatusVoo.PROGRAMADO;
  }

  atualizarStatus(novoStatus: StatusVoo): void {
    const transicoesPossiveis = TRANSICOES_VALIDAS[this.status];
    if (!transicoesPossiveis.includes(novoStatus)) {
      throw new Error(
        `Transição de status inválida: ${this.status} → ${novoStatus}.`
      );
    }
    this.status = novoStatus;
  }

  registrarPartida(): void {
    if (this.status !== StatusVoo.EMBARCANDO) {
      throw new Error(
        `Não é possível registrar partida no status ${this.status}. Status esperado: EMBARCANDO.`
      );
    }
    this.horarioPartida = new Date();
    this.status = StatusVoo.EM_VOO;
  }

  registrarChegada(): void {
    if (this.status !== StatusVoo.EM_VOO) {
      throw new Error(
        `Não é possível registrar chegada no status ${this.status}. Status esperado: EM_VOO.`
      );
    }
    this.horarioChegada = new Date();
    this.status = StatusVoo.POUSADO;
  }

  getNumero(): string {
    return this.numero;
  }

  getOrigem(): string {
    return this.origem;
  }

  getDestino(): string {
    return this.destino;
  }

  getHorarioPrevistoPartida(): Date {
    return this.horarioPrevistoPartida;
  }

  getHorarioPrevistoChegada(): Date {
    return this.horarioPrevistoChegada;
  }

  getStatus(): StatusVoo {
    return this.status;
  }

  getAeronave(): Aeronave {
    return this.aeronave;
  }

  getPortao(): Portao | null {
    return this.portao;
  }

  setPortao(portao: Portao): void {
    this.portao = portao;
  }

  getPista(): Pista | null {
    return this.pista;
  }

  setPista(pista: Pista): void {
    this.pista = pista;
  }

  getHorarioPartida(): Date | null {
    return this.horarioPartida;
  }

  getHorarioChegada(): Date | null {
    return this.horarioChegada;
  }
}
