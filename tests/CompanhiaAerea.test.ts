import { CompanhiaAerea } from "../src/models/CompanhiaAerea";
import { Aeronave } from "../src/models/Aeronave";

describe("CompanhiaAerea", () => {
  let cia: CompanhiaAerea;

  beforeEach(() => {
    cia = new CompanhiaAerea("LA", "LATAM Airlines", "Brasil");
  });

  describe("estado inicial", () => {
    it("deve armazenar código, nome e país de origem", () => {
      expect(cia.getCodigo()).toBe("LA");
      expect(cia.getNome()).toBe("LATAM Airlines");
      expect(cia.getPaisOrigem()).toBe("Brasil");
    });

    it("deve iniciar sem aeronaves", () => {
      expect(cia.getAeronaves()).toHaveLength(0);
    });
  });

  describe("adicionarAeronave()", () => {
    it("deve adicionar uma aeronave à companhia", () => {
      const aeronave = new Aeronave("PR-LAA", "Airbus A319", 130, cia);
      cia.adicionarAeronave(aeronave);
      expect(cia.getAeronaves()).toHaveLength(1);
    });

    it("deve adicionar múltiplas aeronaves", () => {
      cia.adicionarAeronave(new Aeronave("PR-LAA", "A319", 130, cia));
      cia.adicionarAeronave(new Aeronave("PR-LAB", "A320", 174, cia));
      expect(cia.getAeronaves()).toHaveLength(2);
    });

    it("a lista retornada deve ser uma cópia", () => {
      const aeronave = new Aeronave("PR-LAC", "B737", 180, cia);
      cia.adicionarAeronave(aeronave);
      const lista = cia.getAeronaves();
      lista.pop();
      expect(cia.getAeronaves()).toHaveLength(1);
    });
  });
});
