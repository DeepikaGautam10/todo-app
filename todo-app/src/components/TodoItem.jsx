import { getDateLabel } from '../utils/dateHelper'
import './TodoItem.css'

export default function TodoItem({ todo, onClick }) {
  const preview = todo.body.length > 80
    ? todo.body.slice(0, 80) + '...'
    : todo.body

  return (
    <div className="todo-item" onClick={() => onClick(todo)}>
      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
        {todo.body && <p className="todo-body">{preview}</p>}
      </div>
      <span className="todo-date">{getDateLabel(todo.createdAt)}</span>
    </div>
  )
}
