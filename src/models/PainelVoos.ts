import { Voo } from "./Voo";

export class PainelVoos {
  private voos: Voo[] = [];

  atualizarInformacoes(voos: Voo[]): void {
    this.voos = [...voos];
  }

  exibirVoos(): Voo[] {
    return [...this.voos];
  }
}
