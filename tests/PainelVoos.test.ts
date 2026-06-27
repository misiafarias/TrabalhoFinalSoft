import { PainelVoos } from "../src/models/PainelVoos";
import { Voo } from "../src/models/Voo";
import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";
import { StatusVoo } from "../src/enums/StatusVoo";

function criarVoo(numero: string): Voo {
  const cia = new CompanhiaAerea("LA", "LATAM", "Brasil");
  const aeronave = new Aeronave("PR-XYZ", "B737", 180, cia);
  return new Voo(numero, "GRU", "GIG", new Date(), new Date(), aeronave);
}

describe("PainelVoos", () => {
  let painel: PainelVoos;

  beforeEach(() => {
    painel = new PainelVoos();
  });

  describe("exibirVoos()", () => {
    it("deve retornar lista vazia quando não há voos", () => {
      expect(painel.exibirVoos()).toHaveLength(0);
    });

    it("deve retornar os voos após atualização", () => {
      const voos = [criarVoo("LA001"), criarVoo("LA002")];
      painel.atualizarInformacoes(voos);
      expect(painel.exibirVoos()).toHaveLength(2);
    });

    it("a lista retornada deve ser uma cópia", () => {
      painel.atualizarInformacoes([criarVoo("LA003")]);
      const lista = painel.exibirVoos();
      lista.pop();
      expect(painel.exibirVoos()).toHaveLength(1);
    });
  });

  describe("atualizarInformacoes()", () => {
    it("deve substituir a lista de voos existente", () => {
      painel.atualizarInformacoes([criarVoo("LA010"), criarVoo("LA011")]);
      painel.atualizarInformacoes([criarVoo("LA012")]);
      expect(painel.exibirVoos()).toHaveLength(1);
    });

    it("deve refletir o status atual dos voos", () => {
      const voo = criarVoo("LA020");
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      painel.atualizarInformacoes([voo]);
      const vooNoPanel = painel.exibirVoos()[0];
      expect(vooNoPanel.getStatus()).toBe(StatusVoo.EMBARCANDO);
    });
  });
});
