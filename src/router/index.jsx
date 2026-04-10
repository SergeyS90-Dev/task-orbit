import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import TasksPage from '../pages/TasksPage'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tasks" element={<TasksPage />} />
    </Routes>
  )
}

export default AppRouter
