# Chá de Casa Nova — Elisa e Gustavo

Site de confirmação de presença do chá de casa nova.

**Site no ar:** https://elisacristini.github.io/chaDeCasaNova/

## O que o site faz

- **Confirmação de presença:** o convidado diz se vai, quantas pessoas leva e pode deixar um recado.
- **Como chegar:** abre o endereço no Google Maps ou no Waze.
- **Salvar na agenda:** Google Agenda, ou um arquivo `.ics` para iPhone e Outlook.
- **Contagem regressiva** até o dia da festa.
- **Lista de presentes:** página separada ([`presentes.html`](presentes.html)) com os itens da lista do Bazar Zaffari e as lojas onde comprar. O convidado toca no item que vai dar para reservá-lo, e assim ninguém repete presente. A reserva é anônima: guarda só o código do produto e um identificador aleatório do navegador, que permite desfazer a reserva no mesmo aparelho.
- **Mural de recados:** mostra os recados com o primeiro nome de quem escreveu.
- **Painel de respostas:** abra o site com `#painel` no fim do link e digite a senha para ver quem confirmou.

## Como funciona

O site são dois arquivos HTML, sem nenhuma instalação: o [`index.html`](index.html) (convite e confirmação) e o [`presentes.html`](presentes.html) (lista de presentes). As respostas vão para uma planilha do Google por meio de um Google Apps Script. A URL do script fica na constante `API_URL`, no começo do `<script>` do `index.html`.

O Apps Script responde a três pedidos:

| Pedido | O que faz |
| --- | --- |
| `POST` com `nome`, `vai`, `pessoas` e `recado` | grava a resposta na planilha |
| `GET ?key=<senha>` | devolve as respostas para o painel |
| `GET ?mural=1` | devolve os recados (só o primeiro nome) para o mural |
| `GET ?presentes=1` | devolve os códigos dos presentes já reservados |
| `POST` com `acao=marcar` ou `acao=desmarcar`, `id` e `token` | reserva ou libera um presente |

O código da reserva de presentes está em [`apps-script-presentes.gs`](apps-script-presentes.gs), com as instruções de instalação no começo do arquivo.

Depois de mudar o Apps Script, publique de novo em **Implantar → Gerenciar implantações → Nova versão**. Assim o link continua o mesmo.

## Como atualizar o site

Edite o `index.html`, faça o commit e envie para a branch `main`. O GitHub Pages publica sozinho em um ou dois minutos.
