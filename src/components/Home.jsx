import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import { addTodo, updateTodo } from '../redux/todoSlice'
import { PencilIcon, PlusIcon } from './icons'

const Editor = ({ todo, requestedTodoId, onDone }) => {
  const dispatch = useDispatch()
  const [title, setTitle] = useState(todo?.title ?? '')
  const [description, setDescription] = useState(todo?.description ?? '')
  const isEditing = Boolean(todo)
  const canSave = title.trim().length > 0 || description.trim().length > 0
  const wordCount = description.trim() ? description.trim().split(/\s+/).length : 0

  function saveTodo(event) {
    event.preventDefault()

    if (!canSave) {
      return
    }

    const nextTodo = {
      _id: todo?._id ?? Date.now().toString(36),
      title: title.trim() || 'Untitled todo',
      description,
      createdAt: todo?.createdAt ?? new Date().toISOString(),
    }

    if (todo) {
      dispatch(updateTodo(nextTodo))
    } else {
      dispatch(addTodo(nextTodo))
    }

    setTitle('')
    setDescription('')
    onDone()
  }

  function handleKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      saveTodo(event)
    }
  }

  return (
    <section className="sheet p-5 sm:p-8">
      <form onSubmit={saveTodo} onKeyDown={handleKeyDown}>
        {requestedTodoId && !todo && (
          <p className="mb-5 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-muted">
            That todo no longer exists. Saving will create a new one.
          </p>
        )}

        <label htmlFor="todo-title" className="text-xs font-medium text-muted">
          Title
        </label>
        <input
          id="todo-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Untitled todo"
          autoComplete="off"
          className="mt-1 w-full border-b border-line bg-transparent pb-3 font-display text-3xl leading-tight text-ink transition-colors placeholder:text-muted/50 focus:border-accent sm:text-[38px]"
        />

        <div className="mt-7 flex items-baseline justify-between gap-4">
          <label htmlFor="todo-description" className="text-xs font-medium text-muted">
            Description
          </label>
          <span className="text-[11px] text-muted">
            {wordCount} {wordCount === 1 ? 'word' : 'words'} · {description.length} characters
          </span>
        </div>
        <textarea
          id="todo-description"
          rows={9}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add details, a link, or the next step…"
          className="mt-2 min-h-64 w-full resize-y border-0 bg-transparent p-0 text-[15px] leading-7 text-ink placeholder:text-muted/60"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <p className="text-xs text-muted">Ctrl/⌘ + Enter saves.</p>
          <div className="flex items-center gap-2">
            {isEditing && (
              <button type="button" className="btn btn-quiet" onClick={onDone}>
                Cancel
              </button>
            )}
            <button type="submit" className="btn btn-primary" disabled={!canSave}>
              {isEditing ? <PencilIcon /> : <PlusIcon />}
              {isEditing ? 'Update todo' : 'Save todo'}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const todoId = searchParams.get('todoId')
  const allTodos = useSelector((state) => state.todo.todos)
  const editingTodo = todoId
    ? allTodos.find((todo) => todo._id === todoId)
    : undefined

  function finishEditing() {
    setSearchParams({})
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
      <section className="lg:sticky lg:top-28">
        <h1 className="font-display text-[40px] leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
          {editingTodo
            ? "Edit it until it's right."
            : "Keep what you'd otherwise lose."}
        </h1>
        <p className="mt-5 max-w-sm text-[15px] leading-7 text-muted">
          {editingTodo
            ? 'Change the title or the details, then save. The date it was first written stays with it.'
            : 'Things you need to do, big or small. Write it down and it stays in this browser.'}
        </p>

        <div className="mt-8 border-t border-line pt-5">
          <p className="text-sm text-muted">
            <span className="font-semibold text-ink">{allTodos.length}</span>{' '}
            {allTodos.length === 1 ? 'todo' : 'todos'} in your library
          </p>
          <Link
            to="/todos"
            className="mt-2 inline-flex text-sm font-semibold text-accent transition-colors hover:text-accent-strong"
          >
            Open the library
          </Link>
        </div>
      </section>

      <div className="sheet-stack">
        <Editor
          key={editingTodo?._id ?? 'new'}
          todo={editingTodo}
          requestedTodoId={todoId}
          onDone={finishEditing}
        />
      </div>
    </div>
  )
}

export default Home
