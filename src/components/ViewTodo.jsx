import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'
import { ArrowLeftIcon, CopyIcon, PencilIcon } from './icons'

const ViewTodo = () => {
  const { id } = useParams()
  const todo = useSelector((state) =>
    state.todo.todos.find((item) => item._id === id),
  )

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(todo.description ?? '')
      toast.success('Copied to clipboard')
    } catch {
      toast.error("Couldn't copy this todo")
    }
  }

  if (!todo) {
    return (
      <div className="mx-auto max-w-xl">
        <p className="font-display text-5xl leading-none">
          This todo isn't here.
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          It may have been deleted, or the link might be wrong.
        </p>
        <Link to="/todos" className="btn btn-secondary mt-7">
          <ArrowLeftIcon />
          Back to the library
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[68ch]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/todos"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeftIcon />
          All todos
        </Link>
        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            <CopyIcon />
            Copy
          </button>
          <Link to={`/?todoId=${todo._id}`} className="btn btn-secondary">
            <PencilIcon />
            Edit
          </Link>
        </div>
      </div>

      <article className="mt-10">
        <time
          dateTime={todo.createdAt}
          className="text-xs font-medium text-muted"
        >
          {formatDate(todo.createdAt)}
        </time>
        <h1 className="mt-3 font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-6xl">
          {todo.title || 'Untitled todo'}
        </h1>
        <div className="mt-8 border-t border-line pt-8">
          <p className="whitespace-pre-wrap break-words text-[15px] leading-7 text-ink">
            {todo.description || 'This todo has no details.'}
          </p>
        </div>
      </article>
    </div>
  )
}

export default ViewTodo
