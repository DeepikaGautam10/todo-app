// all api calls live here
const BASE_URL = 'http://localhost:3001/api'

// get all todos
export async function fetchTodos() {
  const res = await fetch(`${BASE_URL}/todos`)
  if (!res.ok) throw new Error('Failed to fetch todos')
  return res.json()
}

// create a new todo
export async function createTodo(title, body) {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body }),
  })
  if (!res.ok) throw new Error('Failed to create todo')
  return res.json()
}

// update an existing todo 
export async function updateTodo(id, title, body) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body }),
  })
  if (!res.ok) throw new Error('Failed to update todo')
  return res.json()
}

// delete a todo
export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete todo')
  return res.json()
}
