# GitHub Projects — Instruções do que fazer no board

> **Passo a passo do que criar/atualizar no GitHub Projects para fechar as auditorias (A1–A6) e a demonstração da Etapa 2.**
> Board: `https://github.com/users/Eliezir/projects/3/views/1`
> Email do professor para compartilhar: `wellington.pereira@ifal.edu.br`
> Enviar link + instruções por **comentário particular** no Google Classroom (não no público).

> 🔁 **DOC VIVO** — este arquivo é a fonte de verdade do que falta fazer no board. Sempre que algo for executado, atualize o check-list (seção 8) e as evidências aqui.

---

## 0. Configuração mínima do board (uma vez só)

1. **Campos (fields) personalizados** nos cartões:
   - `Status` (view de quadro): `Backlog` → `Em andamento` → `Em revisão` → `Concluído`.
   - `Responsável` (assignee): um dos 5 integrantes.
   - `Prazo` (date): data-limite do cartão.
   - `Prioridade`: `Alta` / `Média` / `Baixa`.
   - `Marco` (opcional): `Etapa 1`, `Checkpoint 20/11`, `Entrega 27/11`.
2. **Compartilhar** com `wellington.pereira@ifal.edu.br` (pelo menos leitura; edição se o professor quiser acompanhar de perto).
3. **Enviar o link** por comentário particular no Classroom.

> Sem isso, o critério **A1 (acesso contínuo)** cai e — como o acesso é porta de entrada da auditoria — compromete a demonstração inteira.

---

## 1. Tarefas que precisam existir (A2 — planejamento atualizado)

Crie/garanta cartões para os **pacotes da EAP**, com **responsável + prazo + prioridade**:

| Cartão | Responsável | Prazo | Status esperado em 27/11 |
|---|---|---|---|
| Termo de abertura consolidado | Eduardo | 13/11 | Concluído |
| Fundamentação e matriz de rastreabilidade | Eduardo | 13/11 | Concluído |
| Cronograma, riscos, RACI e indicadores | Eduardo | 13/11 | Concluído |
| Configuração da ferramenta colaborativa | Eduardo | 13/11 | Concluído |
| Declaração de integração assinada | Todos | 17/11 | Concluído |
| Especificação dos campos do painel | Eliezir | 19/11 | Concluído |
| Protótipo navegável (telas 1 e 2) | Eliezir | 25/11 | Concluído |
| Checklist de passagem de turno (5 campos) | Henrique + Bruno | 25/11 | Concluído |
| Roteiro de validação + cenário de validação | Raphael | 24/11 | Concluído |
| Exercício de repasse (turno A → turno B) | Raphael | 25/11 | Concluído |
| Registro dos resultados e ajustes | Raphael | 26/11 | Concluído |
| Relatório final | Todos | 27/11 | Concluído |
| Slides e demonstração | Todos | 27/11 | Concluído |

> **Regra A2:** nenhum cartão pode ficar **sem assignee, sem prazo ou com status em branco**. Cartão sem dono = não conformidade.

---

## 2. Cartões de riscos (A5 — riscos e impedimentos)

Crie **um cartão por risco** da matriz inicial (ou uma nota por risco), e **atualize com data** mesmo que nada tenha mudado:

| Risco | Cartão/nota | Última atualização (exigido) |
|---|---|---|
| Registros incompletos no painel/checklist | `R-01` | comentário com data de revisão |
| Alerta sem responsável ou próxima ação | `R-02` | comentário com data de revisão |
| Confusão suspeito × confirmado | `R-03` | comentário com data de revisão |
| Atraso na validação | `R-04` | comentário com data de revisão |

**Conteúdo mínimo do comentário de revisão:** data + “risco monitorado, sem mudanças” **ou** “risco ocorreu + causa + consequência + responsável + plano de resposta”.

> Uma tarefa bloqueada conta como **acompanhada** se tiver causa, consequência, responsável e plano registrados — use isso em vez de esconder atraso.

---

