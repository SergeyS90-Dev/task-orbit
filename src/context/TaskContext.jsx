import { createContext, useContext, useState, useEffect } from 'react'
import * as api from '../api/tasksApi'
import useLocalStorage from '../hooks/useLocalStorage'

const TaskContext = createContext()

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [useApi, setUseApi] = useState(true)
  const [savedTasks, setSavedTasks] = useLocalStorage('tasks', [])

  useEffect(() => {
    api.getTasks()
      .then(data => {
        setTasks(data)
        setUseApi(true)
      })
      .catch(() => {
        setTasks(savedTasks)
        setUseApi(false)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!useApi && !loading) {
      setSavedTasks(tasks)
    }
  }, [tasks, useApi, loading])

  const addTask = async (title) => {
    if (useApi) {
      const newTask = await api.addTask({ title, completed: false })
      setTasks(prev => [...prev, newTask])
    } else {
      const newTask = { id: String(Date.now()), title, completed: false }
      setTasks(prev => [...prev, newTask])
    }
  }

  const deleteTask = async (id) => {
    if (useApi) await api.deleteTask(id)
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return
    if (useApi) {
      const updated = await api.toggleTask(task)
      setTasks(prev => prev.map(t => t.id === id ? updated : t))
    } else {
      setTasks(prev => prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ))
    }
  }

  return (
    <TaskContext.Provider value={{ tasks, loading, addTask, deleteTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}
