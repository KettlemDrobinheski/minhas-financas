# Minhas Finanças — Roadmap

> Seu dinheiro, suas escolhas, suas conquistas.

Desenvolver um sistema de gestão financeira pessoal simples e intuitivo, com identidade feminina, elegante e profissional. Preparar a versão 1.1.0 para possível distribuição pública como aplicação estática.

**Versão estável registrada** — 1.0.0 (MVP). O planejamento anterior registra testes e publicação no GitHub Pages para essa versão.

**Versão em desenvolvimento** — 1.1.0. A proprietária validou manualmente a edição e o cancelamento. A responsividade segue pendente de validação. Subtarefas 03.01 e 03.02 implementadas e testadas em simulação. A 03.03 aguarda autorização.

## Base preservada

O MVP reúne formulário de entradas e saídas, validação, histórico, exclusão com confirmação, cálculo de entradas, saídas e saldo, apresentação em reais e persistência local. Preservar esses comportamentos e os registros anteriores em toda a evolução.

### Correções implementadas na versão 1.1.0

| Bug | Etapa | Comportamento corrigido |
| --- | --- | --- |
| 03 | 01 | Ao trocar o tipo, a lista de categorias é reconstruída com uma única opção padrão. |
| 01 | 02 | A edição atualiza os cinco campos do registro encontrado, mantém o ID e evita duplicação. |
| 02 | 02 | Após salvar, o formulário volta ao cadastro. Excluir o registro em edição também encerra a edição. |
| 05 | 02 | Título e botões refletem o modo atual. Cancelar descarta o rascunho sem gravar. |

Os testes simulados anteriores cobriram 100 alternâncias de tipo, cancelamento, exclusão, novos cadastros e recarregamento. O cenário de edição terminou com três registros e saldo de R$ 470,00. A homologação no navegador continua aberta.

## Diretrizes para toda a versão

- Usar HTML5, CSS3, JavaScript puro (Vanilla JavaScript), LocalStorage, ícones SVG, Git e GitHub. Não adicionar frameworks, bibliotecas externas, bancos de dados externos ou dependências.
- Trabalhar em uma etapa e uma funcionalidade por vez. Manter código legível e comentários em português nas principais responsabilidades.
- Preservar os dados e as funcionalidades existentes. Testar cada mudança com dados fictícios isolados. Nunca enviar dados financeiros pessoais, backups ou erros intencionais ao GitHub.
- Após cada implementação, relatar alterações, arquivos, testes, resultados e pendências. Aguardar aprovação da proprietária antes de avançar.
- Usar Conventional Commits em inglês. Somente a proprietária realiza commits e pushes, manualmente.
- Marcar [x] apenas para trabalho realizado. Manter [ ] para o que falta implementar ou verificar. Os critérios de aceitação descrevem como validar a etapa.

**Limites do armazenamento** — O LocalStorage mantém dados no perfil do navegador e na origem do site. Não oferece autenticação de usuários nem sincronização entre dispositivos. Limpar os dados do site pode apagar os registros. Mudar de endereço pode deixar os dados anteriores inacessíveis na nova origem. A recuperação depende de uma cópia válida. A ferramenta de backup está prevista na etapa 13.

## Identidade visual planejada

| Cor | Código | Aplicação sugerida |
| --- | --- | --- |
| Malva | `#8B5C83` | Ações principais |
| Rosé | `#E8B4C8` | Destaques |
| Lavanda | `#F3EAF8` | Áreas de apoio |
| Off-white | `#FCF9F7` | Fundo |
| Ameixa | `#302637` | Texto principal |

Usar cards arredondados, sombras suaves, tipografia moderna disponível no sistema e ícones SVG. Conferir contraste e legibilidade. Apresentar números, textos e tabelas sem gráficos.

## Plano de entrega da versão 1.1.0

As dependências abaixo indicam os recursos necessários. A sequência de trabalho segue a numeração. Quando um módulo futuro fornecer dados ao dashboard, concluir a integração na etapa indicada e manter essa verificação aberta até lá.

