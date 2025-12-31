import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="nav navbar-dark bg-dark">
      <Link to="/">Home</Link>
      <Link to="/todos">Todos</Link>
      <Link to="/about">About</Link>
    </nav>
  )
}
