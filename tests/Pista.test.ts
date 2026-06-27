import { Pista } from "../src/models/Pista";

describe("Pista", () => {
  let pista: Pista;

  beforeEach(() => {
    pista = new Pista("09L");
  });

  describe("estado inicial", () => {
    it("deve ser criada com código correto", () => {
      expect(pista.getCodigo()).toBe("09L");
    });

    it("deve ser criada como não ocupada", () => {
      expect(pista.isOcupada()).toBe(false);
    });
  });

  describe("ocupar()", () => {
    it("deve ocupar uma pista livre", () => {
      pista.ocupar();
      expect(pista.isOcupada()).toBe(true);
    });

    it("deve lançar erro ao ocupar pista já ocupada", () => {
      pista.ocupar();
      expect(() => pista.ocupar()).toThrow("já está ocupada");
    });
  });

  describe("liberar()", () => {
    it("deve liberar uma pista ocupada", () => {
      pista.ocupar();
      pista.liberar();
      expect(pista.isOcupada()).toBe(false);
    });

    it("deve lançar erro ao liberar pista já livre", () => {
      expect(() => pista.liberar()).toThrow("já está livre");
    });
  });

  describe("ciclo completo", () => {
    it("deve permitir ocupar, liberar e ocupar novamente", () => {
      pista.ocupar();
      pista.liberar();
      pista.ocupar();
      expect(pista.isOcupada()).toBe(true);
    });
  });
});