### 01 — Categorias financeiras

**Dependências** — Formulário e histórico do MVP.

- [x] Separar as categorias de entrada e saída, validar a seleção e exibir a categoria no histórico.
- [x] Preservar a leitura de registros antigos sem categoria e exibir “Sem categoria”.
- [x] Corrigir a duplicação e testar alternâncias em simulação.
- [ ] Conferir no navegador as opções após alternar o tipo, salvar e limpar o formulário.

**Critérios de aceitação** — A lista inicial tem sete categorias de entrada ou dezoito de saída, além de uma opção “Selecione uma categoria”. Alternâncias repetidas não acumulam opções. Registros antigos continuam visíveis.

### 02 — Edição e cancelamento de movimentações

**Dependências** — Etapa 01 e identificadores das movimentações.

- [x] Recuperar descrição, valor, tipo, categoria e data. Permitir alternar entre registros.
- [x] Atualizar pelo ID, tratar registro ausente, persistir e recalcular histórico e totais.
- [x] Exibir “Editar movimentação”, “Salvar alterações” e “Cancelar edição” no modo de edição.
- [x] Restaurar o cadastro após salvar, cancelar ou excluir o registro selecionado. Testar em simulação.
- [x] Validar manualmente a edição e o cancelamento (validação realizada pela proprietária).
- [ ] Verificar responsividade em computador e celular e testar cancelamento com campos inválidos.

**Critérios de aceitação** — Cancelar não altera registros, saldo ou armazenamento. Salvar preserva o ID. Excluir outro registro mantém a edição. Cadastrar R$ 100 de entrada e R$ 30 de saída, editar a entrada para R$ 200 e adicionar R$ 300 resulta em três registros e R$ 470 após recarregar.

### 03 — Segurança dos dados e precisão monetária

**Dependências** — Formato atual dos registros e fluxos das etapas 01 e 02.

- [x] 03.01 — Distinguir primeiro acesso de falhas de leitura do LocalStorage, informar a indisponibilidade e bloquear gravações após falha.
- [x] 03.02 — Validar JSON, campos, datas, categorias e unicidade dos IDs. Aceitar registros antigos sem o campo de categoria. Bloquear operações e ocultar totais diante de inconsistências, sem alterar o original.
- [ ] Tratar falhas de gravação, incluindo falta de espaço. Manter os dados anteriores e sinalizar alterações não salvas.
- [ ] Converter valores legados em reais para centavos inteiros com identificação de formato, cópia de segurança e validação antes da substituição.
- [ ] Calcular em centavos, formatar em reais e testar conversão repetida, arredondamento e recuperação de falhas.

**Critérios de aceitação** — R$ 0,10 + R$ 0,20 resulta em 30 centavos. R$ 12,34 permanece 1.234 centavos após dois carregamentos. IDs, campos, quantidades e totais conferem após a migração. Dados inválidos e falhas de escrita não apagam o original nem geram confirmação falsa.

**Verificação da 03.02** — Em simulação com dados fictícios, 39 casos de conteúdo inválido foram bloqueados sem gravação. Passaram os testes de lista vazia, registros válidos e antigos, falhas de leitura, cadastro, edição, cancelamento e exclusão. Validação em navegador real pendente.

### 04 — Redesign e identidade visual

**Dependências** — Etapas 01 a 03 e identidade visual definida neste documento.

- [ ] Aplicar nome, slogan, paleta, tipografia, cards financeiros e ícones SVG.
- [ ] Criar menu lateral e navegação responsiva para computador e celular.
- [ ] Padronizar formulários, botões, tabelas, confirmações e mensagens de erro.
- [ ] Verificar contraste, rótulos, nomes acessíveis dos controles, foco visível e navegação por teclado.

**Critérios de aceitação** — Os fluxos existentes continuam utilizáveis com teclado e toque. Em telas estreitas, menu, campos e ações ficam acessíveis sem sobreposição ou corte. Informações essenciais não dependem apenas de cor ou ícone.

