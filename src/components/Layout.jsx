import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <div className="page">
        <h1>Dashboard Layout</h1>
        <p>This layout demonstrates nested routes using the Outlet component.</p>
        
        <h2>Dashboard Navigation</h2>
        <nav style={{ marginBottom: '2rem' }}>
          <NavLink to="/dashboard" className="nav-link" style={{ marginRight: '1rem' }}>
            Dashboard Home
          </NavLink>
          <NavLink to="/dashboard/settings" className="nav-link" style={{ marginRight: '1rem' }}>
            Settings
          </NavLink>
          <NavLink to="/dashboard/profile" className="nav-link">
            Profile
          </NavLink>
        </nav>
        
        <div style={{ border: '2px solid #007bff', padding: '1rem', borderRadius: '8px' }}>
          <h3>Nested Route Content (Outlet):</h3>
          <Outlet />
        </div>
      </div>
      
      <div className="practice-section">
        <h3>About Nested Routes and Outlet</h3>
        <p>The Outlet component is used to render child routes within a parent route. This allows you to:</p>
        <ul>
          <li>Create shared layouts for multiple pages</li>
          <li>Have persistent navigation within a section</li>
          <li>Share common UI elements across related pages</li>
        </ul>
      </div>
    </div>
  )
}

export default Layout
