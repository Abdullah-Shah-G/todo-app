import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Layout from './components/Layout'
import TodoLibrary from './components/TodoLibrary'
import ViewTodo from './components/ViewTodo'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'todos', element: <TodoLibrary /> },
      { path: 'todos/:id', element: <ViewTodo /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
