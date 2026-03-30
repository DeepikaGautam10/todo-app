import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ todos, onTodoClick }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📋</span>
        <p className="empty-text">No todos yet</p>
        <p className="empty-subtext">Add your first task above to get started.</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} onClick={onTodoClick} />
      ))}
    </div>
  )
}
