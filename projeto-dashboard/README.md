# Dashboard de vendas da papelaria

O projeto lê `../papelaria_limpa.csv` sem alterá-lo e gera os dados JSON usados pelo site. O painel tem um botão compacto para alternar entre os temas claro e escuro e lembra a escolha neste navegador. Os rankings mostram produtos e cidades ordenados por unidades vendidas e acompanham os filtros.

## Preparar e abrir

No PowerShell, a partir desta pasta:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python preparar_dados.py
python -m http.server 8000 --directory site
```

Abra `http://localhost:8000` no navegador. Para rodar testes, use `python -m unittest discover` (ainda não há testes automatizados neste projeto).

## Publicação

A pasta `site/` é a pasta publicável em uma hospedagem estática. Gere `site/data.json` com `python preparar_dados.py` antes de publicar. O site não usa servidor de aplicação nem banco de dados.

## Definições

Uma linha da base limpa representa uma venda; a contagem de vendas usa IDs distintos de `id_venda`. Valor vendido é a soma de `valor_venda` (`quantidade × preco_unitario`) e ticket médio é o valor vendido dividido pela quantidade de vendas. Esses valores não representam lucro.
