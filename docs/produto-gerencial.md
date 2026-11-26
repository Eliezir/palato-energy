# Produto Gerencial — Palato Energy

> **Escopo, especificação e pendências concretas do produto.**
> Este arquivo é a referência única do produto gerencial para a Etapa 2 (27/11).
> As **telas do protótipo** e os **slides** serão feitos por outro integrante — as seções abaixo são o *briefing* definitivo para essa pessoa e para quem for validar.

---

## 1. O que é o produto (escopo)

Três artefatos integrados, que respondem ao problema central: **alerta de integridade aberto na troca de turno** → equipe seguinte recebe contexto incompleto, repete verificação ou assume o caso sem conhecer a ação pendente.

| Artefato | O que é | Resultado esperado |
|---|---|---|
| **A. Protótipo navegável do painel de alertas** | Tela(s) que mostram os alertas pendentes e, por alerta, o estado de verificação, o responsável e a próxima ação | Operador vê, num relance, o que é suspeito e o que está confirmado |
| **B. Checklist de passagem de turno** | Formulário estruturado preenchido no repasse | Repasse com os 5 campos essenciais completos |
| **C. Roteiro de validação** | Procedimento + cenário de validação para testar A e B | Evidência de que o turno B retoma o acompanhamento (meta 4/4) |

**Fluxo coberto:** alerta já registrado → turno A classifica e preenche o checklist → turno B confirma o recebimento e identifica a próxima ação.

**Fora do escopo:** integração com sistemas reais, confirmação técnica da causa do alerta, medição de eficácia em campo.

---

## 2. Artefato A — Protótipo navegável do painel de alertas

> ⚠️ **As telas serão desenhadas por outro integrante.** Esta seção define *o que* a tela precisa conter e *como* avaliá-la. Nada aqui é opcional: cada item corresponde a uma decisão já fundamentada nos três artigos.

### 2.1 Requisitos funcionais (obrigatórios)

1. **Lista de alertas pendentes** — visão consolidada dos alertas ainda não resolvidos.
2. **Classificação obrigatória por informação** — para cada alerta, separar **“dado observado (suspeito)”** de **“dado confirmado/validado”**. *(Decisão vinda do artigo FDIA.)*
3. **Estado de verificação** — cada alerta tem um estado explícito (sugestão de máquina de estados abaixo).
4. **Responsável direto** — campo obrigatório para todo alerta não resolvido. *(Decisão vinda do artigo de Gestão.)*
5. **Próxima ação** — campo obrigatório, registrando o que deve acontecer em seguida.
6. **Verificações realizadas** — histórico do que já foi checado (não apenas “feito/não feito”, mas o quê).

### 2.2 Estados de verificação (máquina de estados sugerida)

| Estado | Significado | Quem move para cá |
|---|---|---|
| `Pendente` | Alerta registrado, nenhuma verificação iniciada | Turno A |
| `Em verificação` | Há uma checagem em curso | Turno A |
| `Suspeito (não confirmado)` | Verificação aponta indício, mas sem confirmação técnica | Turno A |
| `Confirmado/validado` | Dado validado por verificação | Turno A |
| `Encaminhado` | Repassado com responsável e próxima ação definidos | Turno B (confirma recebimento) |

> Regra-chave do projeto: **“suspeito” nunca vira “confirmado” sem uma verificação registrada.** Isso materializa a distinção rigorosa de confiabilidade exigida pelo artigo FDIA.

### 2.3 Campos mínimos por alerta

| Campo | Obrigatório? | Observação |
|---|---|---|
| Identificador do alerta | Sim | ex.: AL-001 |
| Data/hora do registro | Sim | fixa o histórico |
| Descrição do evento | Sim | o que foi observado |
| Classificação (suspeito × validado) | Sim | núcleo do artigo FDIA |
| Estado de verificação | Sim | ver máquina de estados |
| Verificações realizadas | Sim | lista do que foi checado |
| Próxima ação | Sim | registra a continuidade |
| Responsável | Sim | núcleo do artigo de Gestão |
| Turno de origem / de destino | Sim | alimenta o checklist |

### 2.4 Prototipação — orientações para quem fará as telas

- **Ferramenta:** qualquer uma que gere **link navegável e acessível ao professor** (Figma com modo de apresentação, HTML estático, Miro, etc.). Se for HTML, o link pode ficar em um repositório/página pública — **sem login obrigatório para visualizar**.
- **Entregar no mínimo 2 telas:** (1) lista de alertas pendentes; (2) detalhe de um alerta com os 9 campos da tabela 2.3.
- **Diferenciação visual obrigatória:** suspeito ≠ confirmado deve ser evidente por cor/ícone (ex.: âmbar para suspeito, verde para validado) — isso é a resposta ao risco “confusão entre suspeito e verificação concluída”.
- **Caso de referência:** usar a suspeita de FDIA em uma leitura da microrrede (o mesmo cenário do roteiro de validação) para popular a tela com dados de exemplo coerentes.
- **Registrar a decisão da ferramenta de prototipação no GitHub Projects** (hoje o Quadro 5 da Etapa 1 diz “a definir” — precisa ser decidido e registrado).

