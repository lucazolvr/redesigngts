# Redesign GTS · Escopo do produto

## Para quem

Analistas que acompanham a conectividade de escolas em filas de atendimento e precisam dar continuidade ao trabalho de outro turno.

## Decisão que a interface deve apoiar

Uma escola pode ter voltado a funcionar enquanto a ordem de serviço continua vencida. Há três perguntas distintas antes de agir.

| Pergunta | Sinal no cartão | Onde confirmar |
| --- | --- | --- |
| Qual é a urgência definida pela equipe? | Uma a quatro barras junto ao número da OS | Seletor de prioridade |
| Quanto tempo resta ou quanto passou do prazo? | Relógio e duração no rodapé | Prazo SLA no painel |
| A rede se recuperou? | Fração e medidor junto ao provedor | Aba Rede |

## Fluxos que a demonstração cobre

- Localizar uma ocorrência por número, escola ou município e comparar a mesma fila nas vistas Kanban e Lista.
- Consultar a rede e o histórico antes de registrar uma nota ou encaminhar uma OS.
- Mover ordens individualmente ou em lote e desfazer a última alteração disponível.
- Escolher entre contatos escolares e equipe institucional sem sair do cabeçalho.
- Exportar a seleção, revisar o Design System e planejar testes de usabilidade.

## Globo IA na passagem de turno

O analista que assume a fila quer saber quais prazos venceram e qual escola continua sem conexão. Em [Globo IA](https://lucazolvr.github.io/redesigngts/#chat), o resumo apresenta os três indicadores e até três ordens com prazo ativo, começando pelo menor saldo de horas. Uma OS pode estar em mais de um indicador. Somar as três contagens superestima a fila.

O assistente consulta o quadro inteiro. O analista pode identificar uma escola pelo município, selecionar uma ordem, pedir o próximo passo e copiar um rascunho. O chat nunca modifica a ficha. A revisão e o salvamento cabem ao analista no painel da OS.

**Hipótese a validar.** O resumo pode ajudar na triagem sem aumentar o risco de confundir recuperação técnica com conclusão. Compare sessões com e sem o chat. Registre o tempo até abrir a primeira ordem correta, quantas fichas foram abertas e se o participante encerrou indevidamente a OS #900014. Alterne a ordem dos cenários entre participantes.

## Cenários de aceitação

| Dado inicial | Tarefa | Resultado esperado |
| --- | --- | --- |
| Vila Aurora · #900009 | Buscar a escola e conferir a recuperação | A OS tem 59 dias de atraso e 0/1 dispositivo normalizado |
| Vale Celeste · #900014 | Distinguir rede recuperada de ordem encerrada | A fração é 5/5 e a OS segue em Rede interna |
| Porto Âmbar · #900012 | Filtrar Sem analista, atribuir uma pessoa e salvar | A OS sai do filtro e continua acessível pelo número |
| Globo IA · Resumir o turno | Consultar o quadro inicial e abrir SLA vencido | O resumo indica 5 atrasos, 8 sites em falha e 5 ordens sem analista. A lista de atrasos começa pela #900009 |
| Globo IA · OS vinculada | Vincular #900014 e perguntar sobre #900012 | A resposta pede um único número, sem misturar fichas |
| Globo IA · Histórico | Retomar uma conversa e consultar a OS após uma edição | O texto antigo é preservado e a nova consulta incorpora a edição |

## Limites da demonstração

O Globo simula respostas por regras locais, sem modelo de linguagem. O histórico guarda as últimas 12 conversas, com até 30 perguntas cada, no navegador. As respostas não acompanham edições posteriores. Excluir uma conversa preserva o quadro.

As 24 ordens iniciais são fictícias. Os prazos representam saldos estáticos em horas. O monitoramento, as agendas e os indicadores usam os exemplos locais. Não há autenticação, sincronização entre pessoas, envio de mensagens ou conexão com sistemas de produção.

A equipe deve revisar a regra de SLA antes de integrar dados reais. No protótipo, ordens paralisadas contam como abertas, mas não entram no numerador de ordens vencidas.

A análise de UX parte de uma referência visual. A edição pública substitui a captura por uma reconstrução. A comparação de desempenho exige as duas interfaces funcionais e tarefas equivalentes.
