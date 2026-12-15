---
name: Ordens de serviço
description: Kanban de conectividade escolar nos temas claro e escuro.
colors:
  globo: '#b94508'
  globo-dark: '#ffad71'
  globo-tint: '#fff3e9'
  globo-tint-dark: '#392820'
  globo-send: '#e65109'
  globo-send-dark: '#db4e07'
  accent: '#2563eb'
  accent-dark: '#3263d8'
  on-accent: '#ffffff'
  on-accent-dark: '#ffffff'
  paper: '#ffffff'
  paper-dark: '#151517'
  card: '#ffffff'
  card-dark: '#202023'
  base: '#f8f9fb'
  base-dark: '#1b1b1e'
  line: '#e6e7eb'
  line-dark: '#313136'
  soft: '#f3f4f6'
  soft-dark: '#222226'
  active: '#ededf0'
  active-dark: '#303035'
  text: '#18191f'
  text-dark: '#f4f5f8'
  ink: '#34363e'
  ink-dark: '#d6d9e0'
  muted: '#636772'
  muted-dark: '#afb4be'
  light: '#676b77'
  light-dark: '#a4abb6'
  focus: '#3874ed'
  focus-dark: '#86b7ff'
  blue: '#245dd4'
  blue-dark: '#95baff'
  green: '#087652'
  green-dark: '#5ad3a5'
  amber: '#9e6107'
  amber-dark: '#f5ba62'
  red: '#c42f3b'
  red-dark: '#ff858c'
  bar: '#17b58a'
  bar-dark: '#38d9a6'
  track: '#e6e8ec'
  track-dark: '#393a40'
  etapa-analise: '#3694e9'
  etapa-infraestrutura: '#9161df'
  etapa-externa: '#ed873b'
  etapa-interna: '#526fe6'
  etapa-paralisados: '#858b98'
  etapa-concluidos: '#12ac76'
  prioridade-baixa: '#3464a9'
  prioridade-baixa-fundo: '#eaf3ff'
  prioridade-baixa-dark: '#9ecbff'
  prioridade-baixa-fundo-dark: '#223954'
  prioridade-media: '#905b07'
  prioridade-media-fundo: '#fff2d7'
  prioridade-media-dark: '#f3ca74'
  prioridade-media-fundo-dark: '#433821'
  prioridade-alta: '#a44710'
  prioridade-alta-fundo: '#ffebdf'
  prioridade-alta-dark: '#ffac76'
  prioridade-alta-fundo-dark: '#483025'
  prioridade-urgente: '#bd2c3b'
  prioridade-urgente-fundo: '#ffe8e9'
  prioridade-urgente-dark: '#ff949c'
  prioridade-urgente-fundo-dark: '#4e272d'
  canvas: '#fcfcfd'
  lane: '#f2f3f5'
  selection: '#eaf1ff'
  canvas-dark: '#1b1b1d'
  lane-dark: '#101012'
  selection-dark: '#202f4c'
typography:
  headline:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 1.92rem
    fontWeight: 590
    lineHeight: 1.2
    letterSpacing: -0.04em
  dialog-title:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 1.29rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.031em
  title:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 1.04rem
    fontWeight: 570
    lineHeight: 1.35
    letterSpacing: -0.024em
  lane-title:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.9375rem
    fontWeight: 560
    lineHeight: 1.3
    letterSpacing: -0.02em
  body:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.89rem
    fontWeight: 415
    lineHeight: 1.45
    letterSpacing: -0.012em
  button:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.875rem
    fontWeight: 495
    letterSpacing: -0.012em
  provider:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.85rem
    fontWeight: 460
    lineHeight: 18px
    letterSpacing: -0.012em
  fraction:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.81rem
    fontWeight: 515
    letterSpacing: -0.008em
  label:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.77rem
    fontWeight: 440
    lineHeight: 1.15
    letterSpacing: 0.006em
  button-primary:
    fontFamily: Geist,"Segoe UI",Arial,sans-serif
    fontSize: 0.875rem
    fontWeight: 535
    letterSpacing: -0.012em
rounded:
  segment: 2px
  priority: 50%
  tag: 999px
  bloom: 18px
  chip: 7px
  control: 9px
  view: 10px
  card: 12px
  popup: 13px
  lane: 15px
  dialog: 20px
