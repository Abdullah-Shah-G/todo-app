import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, removeTodo, updateTodo } from '../redux/todoSlice'

const TodoEditor = ({ todo, onDone }) => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState(todo?.title ?? '')
  const [description, setDescription] = useState(todo?.description ?? '')
  const isEditing = Boolean(todo)
  const canSave = title.trim().length > 0

  function handleSubmit(event) {
    event.preventDefault()

    if (!canSave) {
      return
    }

    if (todo) {
      dispatch(
        updateTodo({
          ...todo,
          title: title.trim(),
          description: description.trim(),
        }),
      )
    } else {
      dispatch(
        addTodo({
          _id: Date.now().toString(36),
          title: title.trim(),
          description: description.trim(),
          createdAt: new Date().toISOString(),
        }),
      )
    }

    setTitle('')
    setDescription('')
    onDone()
  }

  return (
    <section className="panel">
      <h2>{isEditing ? 'Edit todo' : 'New todo'}</h2>

      <form className="todo-form" onSubmit={handleSubmit}>
        <div className="field-group">
          <label htmlFor="todo-title">Title</label>
          <input
            id="todo-title"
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
            rows={4}
            placeholder="Add a little detail..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="form-actions">
          {isEditing && (
            <button type="button" onClick={onDone}>
              Cancel
            </button>
          )}
          <button type="submit" disabled={!canSave}>
            {isEditing ? 'Update todo' : 'Add todo'}
          </button>
        </div>
      </form>
    </section>
  )
}

const Home = () => {
  const dispatch = useDispatch()
  const todos = useSelector((state) => state.todo.todos)
  const [editingId, setEditingId] = useState(null)

  const editingTodo = editingId
    ? todos.find((todo) => todo._id === editingId)
    : undefined
  const newestFirst = todos.slice().reverse()

  function handleDelete(todo) {
    if (window.confirm(`Delete "${todo.title}"? This can't be undone.`)) {
      if (editingId === todo._id) {
        setEditingId(null)
      }
      dispatch(removeTodo(todo._id))
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Todos</h1>
        <p>Add a task, then keep track of it below.</p>
      </header>

      <TodoEditor
        key={editingTodo?._id ?? 'new'}
        todo={editingTodo}
        onDone={() => setEditingId(null)}
      />

      <section className="panel">
        <h2>Your todos</h2>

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
                  <div className="todo-actions">
                    <button type="button" onClick={() => setEditingId(todo._id)}>
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(todo)}>
                      Delete
                    </button>
                  </div>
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
