# TaskFlow — React To-Do List

A simple, polished To-Do List application built with **React + Vite** for the React assignment.

## Assignment coverage

- Vite React project
- Functional components:
  - `App`
  - `Header`
  - `ToDoList`
  - `ToDoItem`
- State managed in `App`
- Props passed to child components
- Dynamic rendering with `map()`
- Unique keys for every task
- Add tasks
- Mark tasks as completed
- Delete tasks
- Edit existing tasks
- Responsive CSS styling
- Tasks persisted in browser `localStorage`

## Project structure

```text
todo-list-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header.jsx
        ├── ToDoList.jsx
        └── ToDoItem.jsx
```

## Requirements

- Node.js 18+ recommended
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub submission

The assignment asks for at least 5 relevant commits. Example:

```bash
git init
git add .
git commit -m "chore: initialize Vite React project"

git add .
git commit -m "feat: add todo components and state"

git add .
git commit -m "feat: implement add and complete tasks"

git add .
git commit -m "feat: implement edit and delete tasks"

git add .
git commit -m "style: create responsive task management UI"

git branch -M main
git remote add origin https://github.com/debgourab/To-Do---React.git
git push -u origin main
```

Do **not** commit `node_modules`; it is already included in `.gitignore`.
```