### 05 — Dashboard

**Dependências** — Etapas 03 e 04 para o painel inicial. As etapas 09 a 12 fornecem vencimentos, reservas, integração e nome.

- [ ] Exibir saudação com alternativa para nome ausente, saldo disponível, entradas e saídas.
- [ ] Oferecer ações rápidas para os fluxos disponíveis.
- [ ] Preparar estados vazios para reservas e próximos vencimentos, sem inventar valores.
- [ ] Validar dados integrados na etapa 11 e saudação personalizada na etapa 12.

**Critérios de aceitação** — O painel inicial reflete o histórico e as ações abrem o fluxo correto. Na validação integrada, nome, reservas e vencimentos correspondem aos módulos de origem e são atualizados após alterações.

### 06 — Movimentações, filtros e histórico

**Dependências** — Etapas 01 a 05.

- [x] Disponibilizar cadastro, edição, cancelamento e exclusão com confirmação.
- [ ] Organizar o histórico por data e pesquisar por descrição e categoria.
- [ ] Combinar filtros por período, mês, ano, categoria e tipo.
- [ ] Exibir resumo do período, resultado vazio e ação de limpar filtros.

**Critérios de aceitação** — A pesquisa combinada com os filtros retorna somente registros compatíveis. Os totais da seleção correspondem às linhas visíveis. Limpar filtros restaura o histórico completo sem alterar os dados.

### 07 — Contas fixas mensais

**Dependências** — Etapas 03 e 06.

- [ ] Cadastrar, editar e excluir contas recorrentes, como aluguel, água, energia e internet.
- [ ] Definir vencimento e valor fixo ou variável. Permitir ajustar o valor de um mês.
- [ ] Gerar e persistir ocorrências mensais, tratando meses curtos.
- [ ] Marcar e desmarcar pagamentos com vínculo à movimentação correspondente.

**Critérios de aceitação** — Reabrir o mês não duplica contas. Ajustar um mês preserva os anteriores. Pagar gera uma única saída e desfazer o pagamento reverte apenas essa saída.

### 08 — Parcelamentos

**Dependências** — Etapas 03 e 06 e fluxo de pagamento da etapa 07.

- [ ] Cadastrar descrição, total da compra, quantidade de parcelas e primeiro vencimento.
- [ ] Gerar parcelas mensais em centavos e distribuir o resto da divisão.
- [ ] Registrar parcelas já pagas, marcar e desmarcar pagamentos, editar, excluir e persistir a compra.
- [ ] Exibir parcelas pagas e pendentes, progresso em texto, total pago, saldo restante e quitação.

**Critérios de aceitação** — Uma compra de R$ 100,00 dividida em três parcelas deve totalizar exatamente R$ 100,00. Total pago mais saldo restante equivale ao valor contratado. Reabrir ou editar a compra não duplica pagamentos.

### 09 — Controle de vencimentos

**Dependências** — Etapas 07 e 08.

- [ ] Reunir contas e parcelas por vencimento, distinguindo próximas, vencendo hoje, atrasadas e pagas.
- [ ] Exibir totais pendentes e em atraso, com indicadores visuais e rótulos textuais.
- [ ] Alimentar a lista de próximos vencimentos do dashboard.

**Critérios de aceitação** — Uma obrigação de hoje não aparece em atraso. A partir do dia seguinte, se não paga, entra no total atrasado. Ao pagar, sai das pendências e dos próximos vencimentos.

### 10 — Meu porquinho

**Dependências** — Etapas 03, 04 e 06.

- [ ] Criar reservas com ícone SVG de porquinho, saldo inicial e histórico persistente.
- [ ] Criar, editar e excluir metas com valor desejado e prazo opcional. Mostrar valor restante, percentual e conclusão em texto.
- [ ] Registrar depósitos e retiradas como transferências internas e impedir retiradas acima do saldo reservado.
- [ ] Separar disponível e reservado, calcular patrimônio total e alimentar o resumo de reservas.

