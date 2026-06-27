import { Usuario } from "./Usuario";
import { Voo } from "./Voo";
import { Portao } from "./Portao";
import { Pista } from "./Pista";
import { Aeronave } from "./Aeronave";
import { StatusVoo } from "../enums/StatusVoo";

export class Operador extends Usuario {
  private voos: Voo[] = [];

  cadastrarVoo(
    numero: string,
    origem: string,
    destino: string,
    horarioPrevistoPartida: Date,
    horarioPrevistoChegada: Date,
    aeronave: Aeronave
  ): Voo {
    const voo = new Voo(
      numero,
      origem,
      destino,
      horarioPrevistoPartida,
      horarioPrevistoChegada,
      aeronave
    );
    this.voos.push(voo);
    return voo;
  }

  atualizarStatusVoo(voo: Voo, novoStatus: StatusVoo): void {
    voo.atualizarStatus(novoStatus);
  }

  atribuirPortao(voo: Voo, portao: Portao): void {
    portao.ocupar();
    voo.setPortao(portao);
  }

  atribuirPista(voo: Voo, pista: Pista): void {
    pista.ocupar();
    voo.setPista(pista);
  }

  getVoos(): Voo[] {
    return [...this.voos];
  }
}
