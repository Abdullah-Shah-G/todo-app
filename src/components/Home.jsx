// Static placeholder data until todo state and logic are added.
const sampleTodos = [
  {
    id: '1',
    title: 'Read the MERN docs',
    description: 'Skim the Express and Mongoose getting-started guides.',
  },
  {
    id: '2',
    title: 'Plan the todo API',
    description: 'Decide the routes and the todo schema before writing code.',
  },
]

const Home = () => {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Todos</h1>
        <p>Add a task, then keep track of it below.</p>
      </header>

      <section aria-labelledby="new-todo-heading" className="panel">
        <h2 id="new-todo-heading">New todo</h2>

        <form className="todo-form">
          <div className="field-group">
            <label htmlFor="todo-title">Title</label>
            <input
              id="todo-title"
              name="title"
              type="text"
              placeholder="What needs doing?"
            />
          </div>

          <div className="field-group">
            <label htmlFor="todo-description">Description</label>
            <textarea
              id="todo-description"
              name="description"
              rows={4}
              placeholder="Add a little detail..."
            />
          </div>

          <button type="submit">Add todo</button>
        </form>
      </section>

      <section aria-labelledby="todo-list-heading" className="panel">
        <h2 id="todo-list-heading">Your todos</h2>

        <ul className="todo-list">
          {sampleTodos.map((todo) => (
            <li key={todo.id}>
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Home
