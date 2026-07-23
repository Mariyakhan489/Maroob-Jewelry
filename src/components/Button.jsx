import { Link } from 'react-router-dom'

function Button({ children, to, variant = 'primary', onClick }) {
  const className = variant === 'secondary' ? 'btn btn-secondary' : 'btn btn-primary'

  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
