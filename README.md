# Redesign GTS · Kanban de chamados

**[Abrir demonstração online](https://lucazolvr.github.io/redesigngts/)** · [Ir direto ao Kanban](https://lucazolvr.github.io/redesigngts/#quadro) · **[Conversar com o Globo IA](https://lucazolvr.github.io/redesigngts/#chat)** · [Galeria de animações](https://lucazolvr.github.io/redesigngts/#animacoes) · [Explorar o Design System](https://lucazolvr.github.io/redesigngts/#design-system)

**Como distinguir uma escola sem conexão de uma ordem de serviço que continua aberta depois que a rede voltou?** O Conecta é um protótipo de atendimento escolar que separa três sinais no cartão de cada ordem de serviço (OS) — prioridade, prazo e recuperação da rede.

O projeto reúne um **Kanban interativo**, o **chat demonstrativo do Globo**, um **estudo de caso de UX** e um **Design System** no mesmo arquivo HTML. Funciona localmente, sem instalação de pacotes ou conexão com um servidor de atendimento.

![Comparação ilustrada da OS de Vila Aurora. À esquerda, o prazo ocupa uma faixa vertical. À direita, a falha ganha destaque, a recuperação aparece junto ao provedor e o atraso fica no rodapé.](docs/comparativo.svg)

*Ilustração do antes e depois com dados fictícios. A edição pública usa uma reconstrução da interface anterior para preservar os dados da operação.*

[Executar](#como-executar) · [Experimentar o fluxo](#roteiro-de-avaliação) · [Entender as decisões](#decisões-de-design) · [Design System](DESIGN.md) · [Escopo do produto](PRODUCT.md)

## Como executar

**Opção rápida.** Baixe o [ZIP do projeto](https://github.com/lucazolvr/redesigngts/archive/refs/heads/main.zip), extraia a pasta e abra `index.html` em um navegador moderno. Na visão geral, selecione **Abrir Kanban**. A fonte, os ícones, o mascote e a comparação estão incorporados ao HTML.

**Para desenvolvimento.** Com Git e Python 3 instalados, execute os comandos abaixo na mesma janela do terminal.

```sh
git clone https://github.com/lucazolvr/redesigngts.git
cd redesigngts
python -m http.server 8000 --bind 127.0.0.1
```

No Windows, se o comando `python` estiver indisponível, use `py -m http.server 8000 --bind 127.0.0.1`. No macOS ou Linux, use `python3` se necessário. Com o servidor em execução, abra um dos caminhos locais.

| Destino | Endereço local |
| --- | --- |
| Comparativo do redesign | [Visão geral](http://127.0.0.1:8000/#visao-geral) |
| Quadro de chamados | [Kanban](http://127.0.0.1:8000/#quadro) |
| Assistente de chamados | [Globo IA](http://127.0.0.1:8000/#chat) |
| Ocorrência do estudo de caso | [OS 900009](http://127.0.0.1:8000/#os-900009) |
| Animações do mascote | [Galeria do Globo](http://127.0.0.1:8000/#animacoes) |
| Biblioteca visual | [Design System](http://127.0.0.1:8000/#design-system) |

Use **Ctrl + C** no terminal para encerrar o servidor. Para avaliar persistência e cópia de conteúdo, prefira o servidor local e mantenha o mesmo endereço entre as sessões.

## Globo IA

[Abra a conversa](https://lucazolvr.github.io/redesigngts/#chat) pelo mascote da GTSnet no cabeçalho do guia ou no menu do Kanban. O chat simula um assistente de triagem. Ele usa regras locais e os dados do quadro inteiro, inclusive quando há filtros ativos. Nenhuma pergunta é enviada a um serviço de IA.

### Teste durante uma passagem de turno

1. Selecione **Resumir o turno**. Na base inicial, há 20 ordens abertas. Clique em **SLA vencido** para ver as cinco atrasadas.
2. Digite **Como está a OS #900014?**. Confira por que os 5/5 equipamentos normalizados ainda aparecem ao lado de um atraso de 4 horas. Clique na ficha e feche para voltar à conversa.
3. Escolha **Próximo passo**. O Globo considera a última OS consultada e sugere validar a conexão com a escola.
4. Use **Vincular OS**, procure **Vila Aurora** e selecione a #900009. Envie sem texto para receber o resumo. Escolha **Rascunhar nota** e revise o texto antes de copiar. A consulta não grava nada na ficha.

**Enter** envia e **Shift + Enter** cria uma linha. Em **Conversas**, busque, retome ou exclua o histórico. São mantidas até 12 conversas de 30 perguntas cada neste navegador. Cada resposta retrata o momento da consulta. Pergunte novamente para ver alterações no quadro. Use apenas dados fictícios.

## Galeria do Globo

[Explore as 12 animações da GTSnet](https://lucazolvr.github.io/redesigngts/#animacoes) em **Design System → Animações do Globo**. Cada cena explica quando usá-la e que interpretação evitar. Em [Fotos na nuvem](https://lucazolvr.github.io/redesigngts/#animacoes/upload), por exemplo, a marca de confirmação só faz sentido depois que a equipe recebe todos os anexos.

- Selecione uma miniatura ou use **←** e **→**. Em **Buscar no guia**, digite o nome de uma cena para abri-la diretamente.
- Pause, reinicie, ajuste a velocidade ou escolha um instante na barra de reprodução. Os três fundos permitem conferir o contraste e a transparência.
- **Copiar link** compartilha a cena atual. **Baixar SVG** salva a animação original em fundo transparente. **Imprimir guia** inclui as orientações das doze cenas.

A galeria está incorporada ao HTML e funciona offline em navegadores modernos com `DecompressionStream`. A prévia respeita a preferência de movimento reduzido. [Consulte a tabela de uso das cenas](DESIGN.md#animações-do-globo).

## Roteiro de avaliação

O quadro começa com **24 ordens fictícias distribuídas em seis etapas**. O exemplo abaixo usa duas delas para testar se a interface permite tomar decisões diferentes diante de prazos vencidos.

1. Abra o Kanban e procure **Vila Aurora**. Em Rede externa, localize a OS `#900009`.
2. Confira os sinais do cartão. As quatro barras indicam urgência, `+59d` registra o atraso e `0/1` informa que o único dispositivo ainda está em falha.
3. Abra **Notas** e confira o último registro antes de simular um novo contato. Volte ao cartão e use **+**, depois **Nota**, para registrar a próxima checagem.
4. Troque para **Lista**. Verifique se a consulta foi mantida e se a atualização pertence à mesma escola.
5. Substitua a busca por **Vale Celeste**. A OS `#900014` registra quatro horas de atraso e `5/5` dispositivos normalizados. A ordem continua em Rede interna. Antes de encerrá-la, confira o que ainda falta validar.

Para testar atribuição, procure **Porto Âmbar** em **Sem analista**. Atribua a OS `#900012` a uma pessoa e salve. O chamado deve sair do filtro. Limpe os filtros e busque pelo número para confirmar a mudança.

> [!TIP]
> Para repetir a demonstração com os dados iniciais, abra **Mais opções** e escolha **Restaurar exemplos**. A confirmação substitui as ordens e edições locais. Exporte antes os registros que quiser consultar depois. O CSV não restaura a sessão.

## Decisões de design

| Decisão | Benefício esperado | Risco a observar no teste |
| --- | --- | --- |
| Dar destaque à falha e aproximar escola e município | Reconhecer a ocorrência durante a triagem | Escolas de nome parecido podem exigir confirmação pelo INEP |
| Transferir o atraso da faixa lateral para o rodapé | Liberar largura para identificar a escola e o provedor | Um prazo vencido pode passar despercebido |
| Separar prioridade, prazo e normalização | Evitar confundir urgência com indisponibilidade | As barras de prioridade podem parecer intensidade de sinal |
| Reunir Agenda EACE e Contatos em duas abas | Reduzir a quantidade de comandos no cabeçalho | A última aba utilizada pode ser a fonte errada para a consulta seguinte |
| Exibir detalhes em um painel lateral | Facilitar a retomada da fila depois de consultar o histórico | No celular, o painel ocupa a tela inteira |
| Oferecer densidade padrão e compacta | Ajustar a quantidade de etapas visíveis à tarefa | Colunas estreitas podem truncar nomes importantes |

### O que o espaçamento comunica

No modo padrão em tela larga, a distância de **4 px** entre título e escola ajuda a ler os dois como parte da mesma identificação. O medidor aparece **8 px** abaixo do provedor e da fração. Entre colunas, **14 px** separam filas que podem receber cartões movidos por engano.

Essas medidas são escolhas do projeto. A [proximidade visual](https://www.nngroup.com/articles/gestalt-proximity/) ajuda a justificar o agrupamento e a [lei de Fitts](https://www.nngroup.com/articles/fitts-law/) orienta a avaliação dos alvos de interação. A adequação dos valores depende da tarefa, do dispositivo e de testes com a equipe.

Na seção **Espaçamento**, ajuste a largura útil para 1.200 px. O simulador apresenta quatro colunas no padrão e seis no compacto. Compare quantos nomes continuam legíveis em cada configuração.

## Guia interativo

A página inicial abre a documentação. Use **Buscar no guia** ou **Ctrl/Cmd + K** para encontrar um tema. Para compartilhar uma seção, use **Copiar link**. Os fragmentos abaixo também funcionam depois de `index.html`.

| Área | Rotas | O que consultar |
| --- | --- | --- |
| Estudo de UX | `#visao-geral` · `#estudo-de-caso` | Comparativo e roteiro da passagem de turno |
| Decisões e pesquisa | `#decisoes` · `#validacao` | Doze decisões, dez heurísticas, protocolo e ficha de teste em CSV |
| Fundamentos | `#design-system` · `#espacamento` | Cores, tipografia, formas, movimento e simulador de densidade |
| Interface | `#componentes` · `#padroes` | Controles interativos, estados, formulários e regras dos indicadores |
| Mascote | `#animacoes` | Doze cenas com aplicação, cuidados, controle de reprodução e SVG original |
| Acessibilidade | `#acessibilidade` | Contraste nos dois temas, teclado, toque e pontos de revisão |
| Implementação | `#icones` · `#tokens` | Pesquisa e cópia de SVG, exportação de variáveis CSS e JSON |
| Bibliografia | `#referencias` | Fontes comentadas, evidências e glossário |

Use **Imprimir guia** para abrir a impressão do navegador. Se o navegador oferecer a opção, escolha **Salvar como PDF**.

### Atalhos da operação

| Ação | Atalho |
| --- | --- |
| Focar a busca no quadro | `/` |
| Abrir ou selecionar o cartão em foco | `Enter` ou `Espaço` |
| Mover o cartão para a etapa vizinha | `Alt` + `←` ou `→` |
| Alternar abas de um painel ou agenda | `←` ou `→` |
| Salvar a nota rápida | `Ctrl` ou `Cmd` + `Enter` |
| Fechar a camada ativa ou sair da seleção | `Esc` |

A etapa também pode ser alterada no painel sem arrastar o cartão. Para transferir várias ordens, use **Mais opções**, **Selecionar chamados**, escolha o destino e confirme em **Mover**.

## Dados e limites

- **Persistência.** O navegador guarda ordens, conversas, preferências e a última agenda em `localStorage`. Outra origem ou outro navegador terá uma base independente. Um link de OS identifica o registro, sem transportar edições.
- **Indicadores.** O cabeçalho considera a base inteira. O resumo do quadro reflete os filtros. Na carga inicial, 5 das 20 ordens abertas estão vencidas. As paralisadas entram apenas no denominador do SLA.
- **Simulação.** Prazos são saldos estáticos. Não há autenticação, API, sincronização de equipe, telemetria de rede ou envio de mensagens. Use apenas dados fictícios.
- **Exportação.** O CSV contém a seleção ou o resultado filtrado. A opção **Baixar HTML** exporta o protótipo inicial. Quem recebe esse arquivo não recebe as alterações guardadas no navegador.
- **Evidência.** O estudo de caso apresenta hipóteses de melhoria. O protocolo propõe medir sucesso sem ajuda, tempo por tarefa, erros críticos, descoberta e facilidade percebida. Ainda não há resultados de testes com analistas. A verificação de pares de cores cobre apenas parte da acessibilidade.

## Estrutura e manutenção

| Arquivo | Finalidade |
| --- | --- |
| [index.html](index.html) | Aplicação autônoma com HTML, CSS, JavaScript, fontes, ícones e dados de demonstração |
| [DESIGN.md](DESIGN.md) | Referência de estilos, componentes, pontos de quebra e revisão visual |
| [PRODUCT.md](PRODUCT.md) | Público, escopo, regras e cenários de aceitação |
| [docs/comparativo.svg](docs/comparativo.svg) | Ilustração do antes e depois exibida neste README |
| [tests/kanban.test.mjs](tests/kanban.test.mjs) | Verificações de sintaxe, dados, SLA, medidor, rotas do guia, consultas do Globo e integridade das 12 animações |

Para editar a interface, procure `card()`, `meter()` e `orderForm()` em `index.html`. As respostas do assistente são calculadas por `globoReply()`. As ordens iniciais ficam em `demo` e as páginas do guia em `pages`. Ao alterar um ponto de quebra, confira também `calc()` e a tabela correspondente em [DESIGN.md](DESIGN.md).

### Testes

Com Node.js 20 ou superior, execute na raiz do projeto, sem instalar dependências.

```sh
node --test tests/kanban.test.mjs
```

Para revisar uma mudança visual, execute o roteiro de avaliação nos dois temas, alterne a densidade, teste a navegação por teclado e verifique a lista em largura reduzida. Os testes automatizados cobrem regras isoladas. Interação, foco e legibilidade precisam de revisão no navegador.

## Referências e créditos

- A galeria do [Globo da GTSnet](https://gtsnet.com.br/) reúne as 12 animações vetoriais do kit fornecido para o projeto. No chat, **Boas-vindas** toca uma vez e uma pose de **Suporte técnico** identifica as respostas. A inclusão do mascote nesta demonstração não concede licença de uso da marca.

- [Jakob Nielsen · 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) e [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) orientam a análise da hierarquia e das ações secundárias.
- [IBM Carbon · Spacing](https://carbondesignsystem.com/elements/spacing/overview/) apresenta uma abordagem para escalas de espaçamento.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) e [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) orientam a revisão de acessibilidade.
- [Geist](https://github.com/vercel/geist-font) e [Hugeicons](https://hugeicons.com/) fornecem a tipografia e os ícones. Os avisos de licença desses recursos estão preservados no começo de `index.html`.
