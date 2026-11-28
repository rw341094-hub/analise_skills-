# Relatório do revisor — rodada 01

## Versão examinada

Arquivos novos da rodada, ainda sem commit. O repositório de origem estava no commit `9cdc3ca`.

Hashes SHA-256 da versão examinada:

- `preparar_dados.py`: `6F44B80A1C947468B8BBF6DDBB7566EBFD1FA4FE89D9948016FD3AADC371A554`
- `site/index.html`: `BA6CEF668B6EA9662FD903480EA182474EF4E2D5A59767B31CFC19C95A0E02EE`
- `site/app.js`: `6749B4812AA2B3F869B97153B47048DA5C685183809FE34CE8608F206F560C3E`
- `site/styles.css`: `6829A14E745A01995E98513429ABB159DAE81A715DCF7DF4C21C9B104F78E8A4`
- `site/data.json`: `5CDB342884E2232EE9BD17BEAEE22393E97CAC9395DA250381C756155212C5E7`

## Escopo e método

Fiz revisão estática de `preparar_dados.py`, `README.md`, `requirements.txt`, `site/index.html`, `site/app.js`, `site/styles.css` e do início de `site/data.json`, comparando a implementação com `.agents/AGENTS.md` e com as definições existentes no resumo da análise. Não executei testes, servidor HTTP nem navegador.

Comandos executados para leitura e identificação da versão:

- `Get-ChildItem -Recurse projeto-dashboard`: listagem dos arquivos da entrega.
- `Get-Content` nos arquivos listados acima e em `.agents/AGENTS.md`: inspeção estática.
- `Get-FileHash ... -Algorithm SHA256`: hashes registrados nesta revisão.

## Achados

1. **Médio — texto sugere fatos que a base não sustenta.** `site/index.html` mostra `EST. 2026`, que pode ser lido como ano de fundação do negócio; a base apenas cobre vendas de 2026. O cabeçalho também diz “Dados atualizados”, embora o período disponível termine em 31/03/2026. Recomendo trocar por textos neutros, como “PERÍODO ANALISADO” e “Base analisada”, ou exibir explicitamente o intervalo.
2. **Médio — risco de corte dos valores dos indicadores em celulares estreitos.** Em `site/styles.css`, até 440 px, os três cartões continuam lado a lado e o valor monetário usa 18 px. Com largura de página próxima de 292 px, a área útil de cada cartão fica em torno de 72 px; valores como `R$ 20.059,00` podem excedê-la. Como `.kpi-card` tem `overflow: hidden`, há risco de o texto ser cortado. Ajustar o layout ou permitir quebra/ajustar a tipografia e confirmar visualmente em viewport estreito.
3. **Baixo — legibilidade e contraste visual ainda precisam de conferência.** Há textos de 8–10 px e várias cores de texto claras sobre fundos claros em `site/styles.css`. A revisão por inspeção do CSS não substitui a checagem visual e de contraste em tela real.

## Aspectos coerentes na leitura estática

- `preparar_dados.py` aponta para `../papelaria_limpa.csv`, seleciona as colunas usadas e rejeita ausências, IDs duplicados ou divergência entre `valor_venda` e `quantidade × preco_unitario`; escreve JSON em `site/` sem alterar o CSV.
- O README define venda como `id_venda` distinto, ticket médio como valor vendido dividido por vendas e declara que os valores não representam lucro.
- `app.js` calcula os três indicadores após aplicar conjuntamente categoria e cidade; os mesmos registros alimentam os dois gráficos e a tabela. A contagem de vendas usa IDs distintos. O estado vazio limpa tabela/gráficos e evita divisão por zero no ticket médio.
- A tabela oferece os valores por registro como alternativa textual aos gráficos; controles são elementos nativos `select` e `button`, com rótulos associados.
- O README aponta `site/` como pasta de publicação e documenta preparação e servidor HTTP local.

## Pendências e status

- Inicialização por HTTP, erros de JavaScript, interação real com filtros, seleção vazia/limpar, teclado, responsividade e legibilidade em tamanhos distintos: **PENDENTES**; não foram executados testes nem abertas páginas em navegador.
- O README menciona `python -m unittest discover`, mas informa que ainda não há testes automatizados. Portanto, esse comando não comprova cobertura da entrega; criação e execução da suíte seguem **PENDENTES** conforme a política desta rodada.
- Os achados 1 e 2 devem voltar ao construtor para correção antes de declarar a entrega pronta para compartilhar.

**Status: PENDENTE.** A revisão estática identificou correções recomendadas e verificações de interface ainda não realizadas.
