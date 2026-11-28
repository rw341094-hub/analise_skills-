# Relatório do tester — rodada 02

## Versão examinada

Dashboard derivado do commit-base `9cdc3ca`, após os ajustes da rodada 02. Hashes SHA-256 dos arquivos centrais examinados:

- `site/index.html`: `760CDE1E1489B984F17CAC34018CFFEA9BEA504D8596EB44C548EC5E11B6BF35`
- `site/styles.css`: `0F67C2BEE04B836386A032C5662DB8AFEC728B2BB81DB37712E981DD22833599`
- `site/app.js`: `6749B4812AA2B3F869B97153B47048DA5C685183809FE34CE8608F206F560C3E` (inalterado desde a rodada 01)
- `preparar_dados.py`: `6F44B80A1C947468B8BBF6DDBB7566EBFD1FA4FE89D9948016FD3AADC371A554` (inalterado)
- `site/data.json`: `5CDB342884E2232EE9BD17BEAEE22393E97CAC9395DA250381C756155212C5E7` (inalterado)

## Revisão estática da rodada

- A identificação do cabeçalho foi alterada para “Período da base”, e o selo agora mostra jan–mar de 2026, o que corresponde ao intervalo conhecido da fonte e evita sugerir ano de fundação ou atualização recente.
- Em larguras de até 440 px, o cartão de valor vendido ocupa duas colunas e recebe fonte maior. Isso corrige a causa mais evidente de corte no breakpoint estreito.
- Vários rótulos pequenos foram ampliados. A tabela continua com rolagem horizontal em telas pequenas, e o código mantém foco visível nos controles.
- Não houve mudança no pipeline, dados JSON ou lógica de filtros e métricas; por isso não recalculei os números nesta rodada. A conferência independente da base consta no relatório da rodada 01.

## Achado remanescente

**Médio — possível corte do valor vendido entre 441 e 760 px.** Nessa faixa, o CSS mantém os três cartões KPI em uma linha; a regra que faz o cartão principal ocupar a largura toda só se aplica até 440 px. Em larguras próximas ao breakpoint, o conteúdo interno do cartão fica estreito para o texto `R$ 20.059,00`, enquanto `.kpi-card` usa `overflow: hidden`. A leitura do CSS indica risco de corte; a confirmação visual está pendente. Recomendo estender o layout de duas colunas para uma faixa maior ou reduzir/adaptar o tamanho do valor conforme o espaço.

## Verificações pendentes

| Verificação | Status |
|---|---|
| Valores do dashboard e agrupamentos depois de filtros | **PENDENTE** — testes não executados |
| Filtros isolados/combinados, estado vazio e botão limpar | **PENDENTE** — interação não exercitada |
| Carregamento HTTP e erros JavaScript | **PENDENTE** — servidor e navegador não executados |
| Cartões KPI, legibilidade, contraste e tabela em larguras de celular e desktop | **PENDENTE** — revisão estática feita; inspeção visual não realizada |
| Navegação por teclado e anúncio para leitor de tela | **PENDENTE** — não exercitados em navegador/tecnologia assistiva |

## Comandos e evidências

- `rg --files projeto-dashboard` e `Get-ChildItem -Recurse projeto-dashboard`: inventário dos arquivos.
- `git status --short`: confirmou que a entrega permanece sem commit.
- Leitura de `rodada-02/construtor.md`, `rodada-01/revisor.md`, `site/index.html`, `site/styles.css`, `site/app.js`, `preparar_dados.py` e `README.md`; revisão estática, sem executar o site.
- `Get-FileHash ... -Algorithm SHA256`: identificação da versão; os hashes do pipeline, JavaScript e JSON coincidem com a rodada anterior.
- Não criei nem executei testes, servidor ou navegador.

## Status

**PENDENTE** — os dois problemas mais claros da rodada 01 receberam ajustes, mas permanece o risco de corte do indicador em parte da faixa móvel e não houve verificação de execução ou interface.
