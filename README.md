# Gerenciador de Tarefas

Projeto desenvolvido em React com o objetivo de aprender o compartilhamento de estados entre componentes e a utilização do useEffect.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS

## Funcionalidades

- Adicionar tarefas.
- Remover tarefas.
- Marcar tarefas como concluídas.
- Contabilizar tarefas pendentes.
- Atualizar o título da página automaticamente.
- Contabilizar o tempo na página.

## Componentes

- **App:** gerencia os estados compartilhados.
- **Formulario:** recebe e adiciona novas tarefas.
- **Lista:** apresenta as tarefas cadastradas.
- **Timer:** contabiliza o tempo na página utilizando useEffect e setInterval.

## Reflexão

### O que acontece se omitirmos o array de dependências do useEffect?

Quando não informamos o array de dependências, o useEffect é executado após cada renderização confirmada do componente. Isso pode causar execuções desnecessárias e até loops infinitos caso o efeito atualize o estado continuamente.

Com um array vazio, o efeito é executado na montagem do componente. Quando informamos dependências, ele é executado na montagem e quando alguma delas é alterada.

### Como funciona o fluxo de dados no lifting state up?

O lifting state up consiste em transferir o estado de um componente filho para um componente pai, permitindo que diferentes componentes compartilhem as mesmas informações.

Os dados são enviados do pai para os filhos através de props. Os filhos podem solicitar alterações chamando funções recebidas do componente pai.

## Como executar

Execute `npm install` para instalar as dependências e `npm run dev` para iniciar a aplicação.

## Autor

Claudomberg Oliveira