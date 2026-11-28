# Relatório do construtor — rodada 01

## Versão examinada

Base de origem no commit `9cdc3ca`; arquivos novos ainda não commitados nesta rodada.

## Entrega

- Criado `preparar_dados.py` para ler `../papelaria_limpa.csv`, validar os campos utilizados e gerar `site/data.json` sem alterar o CSV original.
- Criado `site/index.html`, `site/styles.css` e `site/app.js`: painel responsivo em português com valor vendido, vendas por IDs distintos, ticket médio, comparativos de valor por categoria e cidade, tabela de registros e filtros de categoria e cidade.
- Os filtros atualizam os indicadores, gráficos e tabela. Há botão para limpar filtros, anúncio acessível das mudanças e estado sem resultados.
- Criados `README.md` e `requirements.txt` com preparação dos dados, execução local por HTTP e pasta `site/` indicada para hospedagem estática.

## Comandos e evidências

- `.venv\Scripts\python.exe projeto-dashboard\preparar_dados.py` — gerou `site/data.json` com 180 registros.
- A preparação inclui verificações de colunas necessárias, valores ausentes, IDs duplicados e correspondência entre `valor_venda` e `quantidade × preco_unitario`.

## Pendências

- Testes automatizados e interação no navegador: **PENDENTES**; não foram criados nem executados nesta rodada.
- Layout em tamanhos de tela e operação por teclado: **PENDENTES** de revisão em navegador.

## Status

**PENDENTE** — implementação construída; verificações de interface e suíte de testes ainda não realizadas.
