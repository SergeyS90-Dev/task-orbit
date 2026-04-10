import { AnimatePresence } from 'framer-motion'
import TaskItem from './TaskItem'
import styles from './TaskList.module.css'

function TaskList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return <p className={styles.empty}>Задач пока нет. Добавьте первую!</p>
  }

  return (
    <ul className={styles.list}>
      <AnimatePresence>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </AnimatePresence>
    </ul>
  )
}

export default TaskList
