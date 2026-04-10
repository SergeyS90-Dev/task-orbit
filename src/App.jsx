import { NavLink } from 'react-router-dom'
import AppRouter from './router'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) => isActive ? styles.linkActive : styles.link}
        >
          Главная
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) => isActive ? styles.linkActive : styles.link}
        >
          Задачи
        </NavLink>
      </nav>

      <main className={styles.main}>
        <AppRouter />
      </main>
    </div>
  )
}

export default App
