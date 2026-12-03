import { useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeTodo } from '../redux/todoSlice'
import { formatDate } from '../utils/formatDate'

function previewOf(description) {
  return (description ?? '').replace(/\s+/g, ' ').trim()
}

const Todo = () => {
  const todos = useSelector((state) => state.todo.todos)
  const dispatch = useDispatch()
  const [searchTerm, setSearchTerm] = useState('')
  const query = searchTerm.trim().toLowerCase()

  const filteredData = todos
    .filter((todo) => {
      if (!query) {
        return true
      }

      return (
        (todo.title ?? '').toLowerCase().includes(query) ||
        (todo.description ?? '').toLowerCase().includes(query)
      )
    })
    .slice()
    .reverse()

  async function handleCopy(todo) {
    try {
      await navigator.clipboard.writeText(todo.description ?? '')
      toast.success('Copied to clipboard')
    } catch {
      toast.error("Couldn't copy this todo")
    }
  }

  async function handleShare(todo) {
    const url = `${window.location.origin}/todos/${todo._id}`

    try {
      if (navigator.share) {
        await navigator.share({
          title: todo.title || 'Todo Notes',
          text: (todo.description ?? '').slice(0, 140),
          url,
        })
      } else {
        await navigator.clipboard.writeText(url)
        toast.success('Link copied')
      }
    } catch (error) {
      if (error?.name !== 'AbortError') {
        toast.error("Couldn't share this todo")
      }
    }
  }

  function handleDelete(todo) {
    const label = todo.title ? `“${todo.title}”` : 'this todo'

    if (window.confirm(`Delete ${label}? This can't be undone.`)) {
      dispatch(removeTodo(todo._id))
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-5xl leading-none tracking-[-0.02em] sm:text-6xl">
            Library
          </h1>
          <p className="mt-3 text-sm text-muted">
            {todos.length === 0
              ? 'No todos yet.'
              : `${todos.length} ${todos.length === 1 ? 'todo' : 'todos'} saved, newest first.`}
          </p>
        </div>
        <Link to="/" className="btn btn-primary self-start sm:self-auto">
          New todo
        </Link>
      </div>

      {todos.length > 0 && (
        <div className="mt-8 w-full max-w-md">
          <div className="relative">
            <label htmlFor="todo-search" className="sr-only">
              Search todos
            </label>
            <input
              id="todo-search"
              type="search"
              className="field"
              placeholder="Search todos"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>
      )}

      {filteredData.length > 0 ? (
        <div className="mt-10 border-t border-line">
          {filteredData.map((todo) => (
            <article
              key={todo._id}
              className="group grid gap-3 border-b border-line py-6 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6"
            >
              <time
                dateTime={todo.createdAt}
                className="text-xs text-muted sm:pt-1.5"
              >
                {formatDate(todo.createdAt)}
              </time>

              <div className="min-w-0">
                <h2 className="font-display text-2xl leading-snug">
                  <Link
                    to={`/todos/${todo._id}`}
                    className="transition-colors hover:text-accent"
                  >
                    {todo.title || 'Untitled todo'}
                  </Link>
                </h2>
                <p className="mt-1.5 line-clamp-2 break-words text-sm leading-6 text-muted">
                  {previewOf(todo.description) || 'No details.'}
                </p>
              </div>

              <div className="flex items-center gap-1 sm:opacity-70 sm:transition-opacity sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                <Link to={`/?todoId=${todo._id}`} className="btn btn-quiet">
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => handleCopy(todo)}
                >
                  Copy
                </button>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => handleShare(todo)}
                >
                  Share
                </button>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => handleDelete(todo)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : todos.length === 0 ? (
        <div className="mt-10 border-t border-line pt-12">
          <p className="font-display text-4xl leading-tight">Start with one thing.</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Add a task and it will show up here.
          </p>
          <Link to="/" className="btn btn-primary mt-6">
            Write your first todo
          </Link>
        </div>
      ) : (
        <div className="mt-10 border-t border-line pt-12">
          <p className="font-display text-4xl leading-tight">No matches.</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Nothing matches “{searchTerm.trim()}”. Try a different word.
          </p>
          <button
            type="button"
            className="btn btn-secondary mt-6"
            onClick={() => setSearchTerm('')}
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  )
}

export default Todo
