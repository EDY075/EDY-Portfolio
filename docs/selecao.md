
# Compartilhar uma seleção de projetos

Em Projetos, abra Buscar projetos ou pressione Ctrl + K. O botão + inclui um projeto. É possível buscar outros termos sem perder a seleção, revisar os itens marcados e retirar qualquer um. Use Abrir seleção para abrir a página com até seis projetos e compartilhar o endereço. Só os identificadores dos projetos entram no link. Nenhum contato é enviado. A lista original da busca fica em memória até a página ser recarregada.

A página filtra os primeiros seis identificadores recebidos, mantém a ordem e ignora entradas repetidas ou desconhecidas. Sem correspondência, oferece acesso ao catálogo. O link é relativo ao domínio atual. Para alguém de fora acessar, a versão precisa estar publicada.

## Teste de 31/12/2026

Com o site local compilado, execute node scripts/qa-selecao.mjs. BASE_URL permite ajustar a origem local e PLAYWRIGHT_MODULE aponta para a instalação de Playwright. O roteiro de seleção usa Chrome isolado com movimento reduzido e 17 tamanhos em duas escalas de texto para cada uma das duas telas. O teste qa-project-search.mjs também conferiu os 37 projetos e as 24 demonstrações. A validação não cobre zoom nativo, leitores de tela ou celulares físicos.

Em Buscar projetos, use Recomendar projetos para pesquisar por intenção. A recomendação por regras compara os termos com as áreas e tecnologias do catálogo e destaca as correspondências. Não usa modelo generativo nem envia o texto para terceiros.
