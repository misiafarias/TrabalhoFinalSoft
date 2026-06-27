import { Relatorio } from "../src/models/Relatorio";
import { Voo } from "../src/models/Voo";
import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";

function criarVoo(numero: string): Voo {
  const cia = new CompanhiaAerea("LA", "LATAM", "Brasil");
  const aeronave = new Aeronave("PR-XYZ", "B737", 180, cia);
  return new Voo(numero, "GRU", "CGH", new Date(), new Date(), aeronave);
}

describe("Relatorio", () => {
  describe("gerar()", () => {
    it("deve armazenar a data de geração corretamente", () => {
      const data = new Date("2026-07-01T00:00:00");
      const relatorio = new Relatorio(data, []);
      relatorio.gerar();
      expect(relatorio.getDataGeracao()).toBe(data);
    });

    it("deve gerar conteúdo vazio para lista de voos vazia", () => {
      const relatorio = new Relatorio(new Date(), []);
      relatorio.gerar();
      expect(relatorio.getConteudo()).toContain("Relatório gerado em");
    });

    it("deve incluir número do voo no conteúdo", () => {
      const voos = [criarVoo("LA555")];
      const relatorio = new Relatorio(new Date(), voos);
      relatorio.gerar();
      expect(relatorio.getConteudo()).toContain("LA555");
    });

    it("deve incluir origem e destino no conteúdo", () => {
      const voos = [criarVoo("LA666")];
      const relatorio = new Relatorio(new Date(), voos);
      relatorio.gerar();
      expect(relatorio.getConteudo()).toContain("GRU");
      expect(relatorio.getConteudo()).toContain("CGH");
    });

    it("deve listar todos os voos no relatório", () => {
      const voos = [criarVoo("LA700"), criarVoo("LA701"), criarVoo("LA702")];
      const relatorio = new Relatorio(new Date(), voos);
      relatorio.gerar();
      expect(relatorio.getConteudo()).toContain("LA700");
      expect(relatorio.getConteudo()).toContain("LA701");
      expect(relatorio.getConteudo()).toContain("LA702");
    });

    it("getVoos deve retornar cópia da lista de voos", () => {
      const voos = [criarVoo("LA800")];
      const relatorio = new Relatorio(new Date(), voos);
      const lista = relatorio.getVoos();
      lista.pop();
      expect(relatorio.getVoos()).toHaveLength(1);
    });
  });
});
