import React, { useState } from 'react'
import './assets/css/style.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, content: 'Learn Redux', done: false },
    { id: 2, content: 'Learn Python', done: false }
  ])
  const [value, setValue] = useState('')

  const handleChange = (event) => {
    setValue(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!value.trim()) return
    const newTodo = {
      id: Date.now(),
      content: value
    }
    setTodos([...todos, newTodo])
    setValue('')
  }

  const handleDone = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const handleRemove = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id))
  }

  const listTodos = () => {
    const todoItems = todos.map(todo => (
      <li
        key={todo.id}
        data-id={todo.id}
        className={`collection-item ${todo.done ? 'td-done' : ''}`}
      >
        {todo.content}
        <div className="actions">
          <i
            className="material-icons done"
            onClick={() => handleDone(todo.id)}
          >
            {todo.done ? 'undo' : 'done'}
          </i>
          <i
            className="material-icons remove"
            onClick={() => handleRemove(todo.id)}
          >
            clear
          </i>
        </div>
      </li>
    ))
    return todos.length > 0 ? <ul className="collection">{todoItems}</ul> : ''
  }

  return (
    <div className="container">
      <h1>
        My<span className="light-blue-text darken-text-4">Todo</span>App
      </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Todo"
          value={value}
          onChange={handleChange}
        />
      </form>
      {listTodos()}
    </div>
  )
}

export default App