import { Voo } from "../src/models/Voo";
import { StatusVoo } from "../src/enums/StatusVoo";
import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";
import { Portao } from "../src/models/Portao";
import { Pista } from "../src/models/Pista";

function criarVoo(numero = "LA123"): Voo {
  const cia = new CompanhiaAerea("LA", "LATAM", "Brasil");
  const aeronave = new Aeronave("PR-XYZ", "Boeing 737", 180, cia);
  return new Voo(
    numero,
    "GRU",
    "GIG",
    new Date("2026-07-01T10:00:00"),
    new Date("2026-07-01T11:00:00"),
    aeronave
  );
}

describe("Voo", () => {
  describe("estado inicial", () => {
    it("deve ser criado com status PROGRAMADO", () => {
      expect(criarVoo().getStatus()).toBe(StatusVoo.PROGRAMADO);
    });

    it("deve armazenar número, origem e destino corretamente", () => {
      const voo = criarVoo("G3456");
      expect(voo.getNumero()).toBe("G3456");
      expect(voo.getOrigem()).toBe("GRU");
      expect(voo.getDestino()).toBe("GIG");
    });

    it("deve iniciar sem portão e sem pista", () => {
      const voo = criarVoo();
      expect(voo.getPortao()).toBeNull();
      expect(voo.getPista()).toBeNull();
    });
  });

  describe("atualizarStatus()", () => {
    it("deve atualizar de PROGRAMADO para EMBARCANDO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      expect(voo.getStatus()).toBe(StatusVoo.EMBARCANDO);
    });

    it("deve atualizar de PROGRAMADO para ATRASADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.ATRASADO);
      expect(voo.getStatus()).toBe(StatusVoo.ATRASADO);
    });

    it("deve atualizar de PROGRAMADO para CANCELADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.CANCELADO);
      expect(voo.getStatus()).toBe(StatusVoo.CANCELADO);
    });

    it("deve atualizar de ATRASADO para EMBARCANDO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.ATRASADO);
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      expect(voo.getStatus()).toBe(StatusVoo.EMBARCANDO);
    });

    it("deve lançar erro em transição inválida: PROGRAMADO → EM_VOO", () => {
      const voo = criarVoo();
      expect(() => voo.atualizarStatus(StatusVoo.EM_VOO)).toThrow(
        "Transição de status inválida"
      );
    });

    it("deve lançar erro em transição inválida: CANCELADO → qualquer status", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.CANCELADO);
      expect(() => voo.atualizarStatus(StatusVoo.PROGRAMADO)).toThrow(
        "Transição de status inválida"
      );
    });

    it("deve lançar erro em transição inválida: FINALIZADO → qualquer status", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      voo.registrarChegada();
      voo.atualizarStatus(StatusVoo.FINALIZADO);
      expect(() => voo.atualizarStatus(StatusVoo.PROGRAMADO)).toThrow(
        "Transição de status inválida"
      );
    });

    it("deve lançar erro em transição inválida: POUSADO → PROGRAMADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      voo.registrarChegada();
      expect(() => voo.atualizarStatus(StatusVoo.PROGRAMADO)).toThrow(
        "Transição de status inválida"
      );
    });
  });

  describe("registrarPartida()", () => {
    it("deve registrar partida quando status é EMBARCANDO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      expect(voo.getStatus()).toBe(StatusVoo.EM_VOO);
      expect(voo.getHorarioPartida()).toBeInstanceOf(Date);
    });

    it("deve lançar erro ao registrar partida de voo PROGRAMADO", () => {
      const voo = criarVoo();
      expect(() => voo.registrarPartida()).toThrow(
        "Não é possível registrar partida"
      );
    });

    it("deve lançar erro ao registrar partida de voo CANCELADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.CANCELADO);
      expect(() => voo.registrarPartida()).toThrow(
        "Não é possível registrar partida"
      );
    });

    it("deve lançar erro ao registrar partida duas vezes", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      expect(() => voo.registrarPartida()).toThrow(
        "Não é possível registrar partida"
      );
    });
  });

  describe("registrarChegada()", () => {
    it("deve registrar chegada quando status é EM_VOO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      voo.registrarChegada();
      expect(voo.getStatus()).toBe(StatusVoo.POUSADO);
      expect(voo.getHorarioChegada()).toBeInstanceOf(Date);
    });

    it("deve lançar erro ao registrar chegada de voo PROGRAMADO", () => {
      const voo = criarVoo();
      expect(() => voo.registrarChegada()).toThrow(
        "Não é possível registrar chegada"
      );
    });

    it("deve lançar erro ao registrar chegada de voo já POUSADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      voo.registrarChegada();
      expect(() => voo.registrarChegada()).toThrow(
        "Não é possível registrar chegada"
      );
    });
  });

  describe("ciclo de vida completo", () => {
    it("deve percorrer todo o ciclo: PROGRAMADO → EMBARCANDO → EM_VOO → POUSADO → FINALIZADO", () => {
      const voo = criarVoo();
      voo.atualizarStatus(StatusVoo.EMBARCANDO);
      voo.registrarPartida();
      voo.registrarChegada();
      voo.atualizarStatus(StatusVoo.FINALIZADO);
      expect(voo.getStatus()).toBe(StatusVoo.FINALIZADO);
    });
  });

  describe("portão e pista", () => {
    it("deve associar portão ao voo", () => {
      const voo = criarVoo();
      const portao = new Portao(3);
      voo.setPortao(portao);
      expect(voo.getPortao()).toBe(portao);
    });

    it("deve associar pista ao voo", () => {
      const voo = criarVoo();
      const pista = new Pista("09R");
      voo.setPista(pista);
      expect(voo.getPista()).toBe(pista);
    });
  });
});
