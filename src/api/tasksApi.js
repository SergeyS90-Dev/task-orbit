const BASE_URL = 'http://localhost:3001/tasks'

export const getTasks = async () => {
  const res = await fetch(BASE_URL)
  return res.json()
}

export const addTask = async (task) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  })
  return res.json()
}

export const deleteTask = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
}

export const toggleTask = async (task) => {
  const res = await fetch(`${BASE_URL}/${task.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !task.completed })
  })
  return res.json()
}
