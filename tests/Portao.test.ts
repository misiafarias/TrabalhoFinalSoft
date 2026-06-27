import { Portao } from "../src/models/Portao";

describe("Portao", () => {
  let portao: Portao;

  beforeEach(() => {
    portao = new Portao(1);
  });

  describe("estado inicial", () => {
    it("deve ser criado com número correto", () => {
      expect(portao.getNumero()).toBe(1);
    });

    it("deve ser criado como não ocupado", () => {
      expect(portao.isOcupado()).toBe(false);
    });
  });

  describe("ocupar()", () => {
    it("deve ocupar um portão livre", () => {
      portao.ocupar();
      expect(portao.isOcupado()).toBe(true);
    });

    it("deve lançar erro ao ocupar portão já ocupado", () => {
      portao.ocupar();
      expect(() => portao.ocupar()).toThrow("já está ocupado");
    });
  });

  describe("liberar()", () => {
    it("deve liberar um portão ocupado", () => {
      portao.ocupar();
      portao.liberar();
      expect(portao.isOcupado()).toBe(false);
    });

    it("deve lançar erro ao liberar portão já livre", () => {
      expect(() => portao.liberar()).toThrow("já está livre");
    });
  });

  describe("ciclo completo", () => {
    it("deve permitir ocupar, liberar e ocupar novamente", () => {
      portao.ocupar();
      portao.liberar();
      portao.ocupar();
      expect(portao.isOcupado()).toBe(true);
    });
  });
});
