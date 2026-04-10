import { motion } from 'framer-motion'
import Button from './Button'
import styles from './TaskItem.module.css'

function TaskItem({ task, onDelete, onToggle }) {
  return (
    <motion.li
      className={styles.item}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <span
        className={task.completed ? styles.textDone : styles.text}
        onClick={() => onToggle(task.id)}
      >
        {task.title}
      </span>

      <Button variant="danger" onClick={() => onDelete(task.id)}>
        Удалить
      </Button>
    </motion.li>
  )
}

export default TaskItem
