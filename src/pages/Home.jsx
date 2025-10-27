import { Link, useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()
  
  const handleProgrammaticNavigation = () => {
    navigate('/about')
  }
  
  const handleNavigationWithState = () => {
    navigate('/contact', { state: { message: 'Hello from Home page!' } })
  }
  
  return (
    <div className="page">
      <h1>Welcome to React Router DOM Tutorial</h1>
      <p>This is the home page demonstrating various React Router features.</p>
      
      <h2>Basic Navigation</h2>
      <p>Use the navigation bar above or these links:</p>
      <Link to="/about" className="btn">Go to About</Link>
      <Link to="/contact" className="btn">Go to Contact</Link>
      
      <h2>Programmatic Navigation</h2>
      <p>Navigate programmatically using the useNavigate hook:</p>
      <button onClick={handleProgrammaticNavigation} className="btn">
        Navigate to About
      </button>
      <button onClick={handleNavigationWithState} className="btn">
        Navigate with State
      </button>
      
      <h2>Dynamic Routes</h2>
      <p>Try these dynamic routes with parameters:</p>
      <Link to="/user/123" className="btn">User Profile (ID: 123)</Link>
      <Link to="/product/456" className="btn">Product Detail (ID: 456)</Link>
      
      <h2>Protected Routes</h2>
      <p>Try accessing protected content:</p>
      <Link to="/admin" className="btn">Admin Panel (Protected)</Link>
      <Link to="/login" className="btn">Login Page</Link>
      
      <h2>Learning Resources</h2>
      <p>Explore more examples and practice:</p>
      <Link to="/examples" className="btn">Code Examples</Link>
      <Link to="/practice" className="btn">Practice Questions</Link>
    </div>
  )
}

export default Home
