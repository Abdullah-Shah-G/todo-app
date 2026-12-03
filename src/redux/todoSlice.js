import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

// Define the initial state
const initialState = {
  todos: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('todos'))
      return Array.isArray(saved) ? saved : []
    } catch (error) {
      console.error('Error parsing todos:', error)
      return []
    }
  })()
}

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = action.payload
      state.todos.push(todo)
      localStorage.setItem('todos', JSON.stringify(state.todos))
      toast.success('Todo saved')
    },
    updateTodo: (state, action) => {
      const todo = action.payload
      const index = state.todos.findIndex((item) => item._id === todo._id)
      if (index >= 0) {
        state.todos[index] = todo
        localStorage.setItem('todos', JSON.stringify(state.todos))
        toast.success('Todo updated')
      }
    },
    resetAllTodos: (state) => {
      state.todos = []
      localStorage.removeItem('todos')
    },
    removeTodo: (state, action) => {
      const todoId = action.payload
      const index = state.todos.findIndex((item) => item._id === todoId)
      if (index >= 0) {
        state.todos.splice(index, 1)
        localStorage.setItem('todos', JSON.stringify(state.todos))
        toast.success('Todo deleted')
      }
    },
  },
})

// Export action creators
export const { addTodo, updateTodo, resetAllTodos, removeTodo } = todoSlice.actions

export default todoSlice.reducer