spacing:
  edge: clamp(20px,2.1vw,38px)
  gap: 14px
  inset: 10px
  pad: 15px
  stack: 11px
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.control}'
    padding: 0 16px
    height: 38px
    typography: '{typography.button-primary}'
  button-secondary:
    backgroundColor: '{colors.card}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 0 12px
    height: 36px
    typography: '{typography.button}'
  button-secondary-hover:
    backgroundColor: '{colors.base}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
  button-icon:
    textColor: '{colors.muted}'
    rounded: '{rounded.control}'
    height: 34px
    width: 34px
  button-quiet:
    textColor: '{colors.muted}'
    rounded: '{rounded.control}'
    padding: 0 12px
  button-quiet-current:
    backgroundColor: '{colors.selection}'
    textColor: '{colors.blue}'
    rounded: '{rounded.control}'
    padding: 0 12px
  switch-view:
    backgroundColor: '{colors.soft}'
    textColor: '{colors.muted}'
    rounded: '{rounded.view}'
    padding: 3px
  switch-view-current:
    backgroundColor: '{colors.card}'
    textColor: '{colors.text}'
    rounded: '{rounded.chip}'
    padding: 0 12px
    height: 30px
  search:
    backgroundColor: '{colors.card}'
    textColor: '{colors.text}'
    rounded: '{rounded.control}'
    padding: 0 9px 0 11px
    height: 36px
    width: clamp(214px,19vw,312px)
  field:
    backgroundColor: '{colors.card}'
    textColor: '{colors.text}'
    rounded: '{rounded.control}'
    padding: 0 11px
    height: 39px
  filter-chip:
    backgroundColor: '{colors.soft}'
    textColor: '{colors.text}'
    rounded: '{rounded.chip}'
    padding: 5px 9px
  filter-chip-hover:
    backgroundColor: '{colors.active}'
    textColor: '{colors.text}'
    rounded: '{rounded.chip}'
  priority-baixa:
    backgroundColor: '{colors.prioridade-baixa-fundo}'
    textColor: '{colors.prioridade-baixa}'
    rounded: '{rounded.priority}'
    width: 25px
    height: 25px
  priority-media:
    backgroundColor: '{colors.prioridade-media-fundo}'
    textColor: '{colors.prioridade-media}'
    rounded: '{rounded.priority}'
    width: 25px
    height: 25px
  priority-alta:
    backgroundColor: '{colors.prioridade-alta-fundo}'
    textColor: '{colors.prioridade-alta}'
    rounded: '{rounded.priority}'
    width: 25px
    height: 25px
  priority-urgente:
    backgroundColor: '{colors.prioridade-urgente-fundo}'
    textColor: '{colors.prioridade-urgente}'
    rounded: '{rounded.priority}'
    width: 25px
    height: 25px
  os-card:
    backgroundColor: '{colors.card}'
    textColor: '{colors.text}'
    rounded: '{rounded.card}'
    padding: '{spacing.pad}'
  meter:
    backgroundColor: '{colors.bar}'
    rounded: '{rounded.segment}'
    height: 4px
  menu:
    backgroundColor: '{colors.card}'
    textColor: '{colors.text}'
    rounded: '{rounded.popup}'
    padding: 6px
    width: 246px
  dialog:
    backgroundColor: '{colors.base}'
    textColor: '{colors.text}'
    rounded: '{rounded.dialog}'
    padding: '0'
    width: 580px
  toast:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.card}'
    padding: 12px 16px
  drawer:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    rounded: '{rounded.dialog}'
    width: clamp(610px,44vw,720px)
---

# Design System: Ordens de serviço

## Overview

O analista pode conferir a falha, a escola e a recuperação da rede diretamente no quadro. Ao abrir uma OS, o painel direito mantém o quadro ao fundo. Os filtros de equipe ficam à esquerda. O cabeçalho reúne os indicadores de monitoramento e as duas agendas de contatos.

A seção Design System do próprio HTML contém os componentes em funcionamento. O endereço #design-system abre o guia. O botão Baixar CSS reúne as variáveis dos dois temas.

## Colors

O azul indica a ação principal, o foco e as escolhas ativas. Cada coluna usa um pequeno traço de cor ao lado do nome. A prioridade usa de uma a quatro barras em um círculo colorido. O nome fica disponível no seletor e na descrição acessível do botão. O prazo vencido usa relógio de alerta e sinal de mais. O verde identifica a fração recuperada.

