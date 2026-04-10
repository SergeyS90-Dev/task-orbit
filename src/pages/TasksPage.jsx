import { useState } from 'react'
import TaskList from '../components/TaskList'
import Button from '../components/Button'
import Input from '../components/Input'
import { useTasks } from '../context/TaskContext'
import styles from './TasksPage.module.css'

function TasksPage() {
  const { tasks, loading, addTask, deleteTask, toggleTask } = useTasks()
  const [input, setInput] = useState('')

  const handleAdd = async () => {
    if (input.trim() === '') return
    await addTask(input.trim())
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  const completedCount = tasks.filter(t => t.completed).length

  if (loading) {
    return <div className={styles.container}><p>Загрузка...</p></div>
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Список задач</h1>
      <p className={styles.counter}>
        Выполнено: {completedCount} из {tasks.length}
      </p>

      <div className={styles.form}>
        <Input
          type="text"
          placeholder="Введите задачу..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button onClick={handleAdd}>Добавить</Button>
      </div>

      <TaskList
        tasks={tasks}
        onDelete={deleteTask}
        onToggle={toggleTask}
      />
    </div>
  )
}

export default TasksPage
