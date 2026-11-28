# Relatório do tester — rodada 01

## Versão examinada

Base de origem no commit `9cdc3ca`; entrega do dashboard nos arquivos de trabalho de `projeto-dashboard/` (ainda sem commit). Revisei os critérios em `.agents/AGENTS.md` e a implementação apresentada pelo construtor.

## Conferência independente da base

Recalculei as métricas lendo `papelaria_limpa.csv` com a biblioteca padrão `csv` e `Decimal`, sem usar o pipeline do dashboard:

- 180 linhas e 180 `id_venda` distintos; nenhum campo vazio.
- Período de 2026-01-01 a 2026-03-31.
- Valor vendido: **R$ 20.059,00**; unidades: **548**; ticket médio: **R$ 111,44** por venda distinta.
- Valor por categoria: Acessórios **R$ 10.517,00** (65 vendas), Livros **R$ 7.438,00** (54) e Papelaria **R$ 2.104,00** (61).
- Valor por cidade: Campinas **R$ 8.578,00** (70 vendas), Santos **R$ 6.937,50** (60) e Sorocaba **R$ 4.543,50** (50).

## Revisão estática dos critérios

- A implementação inspecionada inclui três indicadores requeridos, gráficos por categoria e cidade, tabela de vendas e filtros de categoria e cidade.
- O código conecta os dois filtros, o botão de limpar e o estado vazio à mesma atualização dos indicadores, gráficos e tabela. O total e o ticket usam `valor_venda`; a quantidade de vendas usa IDs distintos.
- Há formatação `pt-BR` para reais, inteiros e datas, além de uma mensagem para a seleção sem registros.
- O site carrega `site/data.json` por `fetch`, e o README documenta geração dos dados, servidor HTTP local e `site/` como pasta publicável.
- O CSS contém regras responsivas, foco visível e preferência por movimento reduzido. Isso foi confirmado por leitura do código, sem inspeção visual.

## Plano de verificações ainda necessário

| Verificação | Status |
|---|---|
| Preservação do CSV de origem; colunas, tipos, valores ausentes e IDs conforme as regras documentadas | **PENDENTE** — revisão automatizada não executada |
| Totais/agrupamentos da saída preparada e exemplo pequeno de resultado conhecido | **PENDENTE** — não executei testes nem o preparador |
| Correspondência real entre JSON preparado, indicadores, gráficos e tabela | **PENDENTE** — requer execução da aplicação |
| Cada filtro isolado, filtros combinados, combinação sem resultados e limpar filtros | **PENDENTE** — interação não exercitada |
| Carregamento por HTTP, ausência de arquivos/erros JavaScript e interação no navegador | **PENDENTE** — navegador e servidor não executados |
| Tela pequena/grande, legibilidade e uso dos filtros por teclado | **PENDENTE** — inspeção visual e interação não realizadas |

## Comandos e evidências

- `rg -n "O que construir|Testes obrigatórios|Relatórios curtos|Inclua|filtros|Status" .agents/AGENTS.md` e leitura de `validate-data/SKILL.md` para identificar critérios.
- Leitura de `projeto-dashboard/preparar_dados.py`, `site/index.html`, `site/app.js`, `site/styles.css`, `README.md` e relatório do construtor; foi uma revisão de fonte, não uma execução do site.
- Recálculo independente feito com `csv` e `Decimal` via `.venv\Scripts\python.exe -` (script inline, sem criar arquivos).
- Não criei nem executei testes automatizados e não abri navegador, conforme a instrução desta rodada.

## Pendências e encaminhamento

Não identifiquei divergência nos valores recalculados da base de origem nem ausência evidente dos elementos requeridos na leitura do código. Isso não demonstra que o site funciona em execução. O construtor deve receber qualquer falha que apareça nas verificações pendentes; após elas, o revisor deve avaliar a mesma versão.

## Status

**PENDENTE** — métricas da base foram recalculadas independentemente e os arquivos foram inspecionados, mas testes do dashboard, navegador, filtros e apresentação responsiva não foram realizados.
