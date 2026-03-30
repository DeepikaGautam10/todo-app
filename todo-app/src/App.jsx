import { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import Modal from './components/Modal'
import LoadingSpinner from './components/LoadingSpinner'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api/todosApi'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editTodo, setEditTodo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  async function loadTodos() {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError('Could not connect to server. Is MongoDB and your backend running?')
    } finally {
      setLoading(false)
    }
  }

  function handleOpenCreate() {
    setEditTodo(null)
    setModalOpen(true)
  }

  function handleOpenEdit(todo) {
    setEditTodo(todo)
    setModalOpen(true)
  }

  function handleCloseModal() {
    setModalOpen(false)
    setEditTodo(null)
  }

  async function handleSave({ title, body }) {
    try {
      if (editTodo) {
        // mongodb uses _id
        const updated = await updateTodo(editTodo._id, title, body)
        setTodos(todos.map((t) => (t._id === editTodo._id ? updated : t)))
      } else {
        const newTodo = await createTodo(title, body)
        setTodos([newTodo, ...todos])
      }
      handleCloseModal()
    } catch (err) {
      alert('Something went wrong saving. Try again.')
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id)
      setTodos(todos.filter((t) => t._id !== id))
      handleCloseModal()
    } catch (err) {
      alert('Something went wrong deleting. Try again.')
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="create-section">
          <h1 className="section-heading">Create Todo</h1>
          <button className="plus-btn" onClick={handleOpenCreate}>+</button>
        </div>

        <div className="divider" />

        <div className="list-section">
          <h2 className="section-heading">Todo List</h2>

          {loading && <LoadingSpinner />}

          {error && (
            <div className="error-box">
              <p>{error}</p>
              <button className="retry-btn" onClick={loadTodos}>Retry</button>
            </div>
          )}

          {!loading && !error && (
            <TodoList todos={todos} onTodoClick={handleOpenEdit} />
          )}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        onDelete={handleDelete}
        editTodo={editTodo}
      />
    </div>
  )
}
