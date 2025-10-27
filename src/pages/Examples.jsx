import React from 'react'
import { Link, NavLink, useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom'

function Examples() {
  const navigate = useNavigate()
  const location = useLocation()
  
  return (
    <div className="page">
      <h1>React Router DOM Examples</h1>
      <p>This page contains practical code examples for all React Router DOM features.</p>
      
      <div className="practice-section">
        <h3>1. Basic Navigation Examples</h3>
        
        <div className="card">
          <h4>Link Component</h4>
          <div className="code-example">
            {`import { Link } from 'react-router-dom'

<Link to="/about">Go to About</Link>
<Link to="/user/123">User Profile</Link>`}
          </div>
        </div>
        
        <div className="card">
          <h4>NavLink with Active State</h4>
          <div className="code-example">
            {`import { NavLink } from 'react-router-dom'

<NavLink to="/about" className="nav-link">
  About
</NavLink>`}
          </div>
        </div>
        
        <div className="card">
          <h4>Programmatic Navigation</h4>
          <div className="code-example">
            {`import { useNavigate } from 'react-router-dom'

function MyComponent() {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/about')
    // or navigate('/about', { state: { data: 'value' } })
  }

  return <button onClick={handleClick}>Navigate</button>
}`}
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>2. Dynamic Routing Examples</h3>
        
        <div className="card">
          <h4>URL Parameters</h4>
          <div className="code-example">
            {`// Route definition
<Route path="/user/:userId" element={<UserProfile />} />

// Component
import { useParams } from 'react-router-dom'

function UserProfile() {
  const { userId } = useParams()
  return <h1>User ID: {userId}</h1>
}`}
          </div>
        </div>
        
        <div className="card">
          <h4>Query Parameters</h4>
          <div className="code-example">
            {`import { useSearchParams } from 'react-router-dom'

function ProductPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const color = searchParams.get('color')
  const size = searchParams.get('size')

  const updateParams = () => {
    setSearchParams({ color: 'red', size: 'large' })
  }

  return (
    <div>
      <p>Color: {color}</p>
      <button onClick={updateParams}>Update Params</button>
    </div>
  )
}`}
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>3. Nested Routes Example</h3>
        
        <div className="card">
          <h4>Layout Component with Outlet</h4>
          <div className="code-example">
            {`import { Outlet, NavLink } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </nav>
      <Outlet />
    </div>
  )
}`}
          </div>
        </div>
        
        <div className="card">
          <h4>Nested Route Configuration</h4>
          <div className="code-example">
            {`<Route path="/dashboard" element={<Layout />}>
  <Route index element={<Dashboard />} />
  <Route path="settings" element={<Settings />} />
  <Route path="profile" element={<Profile />} />
</Route>`}
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>4. Protected Routes Example</h3>
        
        <div className="card">
          <h4>Protected Route Component</h4>
          <div className="code-example">
            {`import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('authToken')

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}`}
          </div>
        </div>
        
        <div className="card">
          <h4>Using Protected Routes</h4>
          <div className="code-example">
            {`<Route path="/admin" element={
  <ProtectedRoute>
    <AdminPanel />
  </ProtectedRoute>
} />`}
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>5. Lazy Loading Example</h3>
        
        <div className="card">
          <h4>Lazy Component Loading</h4>
          <div className="code-example">
            {`import { lazy, Suspense } from 'react'

const LazyComponent = lazy(() => import('./LazyComponent'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  )
}`}
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>6. Current Location Info</h3>
        
        <div className="card">
          <h4>useLocation Hook</h4>
          <div className="code-example">
            {`import { useLocation } from 'react-router-dom'

function MyComponent() {
  const location = useLocation()

  return (
    <div>
      <p>Pathname: {location.pathname}</p>
      <p>Search: {location.search}</p>
      <p>State: {JSON.stringify(location.state)}</p>
    </div>
  )
}`}
          </div>
        </div>
        
        <div className="card">
          <h4>Current Location (Live)</h4>
          <p><strong>Pathname:</strong> {location.pathname}</p>
          <p><strong>Search:</strong> {location.search || 'No query parameters'}</p>
          <p><strong>Hash:</strong> {location.hash || 'No hash'}</p>
          <p><strong>State:</strong> {location.state ? JSON.stringify(location.state) : 'No state'}</p>
        </div>
      </div>
    </div>
  )
}

export default Examples