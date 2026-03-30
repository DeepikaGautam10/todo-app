import { useState, useEffect } from 'react'
import './Modal.css'

export default function Modal({ isOpen, onClose, onSave, onDelete, editTodo }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const isEditing = editTodo !== null

  // prefill fields when opening in edit mode
  useEffect(() => {
    if (editTodo) {
      setTitle(editTodo.title)
      setBody(editTodo.body)
    } else {
      setTitle('')
      setBody('')
    }
  }, [editTodo, isOpen])

  function handleSave() {
    if (!title.trim()) return 
    onSave({ title, body })
  }

  function handleClose() {
    setTitle('')
    setBody('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="overlay" onClick={handleClose}>
      {/* stop clicks inside modal from closing it */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <div className="modal-header">
          <h2 className="modal-title">{isEditing ? 'Edit Todo' : 'Add New Todo'}</h2>
          <button className="close-btn" onClick={handleClose}>✕</button>
        </div>

        <div className="field">
          <label className="label">Title</label>
          <input
            className="input"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="label">Body</label>
          <textarea
            className="textarea"
            placeholder="Describe your task..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div className="btn-row">
          {isEditing ? (
            <>
              <button className="delete-btn" onClick={() => onDelete(editTodo._id)}>
                Delete
              </button>
              <button className="cancel-btn" onClick={handleClose}>Cancel</button>
              <button className="save-btn" onClick={handleSave}>Save</button>
            </>
          ) : (
            <>
              <button className="cancel-btn" onClick={handleClose}>Cancel</button>
              <button className="save-btn" onClick={handleSave}>Add</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
