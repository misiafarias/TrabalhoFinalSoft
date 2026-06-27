import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";

describe("Aeronave", () => {
  let cia: CompanhiaAerea;

  beforeEach(() => {
    cia = new CompanhiaAerea("G3", "Gol", "Brasil");
  });

  describe("criação", () => {
    it("deve criar aeronave com atributos corretos", () => {
      const aeronave = new Aeronave("PR-GTA", "Boeing 737-800", 186, cia);
      expect(aeronave.getMatricula()).toBe("PR-GTA");
      expect(aeronave.getModelo()).toBe("Boeing 737-800");
      expect(aeronave.getCapacidade()).toBe(186);
      expect(aeronave.getCompanhiaAerea()).toBe(cia);
    });

    it("deve lançar erro com capacidade zero", () => {
      expect(() => new Aeronave("PR-GTB", "B737", 0, cia)).toThrow(
        "Capacidade da aeronave deve ser maior que zero"
      );
    });

    it("deve lançar erro com capacidade negativa", () => {
      expect(() => new Aeronave("PR-GTC", "B737", -10, cia)).toThrow(
        "Capacidade da aeronave deve ser maior que zero"
      );
    });
  });

  describe("associação com companhia aérea", () => {
    it("deve retornar a companhia aérea correta", () => {
      const outraCia = new CompanhiaAerea("AD", "Azul", "Brasil");
      const aeronave = new Aeronave("PR-AZU", "A320", 174, outraCia);
      expect(aeronave.getCompanhiaAerea().getCodigo()).toBe("AD");
    });
  });
});