## 3. Cartão da Missão 4 — A Crise Inesperada (A5/A6)

Crie um cartão dedicado (ex.: `Crise — Missão 4`) com o texto na estrutura exigida:

1. **Crise apresentada** (o que o professor pediu em 20/11).
2. **Impacto** no Palato Energy.
3. **Alternativas comparadas** (pelo menos 2).
4. **Decisão escolhida + justificativa**.
5. **Atualização do planejamento** (o que mudou em cronograma/riscos).

> Isso vale para “resposta ao desafio de crise” (2,5 pts na Etapa 2) e para o **Selo Gestão de Crises**. Se a resposta já foi dada em aula, transcreva para o board **com a data de 20/11** para manter o histórico veraz.

---

## 4. Decisões ligadas aos artigos (A6 — fundamentação e decisões)

Para cada decisão importante, garanta que o texto do cartão **cite o artigo** que a sustenta:

| Decisão | Artigo citar |
|---|---|
| Classificação obrigatória “suspeito × validado” | Caleb, Shao e Kaabouch (2026) |
| Responsável + próxima ação obrigatórios | De Bakker, Boonstra e Wortmann (2011) |
| Checklist estruturado de handover | Plocher et al. (2011) |

> Faça isso **no corpo do cartão** (não só no relatório). O professor audita decisões *dentro da ferramenta*.

---

## 5. Evidências de participação individual (A4)

Cada integrante precisa ter **pelo menos 1 contribuição substantiva visível** por ciclo (13→20/11 e 20→27/11):

| Integrante | Como deixar evidência |
|---|---|
| Eduardo | comentário/PR no cartão de planejamento; edição da RACI |
| Eliezir | comentário/commit no cartão do protótipo; decisão da ferramenta de prototipação |
| Henrique | comentário no cartão do checklist; registro dos 5 campos |
| Bruno | coautoria no cartão do checklist (com Henrique); comentário na revisão pós-validação |
| Raphael | comentário no cartão de validação; números do exercício |

> **Não basta criar o cartão** — a contribuição deve ser um **comentário, commit ou PR** com o nome da pessoa e a substância do que fez. Cartão criado no dia 26/11 para todo mundo conta pouco; histórico distribuído conta mais.

---

## 6. Histórico verificável (A3 — progresso)

- Mova os cartões de status **ao longo do tempo**, não tudo no dia final. Movimentação tem timestamp.
- Se possível, vincule **commits/PRs** (o board é do GitHub — use um repositório para guardar o protótipo e os documentos, e linke as PRs aos cartões).
- A demo da seção 2 de `demonstracao-ferramenta.md` depende desse histórico: **histórico fabricado de última hora fica evidente nos timestamps**.

---

## 7. Ordem de execução (se o tempo for curto)

| Prioridade | Ação | Custo de tempo | Critério |
|---|---|---|---|
| 1 | Compartilhar com o professor + testar acesso | 5 min | A1 |
| 2 | Preencher assignee/prazo/status em todos os cartões | 15 min | A2 |
| 3 | 1 comentário substantivo por integrante (5 integrantes) | 25 min | A4 |
| 4 | Cartão da Missão 4 + riscos atualizados | 20 min | A5/A6 |
| 5 | Citar artigos nos cartões de decisão | 10 min | A6 |
| 6 | Movimentar/ajustar histórico com commits/PRs reais | — | A3 |

---

## 8. Check-list final do board

- [ ] Professor com acesso (testado deslogado).
- [ ] Link enviado por comentário particular no Classroom.
- [ ] Todos os cartões com responsável, prazo, prioridade e status.
- [ ] Declaração de integração assinada (Henrique ↔ Bruno) registrada/vinculada.
- [ ] Riscos revisados com data (mesmo “sem mudanças”).
- [ ] Cartão da Missão 4 na estrutura completa.
- [ ] Decisões citando os 3 artigos.
- [ ] ≥1 contribuição substantiva por integrante por ciclo (5 integrantes).
- [ ] Links do protótipo/checklist acessíveis a partir dos cartões.
- [ ] Nenhum número/data no relatório sem correspondência no board.

