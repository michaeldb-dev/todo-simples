# 📝 Lista de Tarefas Simples

Aplicação full-stack de lista de tarefas (To-Do) criada como projeto de estudo para praticar desenvolvimento web de ponta a ponta.

![Screenshot da aplicação](./public/screenshot.png)

## ✨ Funcionalidades

- Listar tarefas
- Adicionar nova tarefa
- Marcar/desmarcar tarefa como concluída
- Excluir tarefa
- Persistência em banco de dados SQLite

## 🛠️ Tecnologias

- **Backend:** Node.js, Express
- **Banco de dados:** SQLite (módulo nativo `node:sqlite`)
- **Frontend:** HTML, CSS e JavaScript puro (Fetch API)

## 🚀 Como rodar localmente

Pré-requisitos: Node.js 22+ instalado.

```bash
# Clonar o repositório
git clone https://github.com/michaeldb-dev/todo-simples.git
cd todo-simples

# Instalar dependências
npm install

# Rodar o servidor
npm start
```

Acesse em: http://localhost:3000

O banco de dados (`tasks.db`) é criado automaticamente na primeira execução.

## 🔌 Endpoints da API

| Método | Rota          | Descrição                            |
|--------|---------------|--------------------------------------|
| GET    | `/tasks`      | Lista todas as tarefas               |
| POST   | `/tasks`      | Cria uma nova tarefa (`{ "title" }`) |
| PATCH  | `/tasks/:id`  | Marca/desmarca como concluída        |
| DELETE | `/tasks/:id`  | Exclui uma tarefa                    |

## 📁 Estrutura do projeto

```text
todo-simples/
├── public/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── screenshot.png
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## 💡 Aprendizados

- Criação de API REST com Express
- Operações CRUD com SQLite
- Integração frontend/backend com `fetch`
- Organização de projeto Node.js
