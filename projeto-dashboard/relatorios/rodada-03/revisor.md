# Relatório do revisor — rodada 03

## Versão examinada

Entrega baseada nas rodadas anteriores, ainda sem commit nesta rodada.

- `site/styles.css` — SHA-256: `C10AF33A4BEB351A9296BF88E1D4D34A7683F5F7B7B3146A891A934732C22CDB`

## Revisão estática da responsividade

Inspecionei as regras CSS globais e os breakpoints `max-width: 760px` e `max-width: 440px` em `site/styles.css`.

- Até 760 px, `.kpi-grid` muda para duas colunas e `.kpi-primary` ocupa ambas. Isso dá ao valor vendido a largura completa da grade, reduzindo o risco de corte observado quando os três cartões ficavam na mesma linha.
- O valor principal usa fonte responsiva a partir de 24 px e `white-space: nowrap`. O cartão de quantidade de vendas e o de ticket médio permanecem lado a lado, com largura maior que no layout original de três colunas.
- Até 440 px, o breakpoint mais específico mantém a grade em duas colunas, o cartão principal em largura total e ajusta o tamanho do valor à largura menor. A ordem e a especificidade das regras fazem essa configuração prevalecer no intervalo menor.
- `overflow: hidden` permanece nos cartões, mas a estrutura CSS agora reserva uma linha inteira ao valor mais longo também entre 441 e 760 px. A inspeção do código indica que o risco anterior foi mitigado; a renderização real é necessária para confirmar que não há corte em aparelhos e fontes concretos.

## Comandos e evidências

- `Get-Content projeto-dashboard/site/styles.css`: leitura das regras e breakpoints.
- `Get-Content projeto-dashboard/relatorios/rodada-03/construtor.md`: leitura do escopo da correção.
- `Get-FileHash projeto-dashboard/site/styles.css -Algorithm SHA256`: hash registrado acima.

Não executei testes, servidor HTTP nem navegador.

## Pendências e status

- Layout, corte de valores, contraste e legibilidade em larguras reais, incluindo 320 px, 441 px e 760 px: **PENDENTES** de revisão visual no navegador.
- Testes de carregamento HTTP, JavaScript, filtros, seleção vazia, limpar filtros e navegação por teclado: **PENDENTES**.

**Status: PENDENTE.** A regra CSS solicitada está presente e mitiga estaticamente o risco apontado; a confirmação visual e os testes de interação não foram realizados.
