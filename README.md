# PulseFit OS

Plataforma SaaS conceitual e demonstração interativa voltada para **academias, studios fitness, boxes e personal trainers**, com foco em retenção de alunos, cobrança recorrente via Pix/Cartão, fechamento de pacotes mensais e prescrição de treinos assistida por IA.

> **Demo estática (GitHub Pages):** Os dados exibidos na aplicação são simulados localmente no navegador para fins de demonstração e validação de produto.

## Principais fluxos na demonstração

- **Dashboard & Retenção:** Acompanhamento de MRR simulado, alunos ativos, radar de risco de evasão e simulação de recuperação automática com IA + Pix.
- **Pacotes & Mensais:** Seleção de planos mensais/recorrentes e fechamento rápido de mensalidade com atualização imediata de status e receita.
- **Estúdio de Treinos IA:** Geração de fichas de treino por objetivo, nível, frequência semanal e restrições físicas.

## Arquitetura planejada para produção

- **Front-end:** React + TypeScript + Vite (demo estática no GitHub Pages; produção em CDN/edge).
- **Back-end:** API assíncrona multi-tenant (Node.js/Fastify ou similar) com webhooks de pagamento, filas e controle de acesso (RBAC).
- **Banco de dados:** PostgreSQL com isolamento por `tenant_id`, índices compostos para cobrança e retenção, e suporte a JSONB para fichas de treino.