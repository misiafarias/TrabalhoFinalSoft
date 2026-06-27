import { Operador } from "../src/models/Operador";
import { Portao } from "../src/models/Portao";
import { Pista } from "../src/models/Pista";
import { Voo } from "../src/models/Voo";
import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";
import { StatusVoo } from "../src/enums/StatusVoo";

function criarOperador(): Operador {
  return new Operador(1, "Carlos Silva", "carlos", "senha123");
}

function criarAeronave(): Aeronave {
  const cia = new CompanhiaAerea("G3", "Gol", "Brasil");
  return new Aeronave("PR-GTA", "Boeing 737", 186, cia);
}

describe("Operador", () => {
  let operador: Operador;
  let aeronave: Aeronave;

  beforeEach(() => {
    operador = criarOperador();
    aeronave = criarAeronave();
  });

  describe("autenticar()", () => {
    it("deve autenticar com credenciais corretas", () => {
      expect(operador.autenticar("carlos", "senha123")).toBe(true);
    });

    it("deve rejeitar login incorreto", () => {
      expect(operador.autenticar("errado", "senha123")).toBe(false);
    });

    it("deve rejeitar senha incorreta", () => {
      expect(operador.autenticar("carlos", "errada")).toBe(false);
    });
  });

  describe("cadastrarVoo()", () => {
    it("deve cadastrar voo com status PROGRAMADO", () => {
      const voo = operador.cadastrarVoo(
        "G3001",
        "GRU",
        "CGH",
        new Date("2026-07-01T08:00:00"),
        new Date("2026-07-01T08:30:00"),
        aeronave
      );
      expect(voo.getStatus()).toBe(StatusVoo.PROGRAMADO);
      expect(voo.getNumero()).toBe("G3001");
    });

    it("deve registrar o voo na lista interna do operador", () => {
      operador.cadastrarVoo(
        "G3002",
        "GRU",
        "POA",
        new Date(),
        new Date(),
        aeronave
      );
      expect(operador.getVoos()).toHaveLength(1);
    });

    it("deve cadastrar múltiplos voos", () => {
      operador.cadastrarVoo("G3001", "GRU", "CGH", new Date(), new Date(), aeronave);
      operador.cadastrarVoo("G3002", "GRU", "POA", new Date(), new Date(), aeronave);
      expect(operador.getVoos()).toHaveLength(2);
    });
  });

  describe("atualizarStatusVoo()", () => {
    it("deve atualizar status do voo para EMBARCANDO", () => {
      const voo = operador.cadastrarVoo(
        "G3003",
        "GRU",
        "SSA",
        new Date(),
        new Date(),
        aeronave
      );
      operador.atualizarStatusVoo(voo, StatusVoo.EMBARCANDO);
      expect(voo.getStatus()).toBe(StatusVoo.EMBARCANDO);
    });

    it("deve lançar erro ao tentar transição inválida de status", () => {
      const voo = operador.cadastrarVoo(
        "G3004",
        "GRU",
        "FOR",
        new Date(),
        new Date(),
        aeronave
      );
      expect(() =>
        operador.atualizarStatusVoo(voo, StatusVoo.FINALIZADO)
      ).toThrow("Transição de status inválida");
    });
  });

  describe("atribuirPortao()", () => {
    it("deve atribuir portão livre ao voo", () => {
      const voo = operador.cadastrarVoo("G3005", "GRU", "REC", new Date(), new Date(), aeronave);
      const portao = new Portao(5);
      operador.atribuirPortao(voo, portao);
      expect(portao.isOcupado()).toBe(true);
      expect(voo.getPortao()).toBe(portao);
    });

    it("deve lançar erro ao atribuir portão já ocupado", () => {
      const voo1 = operador.cadastrarVoo("G3006", "GRU", "MCP", new Date(), new Date(), aeronave);
      const voo2 = operador.cadastrarVoo("G3007", "GRU", "MCP", new Date(), new Date(), aeronave);
      const portao = new Portao(6);
      operador.atribuirPortao(voo1, portao);
      expect(() => operador.atribuirPortao(voo2, portao)).toThrow("já está ocupado");
    });
  });

  describe("atribuirPista()", () => {
    it("deve atribuir pista livre ao voo", () => {
      const voo = operador.cadastrarVoo("G3008", "GRU", "CWB", new Date(), new Date(), aeronave);
      const pista = new Pista("27R");
      operador.atribuirPista(voo, pista);
      expect(pista.isOcupada()).toBe(true);
      expect(voo.getPista()).toBe(pista);
    });

    it("deve lançar erro ao atribuir pista já ocupada", () => {
      const voo1 = operador.cadastrarVoo("G3009", "GRU", "FLN", new Date(), new Date(), aeronave);
      const voo2 = operador.cadastrarVoo("G3010", "GRU", "FLN", new Date(), new Date(), aeronave);
      const pista = new Pista("09L");
      operador.atribuirPista(voo1, pista);
      expect(() => operador.atribuirPista(voo2, pista)).toThrow("já está ocupada");
    });
  });
});
