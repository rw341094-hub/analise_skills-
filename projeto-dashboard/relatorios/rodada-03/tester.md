# Relatório do tester — rodada 03

## Versão examinada

Dashboard das rodadas 01–03, derivado do commit-base `9cdc3ca`; mudanças locais ainda sem commit. SHA-256 de `site/styles.css`: `C10AF33A4BEB351A9296BF88E1D4D34A7683F5F7B7B3146A891A934732C22CDB`.

## Revisão estática da regra de KPI

O breakpoint `max-width: 760px` agora define duas colunas de largura flexível (`minmax(0, 1fr)`) e faz `.kpi-primary` ocupar ambas. A regra até 440 px mantém essa estrutura e aumenta o espaçamento interno do valor principal. Assim, o valor vendido não fica restrito a um terço da linha em nenhum desses breakpoints.

Pelas larguras definidas no CSS, o cartão principal dispõe da largura do painel menos o padding interno. A 760 px, o painel está limitado a 600 px; a 440 px ou menos, a largura do painel é `100% - 28px`. Mesmo no viewport comum de 320 px, o valor principal fica em uma única coluna larga, com fonte limitada a 24 px pelo `clamp`. A revisão estática não indica risco evidente de corte do texto `R$ 20.059,00` na faixa até 760 px.

## Verificações pendentes

| Verificação | Status |
|---|---|
| Indicador de valor vendido em larguras representativas até 760 px, inclusive extremos e transição em 440 px | **PENDENTE** — precisa de inspeção visual no navegador; avaliação acima é somente estática |
| Filtros, métricas, gráficos e tabela em execução | **PENDENTE** — não exercitados |
| Carregamento HTTP, erros JavaScript, teclado e leitor de tela | **PENDENTE** — não verificados |

## Comandos e evidências

- Leitura de `rodada-03/construtor.md` e `site/styles.css`; busca das regras com `rg -n "kpi-grid|kpi-card|kpi-value|@media|page-shell|grid-template" projeto-dashboard/site/styles.css`.
- `Get-FileHash projeto-dashboard/site/styles.css -Algorithm SHA256` para registrar a versão.
- Nenhum teste, servidor ou navegador foi executado nesta rodada.

## Status

**PENDENTE** — a regra estática agora dá ao indicador principal largura suficiente em toda a faixa móvel até 760 px, mas a confirmação visual e as verificações de interação continuam pendentes.
