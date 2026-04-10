import styles from './Button.module.css'

function Button({ children, variant = 'primary', ...props }) {
  const className = variant === 'danger'
    ? `${styles.button} ${styles.danger}`
    : styles.button

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}

export default Button
