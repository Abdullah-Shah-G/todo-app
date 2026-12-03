import { useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeTodo } from '../redux/todoSlice'
import { formatDate } from '../utils/formatDate'
import {
  CopyIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  ShareIcon,
  TrashIcon,
} from './icons'

function previewOf(description) {
  return (description ?? '').replace(/\s+/g, ' ').trim()
}

const TodoLibrary = () => {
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
          <PlusIcon />
          New todo
        </Link>
      </div>

      {todos.length > 0 && (
        <div className="mt-8 w-full max-w-md">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <label htmlFor="todo-search" className="sr-only">
              Search todos
            </label>
            <input
              id="todo-search"
              type="search"
              className="field field-search"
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
                <Link
                  to={`/?todoId=${todo._id}`}
                  className="icon-btn"
                  title="Edit todo"
                  aria-label={`Edit ${todo.title || 'untitled todo'}`}
                >
                  <PencilIcon />
                </Link>
                <button
                  type="button"
                  className="icon-btn"
                  title="Copy details"
                  aria-label={`Copy ${todo.title || 'untitled todo'}`}
                  onClick={() => handleCopy(todo)}
                >
                  <CopyIcon />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  title="Share todo"
                  aria-label={`Share ${todo.title || 'untitled todo'}`}
                  onClick={() => handleShare(todo)}
                >
                  <ShareIcon />
                </button>
                <button
                  type="button"
                  className="icon-btn icon-btn-danger"
                  title="Delete todo"
                  aria-label={`Delete ${todo.title || 'untitled todo'}`}
                  onClick={() => handleDelete(todo)}
                >
                  <TrashIcon />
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
            <PlusIcon />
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

export default TodoLibrary