## Typography

A fonte Geist variável está incorporada ao HTML. Os títulos usam pesos de 560 a 600. Os dados operacionais usam algarismos tabulares. Os ícones Hugeicons usam uma grade de 24 por 24 e traço de 1,65.

## Layout

A navegação pode ser recolhida no computador. Até 820 px de largura ela se sobrepõe ao quadro. As colunas rolam de forma independente. As setas avançam entre etapas quando o quadro é mais largo que a área disponível.

| Largura útil do quadro | Padrão | Compacto |
| --- | --- | --- |
| Até 498 px | 1 | 1 |
| 499 a 750 px | 2 | 2 |
| 751 a 809 px | 3 | 3 |
| 810 a 994 px | 3 | 4 |
| 995 a 1000 px | 3 | 5 |
| 1001 a 1189 px | 4 | 5 |
| 1190 a 1429 px | 4 | 6 |
| 1430 a 1739 px | 5 | 6 |
| 1740 px ou mais | 6 | 6 |

Na lista, a tabela muda para linhas agrupadas em até 980 px de largura útil e empilha os campos em até 610 px.

## Elevation & Depth

Os cartões usam sombra curta sobre colunas de fundo neutro. O painel desliza pela direita durante 240 ms. Quem prefere movimento reduzido vê a mudança imediata.

## Shapes

As tags têm extremidades arredondadas. Os raios medem 9 px nos comandos, 12 px nos cartões, 15 px nas colunas e 20 px no painel.

## Components

### Globo IA e identidade do assistente

