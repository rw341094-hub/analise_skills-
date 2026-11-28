# Relatório final — dashboard de vendas

## Versão

Entrega local derivada do commit-base `9cdc3ca`, com as correções registradas nas rodadas 01–03. Os arquivos do dashboard ainda não foram commitados.

## Entrega

- `preparar_dados.py` lê `../papelaria_limpa.csv` e gera `site/data.json`, sem alterar a base de origem.
- `site/` contém o HTML, CSS, JavaScript e JSON necessários para hospedagem estática.
- O painel apresenta valor vendido, quantidade de vendas distintas e ticket médio; gráficos por categoria e cidade; rankings de produtos e cidades por unidades vendidas; tabela de vendas; filtros de categoria e cidade; ação para limpar filtros; estado sem resultados; e botão compacto de tema claro/escuro com preferência salva no navegador.
- `README.md` documenta a preparação dos dados e a abertura local por HTTP.

## Conferência dos dados

O recálculo independente registrado pelo tester encontrou 180 vendas distintas, 548 unidades, valor vendido de R$ 20.059,00 e ticket médio de R$ 111,44. Os totais por categoria e cidade conciliam com o total geral. A métrica é valor vendido, não lucro.

## Testes e revisão

Os relatórios do tester e do revisor registram a revisão estática do código e das correções responsivas. Não foram criados ou executados testes automatizados nem foi aberto o site em navegador nesta rodada; portanto, carregamento HTTP, interações dos filtros, acessibilidade prática, contraste e renderização em diferentes telas permanecem **PENDENTES**.

## Status

**PENDENTE** — a implementação está pronta para revisão, mas as verificações de execução e interface ainda precisam ser feitas.

## Como abrir

No PowerShell, a partir de `projeto-dashboard/`:

```powershell
python preparar_dados.py
python -m http.server 8000 --directory site
```

Abra `http://localhost:8000`. Para publicação em hospedagem estática, use a pasta `site/` e gere `site/data.json` antes de publicar.
