import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

// Load once at startup, same pattern as the paste app.
const initialState = {
  todos: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('todos'))
      return Array.isArray(saved) ? saved : []
    } catch (error) {
      console.error('Error parsing todos:', error)
      return []
    }
  })(),
}

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload)
      localStorage.setItem('todos', JSON.stringify(state.todos))
      toast.success('Todo added')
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

export const { addTodo, removeTodo } = todoSlice.actions

export default todoSlice.reducer
