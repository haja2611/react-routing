import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  console.log(`location before login ${JSON.stringify(location.state?.from?.pathname, null, 2)}`);

  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();

    // Simulate login
    if (username && password) {
      localStorage.setItem("authToken", "fake-jwt-token");
      localStorage.setItem(
        "user",
        JSON.stringify({ username, name: "John Doe" })
      );

      // Redirect to the page they were trying to access
      navigate(from, { replace: true });
    } else {
      alert("Please enter both username and password");
    }
  };

  const handleDemoLogin = () => {
    localStorage.setItem("authToken", "fake-jwt-token");
    localStorage.setItem(
      "user",
      JSON.stringify({ username: "demo", name: "Demo User" })
    );
    navigate(from, { replace: true });
  };

  return (
    <div className="page">
      <h1>Login Page</h1>
      <p>This page demonstrates protected routes and authentication flow.</p>

      {from !== "/" && (
        <div className="alert alert-success">
          <p>
            You were redirected here from: <strong>{from}</strong>
          </p>
        </div>
      )}

      <div className="card">
        <h2>Login Form</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <button type="submit" className="btn">
            Login
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Demo Login</h2>
        <p>For demonstration purposes, you can use the demo login:</p>
        <button onClick={handleDemoLogin} className="btn">
          Demo Login
        </button>
      </div>

      <h2>Protected Routes</h2>
      <p>
        Protected routes require authentication before access. They typically:
      </p>
      <ul>
        <li>Check for authentication tokens</li>
        <li>Redirect to login page if not authenticated</li>
        <li>Remember the original destination for redirect after login</li>
        <li>Provide logout functionality</li>
      </ul>
    </div>
  );
}

export default Login;