---

## 3. Artefato B — Checklist de passagem de turno

> ⚠️ **Responsáveis: Henrique (R/A) e Bruno (R).** Decisão vinda do artigo *Effective Shift Handover* (Plocher et al., 2011).

### 3.1 Os 5 campos essenciais (meta: 100% preenchidos)

| # | Campo | Pergunta que responde |
|---|---|---|
| 1 | Observação | O que foi visto/registrado no alerta? |
| 2 | Estado da verificação | Em que ponto está a checagem? |
| 3 | Verificações realizadas | O que já foi checado até agora? |
| 4 | Próxima ação | O que o turno seguinte deve fazer? |
| 5 | Responsável | Quem responde pela continuidade? |

### 3.2 Formato e procedimento

- **Formato:** formulário estruturado (não texto corrido), uma linha/coluna por campo, preenchível no repasse.
- **Procedimento de atribuição:** todo alerta repassado **sem responsável ou sem próxima ação é bloqueado** — o checklist não pode ser dado como concluído com esses dois campos vazios. *(Resposta ao risco “alerta repassado sem responsável ou próxima ação”.)*
- **Confirmação de recebimento:** o turno B assina/confirma o recebimento **e** declara a próxima ação entendida. Sem confirmação, o repasse fica em aberto.

### 3.3 Pendência concreta

- [ ] Finalizar o checklist com os 5 campos em formulário navegável/preenchível.
- [ ] Garantir bloqueio lógico quando responsável ou próxima ação estiverem vazios.
- [ ] Confirmar o campo de **confirmação de recebimento pelo turno B**.

---

## 4. Artefato C — Roteiro de validação

> ⚠️ **Responsável principal: Raphael (R, validação).** Produz a evidência dos indicadores 1 e 2.

### 4.1 Estrutura do roteiro

1. **Cenário de validação** — suspeita de FDIA em uma leitura da microrrede, com o alerta aberto na troca de turno.
2. **Turno A:** registra o alerta no painel, classifica (suspeito × validado), preenche o checklist.
3. **Turno B:** usando **apenas** o painel e o checklist, responde a 4 perguntas (abaixo).
4. **Avaliação:** confere se as 4 respostas estão corretas e se os 5 campos do checklist estão preenchidos.
5. **Registro:** documenta o resultado e os ajustes decorrentes.

### 4.2 As 4 perguntas que o turno B deve acertar (meta 4/4)

1. Qual é o **status** do alerta?
2. Quais **verificações** já foram realizadas?
3. Qual é a **próxima ação**?
4. Quem é o **responsável**?

### 4.3 Critérios de aceitação (resumo dos indicadores da Etapa 1)

| Indicador | Meta | Como medir |
|---|---|---|
| Completude do repasse | 100% (5/5 campos) | Checklist preenchido no cenário |
| Continuidade do acompanhamento | 4/4 informações | Acertos do turno B |

### 4.4 Pendência concreta

- [ ] Rodar o exercício com 2 pessoas (turno A / turno B) usando os dados de teste.
- [ ] Registrar o **resultado** (quantos campos completos, quantas perguntas certas) — alimenta a seção 5.2 do relatório final.
- [ ] Listar os **ajustes** feitos nos artefatos após o teste (ex.: campo ambíguo corrigido).

---

## 5. Check-list geral de pendências do produto (para 27/11)

| Pendência | Artefato | Dono | Bloqueia? |
|---|---|---|---|
| Decidir e registrar a ferramenta de prototipação no board | A | Eliezir | Sim (produto) |
| Desenhar tela 1 (lista) e tela 2 (detalhe) com os 9 campos | A | Outro integrante (telas) | Sim (produto) |
| Diferenciação visual suspeito × confirmado | A | Outro integrante (telas) | Sim (risco) |
| Checklist com 5 campos + bloqueio + confirmação de recebimento | B | Henrique + Bruno | Sim (produto) |
| Roteiro + exercício de validação executado | C | Raphael | Sim (resultados) |
| Registrar resultado do exercício (números) | C | Raphael | Sim (relatório) |
| Ajustes pós-validação aplicados e documentados | A/B | Todos | Não (mas pontua em resultados) |

---

## 6. Mapa artefato ↔ artigo ↔ nota

| Artefato | Critério da Etapa 2 que pontua | Artigo que fundamenta |
|---|---|---|
| Painel de alertas | Qualidade do produto gerencial (4,0) | Caleb/Shao/Kaabouch (2026) |
| Checklist | Qualidade do produto gerencial (4,0) | Plocher et al. (2011) |
| Responsável + próxima ação | Fundamentação e decisões (2,0) | De Bakker et al. (2011) |
| Roteiro de validação | Análise de resultados e limitações (1,5) | — (metodologia própria) |