---

## 9. Conteúdo pronto para colar (copiar para os cartões/notas)

> Para acelerar o preenchimento, cole os textos abaixo nos respectivos cartões.

### 9.1 Cartão "Crise — Missão 4" (colar no corpo do cartão)

```
Crise apresentada: redução de 20% do orçamento disponível.

Impacto no Palato Energy: reduziria os recursos da prototipação e poderia atrasar
a validação, comprometendo os indicadores 1 (completude) e 2 (continuidade).

Alternativas comparadas:
A) ferramenta de prototipação paga — prós: recursos prontos; contras: custo
   incompatível com o corte.
B) priorizar a continuidade e adotar ferramenta gratuita (a definir) — prós:
   custo zero, acesso do professor sem login; contras: exige revisão do escopo visual.
C) reduzir escopo da validação — prós: economiza tempo; contras: sacrificaria o
   indicador de continuidade (objetivo central).

Decisão: Alternativa B. Critério: proteger o objetivo central e o acesso do
professor (A1) sem custo adicional.

Atualização do planejamento: cronograma mantido; definição da ferramenta de
prototipação permanece em aberto; risco de atraso na validação reclassificado
(probabilidade reduzida).
```

### 9.2 Comentário de revisão de riscos (colar como comentário, com data)

```
Revisão de riscos — [data].
R-01 registros incompletos: sem ocorrências (campos obrigatórios ativos).
R-02 alerta sem responsável/próxima ação: sem ocorrências (bloqueio lógico ativo).
R-03 confusão suspeito × confirmado: mitigado na validação (diferenciação visual).
R-04 atraso na validação: sem ocorrências; probabilidade reduzida após priorizar
    a validação (crise de orçamento).
Novo risco — definição da ferramenta de prototipação: monitorado; absorvido pela equipe.
```

### 9.3 Cartões de decisão (citar o artigo no texto)

```
Decisão D1 — priorizar o indicador de continuidade e adotar ferramenta gratuita
(a definir) (18/11).
Motivo: crise de orçamento (-20%) + acesso do professor sem login (critério A1).
```

```
Decisão D2 — "próxima ação" uma por alerta (23/11).
Motivo: validação revelou ambiguidade com duas verificações pendentes.
Artigo: De Bakker, Boonstra e Wortmann (2011) — responsabilidade clara do risco.
```

```
Decisão de produto — classificação obrigatória "dado observado (suspeito)" ×
"dado confirmado/validado" no formulário de alertas.
Artigo: Caleb, Shao e Kaabouch (2026) — FDIA compromete a confiabilidade dos dados.
```

```
Decisão de produto — checklist estruturado de passagem de turno.
Artigo: Plocher et al. (2011) — Effective Shift Handover.
```

### 9.4 Comentário substantivo por integrante (exemplo a colar no próprio cartão)

```
[Eduardo] Consolidei o termo de abertura e a RACI; no cartão da crise, propus a
alternativa B (ferramenta gratuita) e a decisão foi validada pelo grupo em 18/11.
```

```
[Eliezir] Especifiquei os campos do painel (9 campos) e a máquina de estados;
implementei o protótipo com as telas 1 (lista) e 2 (detalhe).
```

```
[Henrique] Estruturei o checklist com os 5 campos essenciais e o bloqueio lógico
de "responsável/próxima ação"; revisei o campo "próxima ação" após a validação.
```

```
[Bruno] Coescrevi o checklist com o Henrique (campos e bloqueio) e participei da
revisão do campo "próxima ação" após a 1ª rodada da validação.
```

```
[Raphael] Montei o roteiro de validação e o cenário AL-001; conduzi o exercício
turno A → turno B e registrei 1ª rodada 3/4 → ajuste → 2ª rodada 4/4.
```

> **Importante:** se o histórico real já foi registrado com outros textos, prefira **editar** esses textos para incluir a citação do artigo — não duplique cartões.
