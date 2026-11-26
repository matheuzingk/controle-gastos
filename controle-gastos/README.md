# Controle de Gastos Pessoais

Atividade 2 de Tecnologias para Interfaces de Aplicações Web — IFTM.

Aplicação para registrar receitas e despesas de um mês, editar e remover transações, filtrar por categoria e tipo e acompanhar o saldo.

## Tecnologias

React, TypeScript, Vite e Tailwind CSS.

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção: `npm run build`.

## Componentes

- App: estado das transações, filtros e cálculos dos totais.
- FormTransacao: formulário controlado, validação, cadastro e edição.
- Resumo: exibe receitas, despesas e saldo.
- Filtros: seleciona categoria e tipo.
- ListaTransacoes: exibe, edita e remove transações.

As alterações usam novos arrays com spread, map e filter. Os totais são derivados da lista completa. Os dados ficam em memória durante a sessão, sem localStorage.
