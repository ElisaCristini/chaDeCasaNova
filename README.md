# Chá de Casa Nova — Elisa e Gustavo

Site de confirmação de presença do chá de casa nova.

**Site no ar:** https://elisacristini.github.io/chaDeCasaNova/

📅 Sábado, 30 de janeiro de 2027, às 15h
📍 Salão de festas — R. Gen. Câmara, 413 · Centro Histórico, Porto Alegre – RS

## O que o site faz

- **Confirmação de presença:** o convidado diz se vai, quantas pessoas leva e pode deixar um recado.
- **Como chegar:** abre o endereço no Google Maps ou no Waze.
- **Salvar na agenda:** Google Agenda, ou um arquivo `.ics` para iPhone e Outlook.
- **Contagem regressiva** até o dia da festa.
- **Mural de recados:** mostra os recados com o primeiro nome de quem escreveu.
- **Painel de respostas:** abra o site com `#painel` no fim do link e digite a senha para ver quem confirmou.

## Como funciona

O site inteiro está em um único arquivo, o [`index.html`](index.html), sem nenhuma instalação. As respostas vão para uma planilha do Google por meio de um Google Apps Script. A URL do script fica na constante `API_URL`, no começo do `<script>` do `index.html`.

O Apps Script responde a três pedidos:

| Pedido | O que faz |
| --- | --- |
| `POST` com `nome`, `vai`, `pessoas` e `recado` | grava a resposta na planilha |
| `GET ?key=<senha>` | devolve as respostas para o painel |
| `GET ?mural=1` | devolve os recados (só o primeiro nome) para o mural |

Depois de mudar o Apps Script, publique de novo em **Implantar → Gerenciar implantações → Nova versão**. Assim o link continua o mesmo.

## Como atualizar o site

Edite o `index.html`, faça o commit e envie para a branch `main`. O GitHub Pages publica sozinho em um ou dois minutos.
