import { useLocation } from 'react-router-dom'

function About() {
  const location = useLocation()
  console.log(`Location ${JSON.stringify(location,null,2)}`)
  
  return (
    <div className="page">
      <h1>About Page</h1>
      <p>This page demonstrates the useLocation hook to get current URL information.</p>
      
      <h2>Current Location Information</h2>
      <div className="card">
        <h3>Location Object Details:</h3>
        <p><strong>Pathname:</strong> {location.pathname}</p>
        <p><strong>Search:</strong> {location.search || 'No query parameters'}</p>
        <p><strong>Hash:</strong> {location.hash || 'No hash'}</p>
        <p><strong>State:</strong> {location.state ? JSON.stringify(location.state) : 'No state'}</p>
        <p><strong>Key:</strong> {location.key}</p>
      </div>
      
      <h2>useLocation Hook</h2>
      <p>The useLocation hook returns an object that represents the current location. This is useful for:</p>
      <ul>
        <li>Getting the current pathname</li>
        <li>Accessing query parameters</li>
        <li>Reading state passed during navigation</li>
        <li>Detecting route changes</li>
      </ul>
    </div>
  )
}

export default About