**Critérios de aceitação** — Com R$ 500 disponíveis e nenhuma reserva, depositar R$ 100 deixa R$ 400 disponíveis e R$ 100 reservados. O patrimônio permanece R$ 500, sem receita ou despesa extra. Retirar R$ 101 é bloqueado. Atingir o alvo conclui a meta.

### 11 — Integração dos módulos financeiros

**Dependências** — Etapas 05 a 10.

- [ ] Sincronizar histórico, dashboard, contas, parcelas, vencimentos e reservas.
- [ ] Vincular pagamentos às saídas e reconciliar edição, exclusão e reversão sem duplicidade.
- [ ] Conferir saldo disponível, dinheiro reservado, patrimônio e totais após recarregar.

**Critérios de aceitação** — Cada pagamento afeta o saldo uma única vez. Desmarcar restaura os totais anteriores. Transferências internas preservam o patrimônio. Indicadores e registros de origem conferem inclusive após recarregar.

### 12 — Configurações e personalização

**Dependências** — Etapas 01, 04, 05 e 06.

- [ ] Salvar nome e preferências de interface no navegador.
- [ ] Aplicar o nome à saudação e manter uma alternativa quando estiver vazio.
- [ ] Personalizar categorias por tipo preservando vínculos com o histórico e os filtros.

**Critérios de aceitação** — Preferências e saudação persistem após recarregar. Alterar categorias mantém registros anteriores acessíveis e seus valores intactos. O nome não funciona como autenticação.

### 13 — Backup e recuperação

**Dependências** — Etapa 03 e formatos dos dados das etapas 06 a 12.

- [ ] Exportar backup completo em JSON com versão do formato e movimentações em CSV para consulta.
- [ ] Validar formato, tipos, valores, IDs e vínculos antes de importar JSON.
- [ ] Exibir resumo do impacto, preservar cópia anterior e pedir confirmação explícita antes de substituir dados.
- [ ] Testar restauração, cancelamento, arquivo inválido e falha de gravação.

**Critérios de aceitação** — Exportar e restaurar em ambiente vazio reproduz registros, preferências, vínculos e totais. Cancelar, importar conteúdo inválido ou falhar ao gravar preserva os dados anteriores.

### 14 — Testes e homologação

**Dependências** — Etapas 01 a 13, incluindo integrações posteriores do dashboard.

- [ ] Executar testes funcionais e de regressão de todos os módulos e dos bugs 01, 02, 03 e 05.
- [ ] Conferir centavos, arredondamentos, migração, persistência, integridade, duplicidades e restauração de backup.
- [ ] Testar no navegador em computador e celular, com teclado e toque. Verificar contraste, foco, rótulos e Console.
- [ ] Registrar resultados e pendências, corrigir falhas autorizadas, repetir testes e solicitar homologação da versão 1.1.0.

**Critérios de aceitação** — O relatório identifica ambientes, cenários, resultados e limitações. Não há falhas bloqueantes de uso ou integridade. A proprietária aprova a versão antes da publicação.

### 15 — Publicação oficial

**Dependências** — Homologação da etapa 14 e autorização da proprietária para publicação.

- [ ] Revisar ROADMAP.md, atualizar README.md e criar CHANGELOG.md.
- [ ] Documentar uso, limites do LocalStorage, ausência de sincronização e autenticação, backup e recuperação antes de mudar de origem.
- [ ] Conferir arquivos públicos e excluir dados pessoais, backups e material de treino da entrega.
- [ ] Reservar à proprietária o commit final, a tag v1.1.0 e o push manual.
- [ ] Publicar a versão estática no GitHub Pages e validar o endereço público com dados fictícios.

**Critérios de aceitação** — A versão publicada corresponde à tag aprovada. Navegação, SVGs, persistência e recuperação funcionam na origem publicada. A documentação explica onde os dados ficam e como preservá-los.
