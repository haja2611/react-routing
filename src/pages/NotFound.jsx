import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function NotFound() {
  const location = useLocation()
  
  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>
      <div className="alert alert-danger">
        <p><strong>Oops!</strong> The page you're looking for doesn't exist.</p>
        <p>Requested URL: <code>{location.pathname}</code></p>
      </div>
      
      <h2>What happened?</h2>
      <p>The URL you entered doesn't match any of our defined routes. This is handled by the catch-all route (*) in our router configuration.</p>
      
      <h2>Try these pages instead:</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/" className="btn">Home</Link>
        <Link to="/about" className="btn">About</Link>
        <Link to="/contact" className="btn">Contact</Link>
        <Link to="/dashboard" className="btn">Dashboard</Link>
      </div>
      
      <h2>404 Route Implementation</h2>
      <div className="code-example">
        {`<Route path="*" element={<NotFound />} />`}
      </div>
      <p>The asterisk (*) is a wildcard that matches any path not matched by previous routes. It should always be the last route in your Routes component.</p>
    </div>
  )
}

export default NotFound
