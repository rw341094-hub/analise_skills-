# Verificação da análise de vendas da papelaria

## Avaliação

**Pronta para compartilhar com ressalvas.** Os totais da cópia limpa foram recalculados e conciliam. As ressalvas são que a validação usa somente os arquivos locais e que revisei o código dos gráficos, mas não gerei nem inspecionei os PNGs.

## Arquivos e método

- Li `vendas_papelaria.csv`, `papelaria_limpa.csv`, `resumo.md` e `graficos.py`.
- Recalculei os valores com `.venv/Scripts/python.exe`, usando `Decimal` para somar `quantidade × preco_unitario` e conferir `valor_venda` linha a linha.
- Usei como base principal `papelaria_limpa.csv`, pois ela contém um registro por ID após a remoção das linhas duplicadas.

## Cálculos conferidos

| Base | Linhas | IDs de venda distintos | Unidades (`quantidade`) | Valor calculado |
|---|---:|---:|---:|---:|
| Original, antes de remover duplicatas | 182 | 180 | 550 | R$ 20.066,00 |
| Cópia limpa | 180 | 180 | 548 | R$ 20.059,00 |

- No original, `V0010` e `V0020` aparecem duas vezes cada, com linhas idênticas dentro de cada ID. A remoção de uma repetição de cada ID reduz o total em R$ 7,00 e em 2 unidades; assim, o total limpo é R$ 20.059,00 em **180 vendas distintas** e **548 unidades vendidas**.
- Recalculei `quantidade × preco_unitario` para as 180 linhas limpas. Todas coincidem com `valor_venda`.
- Valores por categoria na cópia limpa: Livros R$ 7.438,00; Papelaria R$ 2.104,00; Acessórios R$ 10.517,00. A soma é **R$ 20.059,00**, igual ao total geral.
- A contagem de vendas por categoria é Livros 54, Papelaria 61 e Acessórios 65; soma 180.
- Também conferi as contagens do resumo: Campinas 70, Santos 60 e Sorocaba 50; Cartão 52, Dinheiro 56, Não informado 4 e Pix 68.

## Revisão do código dos gráficos

`graficos.py` define `CSV_PATH` como `papelaria_limpa.csv` no diretório do próprio script. Para categoria e cidade, agrupa e soma `valor_venda`; portanto, a base e a métrica correspondem às da análise limpa. Os gráficos usam eixo vertical iniciado em zero e rótulos em reais. Não executei o script nem verifiquei visualmente os arquivos PNG.

## Correções e ressalvas

- Atualizei `resumo.md` para separar claramente valor vendido (R$ 20.059,00), número de vendas (180) e unidades (548), e para explicitar os valores monetários por categoria e sua conciliação.
- O total de R$ 20.066,00 no original inclui as duas linhas duplicadas. Para reportar vendas únicas, use o total da cópia limpa.
- A conferência é interna aos arquivos recebidos; não comparei os dados com caixa, notas fiscais ou outra fonte externa. O cálculo do valor vendido considera apenas quantidade vezes preço unitário, conforme as colunas disponíveis.
