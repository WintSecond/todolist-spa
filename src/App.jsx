import { useMemo, useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import FilterBar from './components/FilterBar.jsx'
import { initialTodos, generateId } from './data/initialTodos.js'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [filter, setFilter] = useState('all')

  // Create
  function addTodo({ title, description }) {
    const newTodo = {
      id: generateId(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos((prev) => [newTodo, ...prev])
  }

  // Update (toggle completed)
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    )
  }

  // Update (edit fields)
  function updateTodo(id, changes) {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)))
  }

  // Delete
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  )

  const visibleTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed)
    if (filter === 'completed') return todos.filter((t) => t.completed)
    return todos
  }, [todos, filter])

  return (
    <div className="page">
      <header className="page__header">
        <p className="page__eyebrow">Лабораторная работа №2 — SPA</p>
        <h1 className="page__title">Журнал задач</h1>
        <p className="page__subtitle">
          React, локальный стейт, без обращений к серверу — backend подключим в Лабе 3.
        </p>
      </header>

      <main className="page__main">
        <TodoForm onAdd={addTodo} />
        <FilterBar current={filter} onChange={setFilter} counts={counts} />
        <TodoList
          todos={visibleTodos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
      </main>
    </div>
  )
}
