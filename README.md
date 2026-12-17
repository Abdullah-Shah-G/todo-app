# Todo Notes

A quiet place to keep track of the things you need to do. Everything stays in
your browser.

Built with React 19, Vite, Redux Toolkit, React Router, Tailwind CSS v4, and
`localStorage`. There is no backend, account, or sync.

## Features

- Create, edit, and delete todos with a title and description.
- Library view with search across titles and descriptions, newest first.
- Copy a todo's text, share a link to it (Web Share with a clipboard fallback),
  and open any todo on its own page.
- Light and dark themes that follow your OS setting.
- Todos persist in `localStorage` under the `todos` key.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints. The routes are `/` (new todo), `/todos` (library), and
`/todos/:id` (single todo).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built `dist/` |
| `npm run lint` | ESLint (flat config) |
