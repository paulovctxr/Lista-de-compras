# Lista de Compras

Aplicação web simples para organizar compras da semana.

## Funcionalidades

- Adicionar novos itens na lista
- Marcar itens como comprados
- Remover itens da lista
- Mensagem de feedback ao remover um item
- Persistência dos dados no navegador com `localStorage`

## Tecnologias

- HTML5
- CSS3
- JavaScript (vanilla)

## Como executar

1. Abra a pasta do projeto.
2. Abra o arquivo `index.html` no navegador.

> Não é necessário instalar dependências.

## Estrutura do projeto

```text
.
├── index.html
├── style.css
├── app.js
└── img/
```

## Como usar

1. Digite o nome de um item no campo **"Adicione um novo item"**.
2. Clique em **"Adicionar item"** (ou pressione `Enter`).
3. Marque o checkbox para indicar que o item foi comprado.
4. Clique no ícone de remover para excluir um item.

## Armazenamento local

A lista é salva automaticamente no `localStorage` com a chave:

- `shopping-list-items`

Assim, os itens permanecem salvos mesmo após recarregar a página.

## Melhorias futuras (opcional)

- Editar nome de um item
- Limpar itens concluídos
- Ordenar itens por status
- Adicionar confirmação antes de remover
