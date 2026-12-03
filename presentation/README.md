# Apresentação final — Palato Energy

Deck de **13 slides** para a defesa da Etapa 2, centrado em **execução, evolução e resposta à crise**. A identidade visual assume a marca Palato Energy, reinterpretada a partir da logo anexada; o conteúdo acadêmico e o painel de alertas continuam protagonistas.

## Identidade visual

**Paleta extraída da logo** (sem prints da home disponíveis no workspace; a referência de layout foi a estrutura descrita no briefing):

| Uso | Hex |
|---|---|
| Vermelho da marca | `#E90202` |
| Vermelho escuro / texto de marca | `#B30101` |
| Amarelo do raio | `#FEE107` |
| Creme de fundo | `#FFF8F0` |
| Tinta / rodapé | `#1B1714` |

**Cores de estado** (separadas da identidade):

| Estado | Texto | Fundo |
|---|---|---|
| Alerta | `#C40000` | `#FFF0F0` |
| Suspeito | `#9A5900` | `#FFF6E3` |
| Validado | `#167A3D` | `#EEF9F1` |
| Em verificação | `#1D5FBF` | `#EEF4FC` |

**Tipografia:** Instrument Sans local, sem CDN. Títulos de seção e etiquetas em caixa alta; o corpo acadêmico permanece em caixa mista. **Logo:** ícone quadrado (`assets/logo-mark.png`, transparente) e lockup tipográfico na capa, topo e encerramento; `assets/favicon.png` como favicon.

## Como abrir

Abra `index.html` diretamente no navegador. Não depende de servidor, internet ou instalação.

Há também um **PDF de backup** (`palato-energy-apresentacao.pdf`, 13 páginas em 16:9) para o professor abrir sem login e sem depender da máquina da apresentação.

Opcional, para servir localmente:

```bash
python -m http.server 8080
# http://localhost:8080/presentation/
```

## Navegação

| Tecla | Ação |
|---|---|
| `→` / `Espaço` / `PageDown` | Avançar |
| `←` / `PageUp` | Voltar |
| `Home` / `End` | Primeiro / último slide |
| `T` | Sumário (com apresentador e tempo) |
| `N` | Notas do apresentador no palco |
| `V` | Abrir a **visão do apresentador** em segunda janela |
| `P` | Pausar / retomar o cronômetro |
| `R` | Reiniciar o cronômetro |
| `F` | Tela cheia |
| `Esc` | Fechar sumário/notas |

Atalhos com `Ctrl`, `Alt` ou `Cmd` são ignorados — `Ctrl+F`, `Ctrl+R` e `Ctrl+P` continuam funcionando normalmente.

## Roteiro e tempo

| # | Slide | Apresentador | Tempo |
|---|---|---|---|
| 01 | Capa | Eduardo | 0:20 |
| 02 | Problema e escopo | Eduardo | 1:20 |
| 03 | Fundamentação · matriz com callouts | Eliezir | 1:40 |
| 04 | Planejamento | Eduardo | 0:50 |
| 05 | Riscos e RACI | Henrique | 1:00 |
| 06 | **Planejado × realizado** | Eduardo | 1:40 |
| 07 | Painel de alertas · tela anotada | Eliezir | 1:50 |
| 08 | Passagem de turno · checklist anotado | Henrique & Bruno | 1:20 |
| 09 | Validação · antes/depois | Raphael | 1:20 |
| 10 | Missão 4 · crise | Eduardo | 1:30 |
| 11 | Resultados, limites e recomendações | Raphael | 1:10 |
| 12 | Referências ABNT | Equipe | 0:20 |
| 13 | Encerramento + contribuições | Eduardo | 0:40 |

**Total: 15:00.** O rodapé mostra o tempo acumulado contra o orçamento planejado; fica âmbar a 90% e vermelho ao estourar.

### Versão curta

Se a banca reduzir o tempo, os slides **04 (planejamento)**, **05 (riscos)** e **12 (referências)** estão marcados como `data-optional` e podem ser cortados. A sequência restante fica em **12:50** e preserva problema, fundamentação, execução, produto, validação, crise e resultados.

## Visão do apresentador

Com `V` (ou o botão de segunda tela no rodapé), abre-se `presenter.html` em outra janela. Ela mostra:

- slide atual, apresentador e notas completas;
- próximo slide;
- cronômetro e orçamento;
- botões de anterior, avançar, pausar e reiniciar.

A janela se comunica com o palco por `postMessage`; a plateia continua vendo apenas a apresentação principal.

## Estrutura

```
index.html                  # 13 slides
presenter.html              # segunda tela do apresentador
css/theme.css               # tema inspirado no painel + layout 16:9
js/deck.js                  # navegação, sumário, notas, cronômetro e segunda tela
assets/callouts/            # recortes de tela com pins 1–5
assets/screens/             # recortes-fonte do painel e do checklist
assets/logo-mark.png        # ícone quadrado (16–32 px), transparente
assets/logo-palato-energy.png  # arquivo original da marca
assets/favicon.png          # favicon derivado do ícone
assets/control-room-hero.jpg  # painel do hero: Fernando Narvaez / Pexels
assets/fonts/               # Instrument Sans local (sem CDN)
palato-energy-apresentacao.pdf  # backup em PDF, 16:9
```

## Observações

- Os números vêm do `Relatorio_execucao _ GP 26.2.pdf` e do `docs/produto-gerencial.md`.
- Os callouts numerados ligam cada artigo à decisão correspondente na tela.
- O resultado é sempre qualificado como **“em ambiente simulado”**.
- O PDF é gerado com `preferCSSPageSize` (960 × 540 pt), uma página por slide.
- A capa recria a estrutura da home: menu em caixa alta, busca, hero, faixa "Bem-vindo", três cartões de seção e rodapé com equipe/lema.
- Foto do painel do hero: **Fernando Narvaez / Pexels**, licença Pexels, recortada para remover a marca da concessionária e salva em `assets/control-room-hero.jpg`.
