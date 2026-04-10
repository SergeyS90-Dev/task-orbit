import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useTasks } from '../context/TaskContext'
import styles from './HomePage.module.css'

function HomePage() {
  const { tasks } = useTasks()
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length

  return (
    <div className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className={styles.title}>Task Orbit</h1>
        <p className={styles.subtitle}>
          Простое и удобное приложение для управления задачами
        </p>

        {total > 0 && (
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{total}</span>
              <span className={styles.statLabel}>Всего задач</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{completed}</span>
              <span className={styles.statLabel}>Выполнено</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{total - completed}</span>
              <span className={styles.statLabel}>В работе</span>
            </div>
          </div>
        )}

        <Link to="/tasks">
          <Button>Перейти к задачам</Button>
        </Link>
      </motion.div>
    </div>
  )
}

export default HomePage
