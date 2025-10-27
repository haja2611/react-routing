import React from 'react'

function PracticeQuestions() {
  return (
    <div className="page">
      <h1>React Router DOM Practice Questions</h1>
      <p>Test your understanding of React Router DOM with these practice questions and examples.</p>
      
      <div className="practice-section">
        <h3>1. Basic Setup Questions</h3>
        
        <div className="question">
          <h4>Question 1.1</h4>
          <p>What is the difference between BrowserRouter and HashRouter?</p>
          <div className="code-example">
            // Your answer here
          </div>
        </div>
        
        <div className="question">
          <h4>Question 1.2</h4>
          <p>How do you set up basic routing in a React application?</p>
          <div className="code-example">
            // Show the basic setup code
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>2. Navigation Questions</h3>
        
        <div className="question">
          <h4>Question 2.1</h4>
          <p>What's the difference between Link and NavLink components?</p>
          <div className="code-example">
            // Show examples of both
          </div>
        </div>
        
        <div className="question">
          <h4>Question 2.2</h4>
          <p>How do you navigate programmatically using useNavigate?</p>
          <div className="code-example">
            // Show programmatic navigation examples
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>3. Dynamic Routing Questions</h3>
        
        <div className="question">
          <h4>Question 3.1</h4>
          <p>How do you create a route that accepts URL parameters?</p>
          <div className="code-example">
            // Show route definition and parameter extraction
          </div>
        </div>
        
        <div className="question">
          <h4>Question 3.2</h4>
          <p>How do you handle query parameters in React Router?</p>
          <div className="code-example">
            // Show useSearchParams usage
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>4. Nested Routes Questions</h3>
        
        <div className="question">
          <h4>Question 4.1</h4>
          <p>How do you create nested routes with shared layouts?</p>
          <div className="code-example">
            // Show nested route structure
          </div>
        </div>
        
        <div className="question">
          <h4>Question 4.2</h4>
          <p>What is the purpose of the Outlet component?</p>
          <div className="code-example">
            // Show Outlet usage
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>5. Protected Routes Questions</h3>
        
        <div className="question">
          <h4>Question 5.1</h4>
          <p>How do you implement authentication-based route protection?</p>
          <div className="code-example">
            // Show protected route implementation
          </div>
        </div>
        
        <div className="question">
          <h4>Question 5.2</h4>
          <p>How do you redirect users to login and back to their intended destination?</p>
          <div className="code-example">
            // Show redirect logic
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>6. Advanced Questions</h3>
        
        <div className="question">
          <h4>Question 6.1</h4>
          <p>How do you implement lazy loading for routes?</p>
          <div className="code-example">
            // Show React.lazy and Suspense usage
          </div>
        </div>
        
        <div className="question">
          <h4>Question 6.2</h4>
          <p>How do you handle 404 pages and catch-all routes?</p>
          <div className="code-example">
            // Show wildcard route implementation
          </div>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>7. Practical Exercises</h3>
        
        <div className="question">
          <h4>Exercise 7.1</h4>
          <p>Create a blog application with the following routes:</p>
          <ul>
            <li>/ - Home page with list of blog posts</li>
            <li>/post/:id - Individual blog post</li>
            <li>/category/:category - Posts by category</li>
            <li>/admin - Protected admin panel</li>
            <li>/login - Login page</li>
          </ul>
        </div>
        
        <div className="question">
          <h4>Exercise 7.2</h4>
          <p>Implement a shopping cart with these features:</p>
          <ul>
            <li>Product listing with search and filters</li>
            <li>Product detail pages with related products</li>
            <li>User profile with order history</li>
            <li>Checkout process with multiple steps</li>
          </ul>
        </div>
        
        <div className="question">
          <h4>Exercise 7.3</h4>
          <p>Build a dashboard application with:</p>
          <ul>
            <li>Nested routes for different dashboard sections</li>
            <li>Role-based access control</li>
            <li>Breadcrumb navigation</li>
            <li>Modal routes for quick actions</li>
          </ul>
        </div>
      </div>
      
      <div className="practice-section">
        <h3>8. Common Patterns</h3>
        
        <div className="question">
          <h4>Pattern 8.1</h4>
          <p>How do you implement breadcrumb navigation?</p>
          <div className="code-example">
            // Show breadcrumb implementation
          </div>
        </div>
        
        <div className="question">
          <h4>Pattern 8.2</h4>
          <p>How do you handle route transitions and loading states?</p>
          <div className="code-example">
            // Show transition handling
          </div>
        </div>
        
        <div className="question">
          <h4>Pattern 8.3</h4>
          <p>How do you implement route-based code splitting?</p>
          <div className="code-example">
            // Show code splitting strategy
          </div>
        </div>
      </div>
    </div>
  )
}

export default PracticeQuestions
