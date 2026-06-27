import { Voo } from "./Voo";

export class Relatorio {
  private dataGeracao: Date;
  private voos: Voo[];
  private conteudo: string = "";

  constructor(dataGeracao: Date, voos: Voo[]) {
    this.dataGeracao = dataGeracao;
    this.voos = voos;
  }

  gerar(): void {
    const linhas = this.voos.map(
      (v) => `Voo ${v.getNumero()} | ${v.getOrigem()} → ${v.getDestino()} | Status: ${v.getStatus()}`
    );
    this.conteudo = `Relatório gerado em ${this.dataGeracao.toISOString()}\n` + linhas.join("\n");
  }

  getDataGeracao(): Date {
    return this.dataGeracao;
  }

  getVoos(): Voo[] {
    return [...this.voos];
  }

  getConteudo(): string {
    return this.conteudo;
  }
}
