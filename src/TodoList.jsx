import { useState, useEffect } from 'react'
import {
  addTodo,
  toggleTodo,
  removeTodo,
  countDone,
  saveTodos,
  loadTodos,
} from './todoUtils'

export default function TodoList() {
  const [todos, setTodos] = useState(loadTodos() || [])
  const [text, setText] = useState('')

useEffect(() => {
    saveTodos(todos)
  }, [todos])

  function handleAdd() {
    if (text == '') return
    setTodos(addTodo(todos, text))
    setText('')
  }

  return (
    <section className="todo-list">
      <h2>
        Todos ({countDone(todos)} / {todos.length} done)
      </h2>

      <div>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {todos.map((todo, i) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => setTodos(toggleTodo(todos, todo.id))}
            />
            <span
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            >
              {todo.text}
            </span>
            <button onClick={() => setTodos(removeTodo(todos, todo.id))}>
              x
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
