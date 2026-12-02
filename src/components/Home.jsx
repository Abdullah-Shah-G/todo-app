import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, removeTodo } from '../redux/todoSlice'

const Home = () => {
  const dispatch = useDispatch()
  const todos = useSelector((state) => state.todo.todos)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const canSave = title.trim().length > 0
  const newestFirst = todos.slice().reverse()

  function handleSubmit(event) {
    event.preventDefault()

    if (!canSave) {
      return
    }

    dispatch(
      addTodo({
        _id: Date.now().toString(36),
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toISOString(),
      }),
    )

    setTitle('')
    setDescription('')
  }

  function handleDelete(todo) {
    if (window.confirm(`Delete "${todo.title}"? This can't be undone.`)) {
      dispatch(removeTodo(todo._id))
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Todos</h1>
        <p>Add a task, then keep track of it below.</p>
      </header>

      <section aria-labelledby="new-todo-heading" className="panel">
        <h2 id="new-todo-heading">New todo</h2>

        <form className="todo-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="todo-title">Title</label>
            <input
              id="todo-title"
              name="title"
              type="text"
              placeholder="What needs doing?"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="todo-description">Description</label>
            <textarea
              id="todo-description"
              name="description"
              rows={4}
              placeholder="Add a little detail..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <button type="submit" disabled={!canSave}>
            Add todo
          </button>
        </form>
      </section>

      <section aria-labelledby="todo-list-heading" className="panel">
        <h2 id="todo-list-heading">Your todos</h2>

        {newestFirst.length === 0 ? (
          <p>No todos yet. Add your first one above.</p>
        ) : (
          <ul className="todo-list">
            {newestFirst.map((todo) => (
              <li key={todo._id}>
                <div className="todo-item">
                  <div>
                    <h3>{todo.title}</h3>
                    {todo.description && <p>{todo.description}</p>}
                  </div>
                  <button type="button" onClick={() => handleDelete(todo)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default Home
