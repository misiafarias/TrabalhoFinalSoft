import { Administrador } from "../src/models/Administrador";
import { Operador } from "../src/models/Operador";
import { Voo } from "../src/models/Voo";
import { Aeronave } from "../src/models/Aeronave";
import { CompanhiaAerea } from "../src/models/CompanhiaAerea";
import { StatusVoo } from "../src/enums/StatusVoo";

function criarAdmin(): Administrador {
  return new Administrador(99, "Admin Geral", "admin", "admin123");
}

function criarVoo(numero: string): Voo {
  const cia = new CompanhiaAerea("AD", "Azul", "Brasil");
  const aeronave = new Aeronave("PR-AZU", "Airbus A320", 174, cia);
  return new Voo(numero, "BSB", "GRU", new Date(), new Date(), aeronave);
}

describe("Administrador", () => {
  let admin: Administrador;

  beforeEach(() => {
    admin = criarAdmin();
  });

  describe("autenticar()", () => {
    it("deve autenticar com credenciais corretas", () => {
      expect(admin.autenticar("admin", "admin123")).toBe(true);
    });

    it("deve rejeitar credenciais incorretas", () => {
      expect(admin.autenticar("admin", "errada")).toBe(false);
    });
  });

  describe("gerenciarUsuarios()", () => {
    it("deve adicionar um usuário", () => {
      const op = new Operador(10, "Joana", "joana", "jj123");
      admin.gerenciarUsuarios("adicionar", op);
      expect(admin.getUsuarios()).toHaveLength(1);
    });

    it("deve remover um usuário existente", () => {
      const op = new Operador(10, "Joana", "joana", "jj123");
      admin.gerenciarUsuarios("adicionar", op);
      admin.gerenciarUsuarios("remover", op);
      expect(admin.getUsuarios()).toHaveLength(0);
    });

    it("deve lançar erro ao adicionar usuário duplicado", () => {
      const op = new Operador(10, "Joana", "joana", "jj123");
      admin.gerenciarUsuarios("adicionar", op);
      expect(() => admin.gerenciarUsuarios("adicionar", op)).toThrow(
        "já está cadastrado"
      );
    });

    it("deve lançar erro ao remover usuário inexistente", () => {
      const op = new Operador(10, "Joana", "joana", "jj123");
      expect(() => admin.gerenciarUsuarios("remover", op)).toThrow(
        "não encontrado"
      );
    });
  });

  describe("gerarRelatorio()", () => {
    it("deve gerar relatório com lista de voos", () => {
      const voos = [criarVoo("AD100"), criarVoo("AD101")];
      const relatorio = admin.gerarRelatorio(voos);
      expect(relatorio.getVoos()).toHaveLength(2);
      expect(relatorio.getDataGeracao()).toBeInstanceOf(Date);
    });

    it("deve gerar relatório com lista vazia", () => {
      const relatorio = admin.gerarRelatorio([]);
      expect(relatorio.getVoos()).toHaveLength(0);
      expect(relatorio.getConteudo()).toContain("Relatório gerado em");
    });

    it("deve gerar conteúdo com informações dos voos", () => {
      const voos = [criarVoo("AD200")];
      const relatorio = admin.gerarRelatorio(voos);
      expect(relatorio.getConteudo()).toContain("AD200");
      expect(relatorio.getConteudo()).toContain("BSB");
      expect(relatorio.getConteudo()).toContain(StatusVoo.PROGRAMADO);
    });
  });
});
