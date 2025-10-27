import { NavLink, useLocation } from 'react-router-dom'

function Navigation() {
  const location = useLocation()
  
  return (
    <nav className="nav">
      <ul className="nav-list">
        <li>
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard" className="nav-link">
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/user/123" className="nav-link">
            User Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/product/456" className="nav-link">
            Product
          </NavLink>
        </li>
        <li>
          <NavLink to="/lazy" className="nav-link">
            Lazy Page
          </NavLink>
        </li>
        <li>
          <NavLink to="/examples" className="nav-link">
            Examples
          </NavLink>
        </li>
        <li>
          <NavLink to="/practice" className="nav-link">
            Practice
          </NavLink>
        </li>
      </ul>
      
      {/* Display current location info */}
      <div style={{ textAlign: 'center', color: 'white', marginTop: '1rem' }}>
        <small>Current URL: {location.pathname}</small>
      </div>
    </nav>
  )
}

export default Navigation
