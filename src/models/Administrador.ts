import { Usuario } from "./Usuario";
import { Voo } from "./Voo";
import { Relatorio } from "./Relatorio";

export class Administrador extends Usuario {
  private usuarios: Usuario[] = [];

  gerenciarUsuarios(acao: "adicionar" | "remover", usuario: Usuario): void {
    if (acao === "adicionar") {
      const jaExiste = this.usuarios.some((u) => u.getId() === usuario.getId());
      if (jaExiste) {
        throw new Error(
          `Usuário com id ${usuario.getId()} já está cadastrado.`
        );
      }
      this.usuarios.push(usuario);
    } else {
      const index = this.usuarios.findIndex(
        (u) => u.getId() === usuario.getId()
      );
      if (index === -1) {
        throw new Error(`Usuário com id ${usuario.getId()} não encontrado.`);
      }
      this.usuarios.splice(index, 1);
    }
  }

  gerarRelatorio(voos: Voo[]): Relatorio {
    const relatorio = new Relatorio(new Date(), voos);
    relatorio.gerar();
    return relatorio;
  }

  getUsuarios(): Usuario[] {
    return [...this.usuarios];
  }
}
