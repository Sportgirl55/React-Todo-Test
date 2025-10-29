import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Добавить задачу..."
        aria-label="Новая задача"
        id="new-todo"
        className="todo-input__input"
      />
      <button className="todo-input__button" type="submit">Добавить</button>
    </form>
  )
}