Na tela [Globo IA](https://lucazolvr.github.io/redesigngts/#chat), a cena de boas-vindas da GTSnet apresenta o personagem em 3,8 s. Ela toca uma vez e respeita `prefers-reduced-motion`. Nas respostas, a imagem estática com fone e o título “Globo IA” identificam o autor. O balão do usuário fica à direita. A posição, o nome e a forma distinguem os interlocutores sem depender da cor.

| Elemento | Medida ou estado | Efeito esperado e verificação |
| --- | --- | --- |
| Entrada no guia e no quadro | Mascote de 23 px dentro do botão | O mesmo rosto identifica o acesso nas duas áreas. Confira o nome acessível com o menu recolhido |
| Área da conversa | Até 744 px de largura | Alinha a pergunta, a resposta e as fichas. Em 320 px, confira a quebra do nome da escola e a visibilidade do número |
| Campo de texto | 16 px, laterais internas de 14 px, raio de 23 px na abertura | O texto cresce até 150 px ou 23% da altura disponível. A conversa continua rolável com o campo visível |
| Envio | Círculo de 40 × 40 px | O envio fica disponível com texto ou uma OS vinculada. Sem texto, o Globo resume a ficha |
| Sugestões | 38 px de altura mínima, 42 px em larguras de até 720 px | Quatro consultas demonstram o vocabulário aceito. Em telas pequenas, duas colunas reduzem o deslocamento horizontal |
| Resumo e fichas | Três indicadores e até três fichas iniciais | Cada contagem abre a consulta correspondente. Em uma lista maior, “Ver mais” revela o restante |
| Histórico | Busca, retomada e confirmação de exclusão | O usuário pode rever a decisão anterior e consultar a ficha atual. Excluir a conversa preserva a OS |

O laranja identifica a área de conversa. Use `--globo` para texto, `--globo-tint` para a seleção e `--globo-send` para o envio. O prazo vencido mantém o vermelho e um rótulo de atraso. A exportação de tokens inclui as variáveis dos dois temas.

O aviso de simulação explica que os dados são locais. Diante de uma ordem desconhecida ou de dois números conflitantes, o chat orienta a corrigir a referência. Um rascunho pode ser copiado e revisado. Apenas o painel da OS permite salvar mudanças.

### Animações do Globo

[A galeria interativa](https://lucazolvr.github.io/redesigngts/#animacoes) mantém as 12 miniaturas paradas para facilitar a comparação. Só a cena escolhida se move. A prévia toca uma vez e volta à pose da miniatura. A repetição depende de uma escolha explícita. Com movimento reduzido, a cena espera o comando de reprodução.

| Cena | Duração | Quando usar | Cuidado |
| --- | --- | --- | --- |
| [01 · Boas-vindas](https://lucazolvr.github.io/redesigngts/#animacoes) | 3,8 s | Primeira abertura do Globo IA | Mantenha o campo disponível desde o início. |
| [02 · Consulta de cobertura](https://lucazolvr.github.io/redesigngts/#animacoes/cobertura) | 4,1 s | Pesquisa do endereço de uma escola | O marcador localiza o endereço. A cobertura depende da consulta. |
| [03 · Conexão por fibra](https://lucazolvr.github.io/redesigngts/#animacoes/fibra) | 4,8 s | Confirmação de instalação pelo técnico | Confira a normalização da rede separadamente. |
| [04 · Teste de velocidade](https://lucazolvr.github.io/redesigngts/#animacoes/velocidade) | 4,2 s | Apresentação da ferramenta de medição | Informe o valor medido em Mbps e identifique o ponteiro como ilustração. |
| [05 · Sessão de cinema](https://lucazolvr.github.io/redesigngts/#animacoes/cinema) | 4,6 s | Apresentação de um benefício de streaming | Em incidentes de vídeo, priorize o diagnóstico. |
| [06 · Modo gamer](https://lucazolvr.github.io/redesigngts/#animacoes/gamer) | 4,4 s | Introdução a um tutorial de latência | Evite sugerir que o desempenho foi garantido. |
| [07 · Fotos na nuvem](https://lucazolvr.github.io/redesigngts/#animacoes/upload) | 4,4 s | Confirmação de anexos recebidos | Aguarde o sucesso de todos os arquivos. |
| [08 · Aula on-line](https://lucazolvr.github.io/redesigngts/#animacoes/aula) | 4,6 s | Abertura de um tutorial para escolas | Interrompa o movimento durante a leitura. |
| [09 · Chamada de vídeo](https://lucazolvr.github.io/redesigngts/#animacoes/trabalho) | 4,3 s | Convite para suporte por vídeo | Informe o estado da câmera e do microfone em controles próprios. |
| [10 · Suporte técnico](https://lucazolvr.github.io/redesigngts/#animacoes/suporte) | 4,5 s | Apresentação do canal de atendimento | Identifique o assistente e qualquer transferência para uma pessoa. |
| [11 · Sem limite de dados](https://lucazolvr.github.io/redesigngts/#animacoes/ilimitada) | 4,8 s | Comparação de planos com franquia ilimitada | Mostre as condições e a velocidade do plano. |
| [12 · Sempre conectado](https://lucazolvr.github.io/redesigngts/#animacoes/orbita) | 4 s | Abertura institucional da GTSnet | Para o estado real da conexão, mostre a leitura e seu horário. |

**Reprodução.** A barra permite examinar o início, o fim e as transições. As setas mudam de cena fora dos controles de ajuste. A troca entre os temas preserva o instante e a velocidade. As opções de fundo, repetição e velocidade se aplicam à prévia. O SVG baixado mantém o ciclo original e a transparência.

**Implementação.** Em `index.html`, `globoScenes` reúne descrição, orientação, cuidado e duração. A primeira animação reutiliza o SVG do chat. `globoPack` contém as outras onze em JSON compactado. A galeria só as descompacta quando é aberta. A prévia usa um escopo próprio para que gradientes e animações não interfiram no quadro. Os testes comparam o SHA-256 dos doze arquivos com os originais do kit.

### Barra do cabeçalho

Os indicadores Fora do SLA, Sites em falha e SIMET parado mantêm os valores visíveis e mostram o nome ao receber foco ou ao passar o ponteiro. Cada um filtra o quadro. Em telas estreitas, um toque abre a lista de ações.

### Agendas de contatos

Um único botão de agenda abre duas abas, Agenda EACE e Contatos. Cada aba preserva a sua busca enquanto a janela está aberta. O navegador guarda a última aba escolhida. A primeira permite copiar o e-mail. A segunda abre a OS da escola.

### Cartão de ordem de serviço

O círculo de prioridade antecede o número da OS. O botão + abre o menu de tag e nota junto ao cartão. Abaixo da cidade, a primeira tag aparece ao lado da última nota. Um contador indica as tags adicionais. Quando faltar espaço, a prévia da nota passa para a linha seguinte. Sem anotações, o cartão não reserva essa área. O rodapé reúne responsável, contagem de notas e prazo.

### Ações rápidas

O botão + se expande em duas opções, Tag e Nota. A animação respeita a preferência por movimento reduzido. O seletor de tags permite criar e remover etiquetas. O atalho Ctrl ou Cmd com Enter salva uma nota. Clique na prévia para ler o texto integral no painel. O filtro por tag se aplica ao Kanban e à lista.

### Normalização da rede

O medidor acompanha o provedor e a fração de dispositivos normalizados. Até 28 dispositivos, cada segmento representa um deles. Acima desse total, a barra é contínua.

### Painel de atendimento

O cabeçalho identifica a OS e a escola. Abertura, prazo e normalização aparecem antes dos seletores de etapa, prioridade e responsável. Visão geral, Rede, Notas e Atividade organizam os detalhes. O rodapé mantém as ações disponíveis. No celular o painel ocupa a tela inteira.

## Do's and Don'ts

### Do:

- **Do** Mantenha o provedor e a fração juntos, acima da barra de 4px.
- **Do** Mostre o prazo com ícone e texto, inclusive nas ordens pausadas e concluídas.
- **Do** Preserve o foco visível de 2px nos comandos de teclado.

### Don't:

- **Don't** Não use a cor da coluna para preencher a barra de normalização.
- **Don't** Não troque a fração por uma porcentagem sem o total de dispositivos.
- **Don't** Não esconda a prioridade quando a coluna ficar estreita. Preserve o círculo, o número de barras e a descrição acessível.

## Documentação e manutenção

A entrada do projeto abre a visão geral. O menu lateral separa o estudo de UX dos elementos reutilizáveis. O Kanban continua acessível em `#quadro`. Os links `#os-<número>` abrem o painel de uma ordem existente no navegador. As rotas abaixo funcionam diretamente, com o mesmo arquivo HTML.

| Endereço | Leitura ou ação |
| --- | --- |
| #chat | Conversar com o Globo, vincular uma OS e revisar o histórico local |
| #visao-geral | Comparar cartão e quadro, ampliar a reconstrução e abrir a ocorrência de Vila Aurora |
| #estudo-de-caso | Reproduzir a triagem e a passagem de turno |
| #decisoes | Revisar doze decisões e as dez heurísticas de Nielsen |
| #validacao | Planejar um teste comparativo e baixar a ficha CSV |
| #design-system | Inspecionar paleta, tipografia, forma e movimento |
| #espacamento | Alternar densidade e simular a largura útil |
| #componentes | Experimentar controles reais e consultar limites do medidor |
| #animacoes | Reproduzir as 12 cenas, consultar os critérios de uso e baixar cada SVG |
| #padroes | Conferir estados, conteúdo, regras dos indicadores e dados locais |
| #acessibilidade | Calcular contraste e testar interações |
| #icones | Buscar ícones e copiar o SVG |
| #tokens | Exportar CSS ou JSON nos dois temas |
| #referencias | Consultar fontes, evidências e vocabulário |

### Revisão de uma mudança

1. Registre a tarefa afetada e o risco em `decisions`. Mantenha observações sobre a captura separadas das hipóteses sobre o comportamento das pessoas.
2. Atualize as variáveis de tema em `:root` e confira os pares em `contrast()`. O exportador lê declarações globais e não inclui regras condicionais.
3. Exercite o componente em repouso, com foco, usando ponteiro e por teclado. Alterações no cartão de Componentes afetam a demonstração. O recorte comparativo usa dados iniciais estáveis.
4. Verifique as larguras nos limites das consultas de contêiner. Se um ponto de quebra mudar, atualize a simulação em `calc()`, o guia e a tabela deste arquivo.
5. Registre evidência por tarefa antes de alegar que houve melhora de eficiência ou redução de erro. Uma captura estática não serve como base para tempo de operação.

O contraste calculado usa cores sólidas. O controle de prioridade tem 25 px em largura normal e 24 px em coluna estreita. O tamanho do ícone não determina o tamanho do alvo. Os controles do cartão devem manter pelo menos 24 px nos dois eixos. Faça uma revisão manual de foco e leitor de tela antes de atestar conformidade.

A edição pública inclui uma reconstrução vetorial com dados fictícios. Use apenas exemplos sintéticos no HTML, nos relatórios de teste e em imagens de demonstração.
