import { useState, useEffect, useRef } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleSave = () => {
    const trimmed = draft.trim()
    if (!trimmed || trimmed === todo.text) {
      setIsEditing(false)
      setDraft(todo.text)
      return
    }
    onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setDraft(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <li className={`todo-item ${todo.done ? 'done' : ''}`}>
      <label className="todo-item__label">
        <input
          name={`todo-item-${todo.id}`}
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
          id={`todo-item-${todo.id}`}
        />

        {isEditing ? (
          <input
            ref={inputRef}
            className="todo-item__edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            id={`todo-item-edit-${todo.id}`}
          />
        ) : (
          <span>{todo.text}</span>
        )}
      </label>

      <div className="todo-item__actions">
        {!isEditing && (
          <>
            <button className="todo-item__button" onClick={() => setIsEditing(true)}>✏️</button>
            <button className="todo-item__button" onClick={() => onDelete(todo.id)}>🗑️</button>
          </>
        )}
      </div>
    </li>
  )
}
