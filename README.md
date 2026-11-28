# Análise de vendas de papelaria

Projeto de limpeza e análise de uma base de vendas de papelaria, com um resumo dos resultados e gráficos do valor vendido por categoria e cidade.

## Arquivos

- `vendas_papelaria.csv`: dados originais, preservados sem alterações.
- `papelaria_limpa.csv`: dados tratados, com uma linha por venda e a coluna `valor_venda`.
- `resumo.md`: descrição dos dados, dos tratamentos e dos principais resultados.
- `verificacao.md`: conferência dos totais e observações sobre a análise.
- `graficos.py`: script para gerar os gráficos a partir de `papelaria_limpa.csv`.
- `categorias.png` e `cidades.png`: gráficos gerados pelo script.

## Executar

Requer Python 3.10 ou superior.

```bash
python -m venv .venv
```

Ative o ambiente virtual e instale as dependências:

```bash
python -m pip install -r requirements.txt
```

Gere ou atualize os gráficos com:

```bash
python graficos.py
```

O script salva `categorias.png` e `cidades.png` na pasta do projeto e imprime os totais calculados.

## Resultado principal

A base tratada contém 180 vendas distintas e 548 unidades. O valor vendido calculado é **R$ 20.059,00**. O resumo detalha os valores por categoria e cidade.
