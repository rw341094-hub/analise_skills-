# Análise e tratamento — vendas_papelaria.csv

## Estrutura do arquivo original

- **Linhas:** 182
- **Colunas:** 8
- **Granularidade:** uma linha representa uma venda; `id_venda` identifica a venda.
- **IDs distintos:** 180; **IDs repetidos:** 2 grupos (V0010, V0020).
- **Período:** 2026-01-01 a 2026-03-31.

### Perfil das colunas

| Coluna | Tipo | Vazios no original | Valores distintos |
|---|---|---:|---:|
| id_venda | Identificador | 0 | 180 |
| data | Data | 0 | 90 |
| cidade | Dimensão | 0 | 6 |
| categoria | Dimensão | 0 | 4 |
| produto | Dimensão | 0 | 6 |
| quantidade | Métrica (inteiro) | 0 | 5 |
| preco_unitario | Métrica (decimal) | 0 | 6 |
| forma_pagamento | Dimensão | 4 | 4 |

## Problemas encontrados

- **Duplicatas:** 2 linhas repetidas integralmente, dos IDs `V0010, V0020`; não há IDs repetidos com dados divergentes.
- **Espaços em cidade:** 6 valores tinham espaços no início ou no fim.
- **Categoria inconsistente:** 3 linhas usam `acessórios` em minúsculas.
- **Pagamento vazio:** 4 linhas sem forma de pagamento.
- As demais colunas não têm valores vazios. Quantidades e preços não têm valores zero ou negativos; as datas estão no formato ISO `AAAA-MM-DD`.

## Tratamento aplicado à cópia

- Removidas somente as duas duplicatas exatas da mesma venda; nenhuma linha com conteúdo distinto foi descartada.
- Removidos espaços nas bordas de `cidade` em 6 linhas.
- Padronizada `categoria` para `Livros`, `Papelaria` e `Acessórios`, considerando variações de maiúsculas/minúsculas.
- Preenchidos 4 pagamentos vazios com `Não informado`.
- Criada `valor_venda` como `quantidade × preco_unitario`, com aritmética decimal.
- O arquivo original foi preservado.

## Resultado

- `papelaria_limpa.csv`: **180 linhas e 9 colunas**.
- Vendas: **180** (180 IDs distintos após remover as duas linhas duplicadas do original).
- Itens vendidos: **548 unidades** (soma da coluna `quantidade`).
- Valor total vendido: **R$ 20.059,00** (soma de `valor_venda`).
- Valor por categoria: Livros: **R$ 7.438,00**; Papelaria: **R$ 2.104,00**; Acessórios: **R$ 10.517,00**. A soma é **R$ 20.059,00**, igual ao total geral.
- Quantidade de vendas por categoria: Livros: 54, Papelaria: 61, Acessórios: 65.
- Cidades: Campinas: 70, Santos: 60, Sorocaba: 50.
- Pagamentos: Cartão: 52, Dinheiro: 56, Não informado: 4, Pix: 68.
