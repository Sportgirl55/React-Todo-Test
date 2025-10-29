import { useState, useEffect, useCallback } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { v4 as uuidv4 } from 'uuid';

const LS_KEY = 'todos_v1'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) {
      try { setTodos(JSON.parse(raw)) } catch { setTodos([]) }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = useCallback((text) => {
    const newTodo = { id: uuidv4(), text, done: false }
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }, [])

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [])

  const editTodo = useCallback((id, newText) => {
    const trimmed = newText.trim()
    if (!trimmed) return
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: trimmed } : t))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.done))
  }, [])

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'completed') return t.done
    return true
  })

  const activeCount = todos.filter(t => !t.done).length;

  const declOfNum = useCallback(() => {
    const cases = [2, 0, 1, 1, 1, 2];
    const titles = ['дело', 'дела', 'дел'];
    return titles[(activeCount % 100 > 4 && activeCount % 100 < 20) ? 2 : cases[(activeCount % 10 < 5) ? activeCount % 10 : 5]];
  }, [activeCount]);

  return (
    <div className="app">
      <header>
        <h1 className="title">To-Do List</h1>
      </header>

      <main>
        <TodoInput onAdd={addTodo} />

        <div className="controls">
          <div className="filters">
            <button onClick={() => setFilter('all')} className={`filters__button${filter === 'all' ? ' active' : ''}`}>Все</button>
            <button onClick={() => setFilter('active')} className={`filters__button${filter === 'active' ? ' active' : ''}`}>Активные</button>
            <button onClick={() => setFilter('completed')} className={`filters__button${filter === 'completed' ? ' active' : ''}`}>Выполненные</button>
          </div>

          <div className="right-controls">
            <span className="right-controls__count">{activeCount} {declOfNum()} осталось</span>
            <button className="right-controls__button" onClick={clearCompleted} disabled={!todos.some(t => t.done)}>Очистить выполненные</button>
          </div>
        </div>

        <TodoList todos={filtered} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
      </main>
    </div>
  )
}



