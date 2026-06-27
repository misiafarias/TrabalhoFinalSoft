# SCOV — Sistema de Controle Operacional de Voos

Trabalho final desenvolvido em **TypeScript**, modelando o domínio de controle operacional de um aeroporto. O sistema abrange o cadastro e acompanhamento de voos, gestão de usuários, alocação de portões e pistas, e geração de relatórios.

---

## Tecnologias

| Ferramenta | Versão |
|---|---|
| TypeScript | ^5.4 |
| Jest | ^29.7 |
| ts-jest | ^29.1 |
| Node.js | ≥ 18 |

---

## Como executar

```bash
# Instalar dependências
npm install

# Executar os testes
npm test

# Executar os testes com relatório de cobertura
npm run test:coverage
```
---

## Testes

Os testes foram escritos com **Jest** e cobrem cada classe de forma isolada, usando funções auxiliares (`criarVoo`, `criarAdmin`, etc.) para montar os objetos necessários sem repetição de código.

### Resumo dos casos de teste

| Arquivo de teste | Casos cobertos |
|---|---|
| `Voo.test.ts` | Estado inicial, todas as transições válidas e inválidas da máquina de estados, registro de partida/chegada, associação de portão e pista |
| `Operador.test.ts` | Autenticação, cadastro de voos, atualização de status com erro em transição inválida, atribuição de portão e pista com conflito |
| `Administrador.test.ts` | Autenticação, adição/remoção de usuários, erro em duplicata e remoção inexistente, geração de relatório com e sem voos |
| `Aeronave.test.ts` | Criação com atributos corretos, erro em capacidade zero/negativa, associação com companhia |
| `CompanhiaAerea.test.ts` | Estado inicial, adição de aeronaves, cópia defensiva da lista |
| `Portao.test.ts` | Estado inicial, ocupar/liberar, erros de estado duplicado, ciclo completo |
| `Pista.test.ts` | Estado inicial, ocupar/liberar, erros de estado duplicado, ciclo completo |
| `PainelVoos.test.ts` | Exibição de lista vazia, atualização de voos, substituição da lista, cópia defensiva |
| `Relatorio.test.ts` | Geração de conteúdo com número, origem, destino e status; listagem de múltiplos voos; cópia defensiva da lista |

### Resultado testes
<img width="1613" height="467" alt="image" src="https://github.com/user-attachments/assets/a8f15cfd-262a-4a06-896a-70674f861d47" />
