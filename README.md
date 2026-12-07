# Task Flow — Gerenciador de Tarefas

## Sobre o projeto

O Task Flow é uma aplicação de gerenciamento de tarefas desenvolvida com React, Vite e Tailwind CSS. O projeto tem como objetivo praticar o compartilhamento de estado entre componentes, a utilização do useEffect e o gerenciamento de efeitos colaterais.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS 3
- HTML

## Funcionalidades

- Cadastro de tarefas.
- Exclusão de tarefas.
- Marcação e desmarcação de tarefas concluídas.
- Contagem de tarefas pendentes e concluídas.
- Barra de progresso.
- Validação de campos obrigatórios.
- Atualização automática do título da aba.
- Cronômetro de utilização da página.
- Limpeza do cronômetro com cleanup.
- Interface responsiva.

## Componentes desenvolvidos

- **App:** gerenciamento do estado compartilhado.
- **Header:** cabeçalho da aplicação.
- **Formulario:** cadastro e validação de novas tarefas.
- **Lista:** renderização da lista de tarefas.
- **Tarefa:** apresentação e manipulação de tarefas individuais.
- **Estatisticas:** apresentação dos indicadores e progresso.
- **Timer:** contagem do tempo de utilização.
- **Footer:** rodapé da aplicação.

## Como executar

1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Execute `npm run dev` para iniciar a aplicação.
4. Acesse o endereço disponibilizado pelo Vite.

## Reflexão

### O que acontece se omitirmos o array de dependências do useEffect?

Quando omitimos o array de dependências, o useEffect é executado após a montagem e após cada nova renderização confirmada do componente.

Isso pode causar execuções desnecessárias e prejudicar o desempenho da aplicação. Caso o efeito atualize continuamente um estado que provoca novas renderizações, também pode ocorrer um loop infinito.

Quando utilizamos um array vazio, o efeito não depende de atualizações de estado e é configurado na montagem do componente. Quando informamos dependências, o efeito é executado novamente sempre que alguma delas mudar.

Também é importante utilizar a função de cleanup para limpar timers, eventos e outros recursos externos, evitando comportamentos indesejados e vazamentos de memória.

### Como funciona o fluxo de dados no lifting state up?

O lifting state up consiste em elevar o estado de um componente filho para um componente pai comum, permitindo que diferentes componentes compartilhem as mesmas informações.

No Task Flow, o estado da lista de tarefas é armazenado no componente App. O componente Formulario recebe uma função através de props para adicionar tarefas, enquanto o componente Lista recebe o array de tarefas atualizado.

Quando o usuário realiza uma ação em um componente filho, uma função recebida do pai é executada, atualizando o estado compartilhado. O React renderiza novamente os componentes necessários e distribui os valores atualizados através das props.

Dessa forma, o fluxo de dados permanece unidirecional, com dados e funções sendo passados do pai para os filhos e eventos dos filhos solicitando atualizações ao pai.

Essa abordagem evita a duplicação de estados, facilita a comunicação entre componentes e mantém as informações sincronizadas.

## Limitações

A aplicação não possui integração com banco de dados ou armazenamento permanente. As tarefas são mantidas temporariamente no estado do React e retornam aos valores iniciais quando a página é recarregada.

O cronômetro também é reiniciado ao recarregar a página.

## Objetivo de aprendizagem

Compreender o lifting state up, o fluxo unidirecional de dados, o gerenciamento de estados compartilhados, o funcionamento do useEffect e a sincronização com sistemas externos.
