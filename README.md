# React Router DOM Tutorial Project

A comprehensive tutorial project demonstrating all major features of React Router DOM with practical examples and practice questions.

## Features Covered

### 1. Basic Setup
- BrowserRouter configuration
- Routes and Route components
- Basic navigation

### 2. Navigation Components
- **Link**: Basic navigation links
- **NavLink**: Navigation with active state styling
- **useNavigate**: Programmatic navigation
- **Navigate**: Redirect component

### 3. Dynamic Routing
- URL parameters with `useParams`
- Query parameters with `useSearchParams`
- Dynamic route matching

### 4. Nested Routes
- Parent-child route structure
- **Outlet** component for layout rendering
- Shared layouts across multiple pages

### 5. Protected Routes
- Authentication-based route protection
- Login/logout functionality
- Redirect to intended destination after login

### 6. Hooks and Utilities
- **useLocation**: Get current URL information
- **useParams**: Extract URL parameters
- **useSearchParams**: Handle query parameters
- **useNavigate**: Programmatic navigation

### 7. Advanced Features
- **404 Page**: Catch-all routes with wildcard (*)
- **Lazy Loading**: Code splitting with React.lazy and Suspense
- **Redirects**: Using Navigate component

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx          # Main navigation with NavLink
│   ├── ProtectedRoute.jsx      # Authentication wrapper
│   ├── Layout.jsx              # Nested route layout
│   └── LazyComponent.jsx       # Lazy-loaded component
├── pages/
│   ├── Home.jsx                # Home page with navigation examples
│   ├── About.jsx               # useLocation hook demo
│   ├── Contact.jsx             # State passing demo
│   ├── UserProfile.jsx         # Dynamic routing with useParams
│   ├── ProductDetail.jsx       # Query parameters demo
│   ├── Dashboard.jsx           # Nested route content
│   ├── Login.jsx               # Authentication page
│   ├── LazyPage.jsx            # Lazy loading demo
│   ├── NotFound.jsx            # 404 page
│   └── PracticeQuestions.jsx   # Student practice questions
├── App.jsx                     # Main router configuration
├── main.jsx                    # React entry point
└── index.css                   # Styling
```

## Learning Path

### For Students:

1. **Start with Basic Navigation**
   - Visit the Home page to see basic Link usage
   - Try the navigation bar to see NavLink active states
   - Use the programmatic navigation buttons

2. **Explore Dynamic Routing**
   - Visit `/user/123` to see URL parameters
   - Visit `/product/456` to see query parameters
   - Try different user IDs and product IDs

3. **Test Nested Routes**
   - Go to `/dashboard` to see the layout
   - Navigate to `/dashboard/settings` and `/dashboard/profile`
   - Notice how the layout persists

4. **Try Protected Routes**
   - Visit `/admin` (should show access denied)
   - Click "Login (Demo)" to authenticate
   - Try `/admin` again (should work now)

5. **Test Lazy Loading**
   - Visit `/lazy` page
   - Click "Show Lazy Component" to see code splitting in action
   - Check browser Network tab to see separate bundle loading

6. **Practice with 404**
   - Visit any non-existent URL like `/nonexistent`
   - See the 404 page in action

## Practice Questions

The project includes comprehensive practice questions covering:

- Basic setup and configuration
- Navigation components and hooks
- Dynamic routing patterns
- Nested routes and layouts
- Protected routes and authentication
- Advanced features like lazy loading
- Common patterns and best practices
- Practical exercises for real-world applications

## Key Concepts Demonstrated

### Route Configuration
```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/user/:userId" element={<UserProfile />} />
  <Route path="/dashboard" element={<Layout />}>
    <Route index element={<Dashboard />} />
    <Route path="settings" element={<Settings />} />
  </Route>
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Navigation Hooks
```jsx
// Get current location
const location = useLocation()

// Extract URL parameters
const { userId } = useParams()

// Handle query parameters
const [searchParams, setSearchParams] = useSearchParams()

// Programmatic navigation
const navigate = useNavigate()
navigate('/path', { state: { data: 'value' } })
```

### Protected Routes
```jsx
<Route path="/admin" element={
  <ProtectedRoute>
    <AdminPanel />
  </ProtectedRoute>
} />
```

### Lazy Loading
```jsx
const LazyComponent = lazy(() => import('./LazyComponent'))

<Suspense fallback={<div>Loading...</div>}>
  <LazyComponent />
</Suspense>
```

## Educational Value

This project is designed for teaching React Router DOM concepts with:

- **Clear examples** for each feature
- **Interactive demonstrations** you can click through
- **Code comments** explaining concepts
- **Practice questions** for reinforcement
- **Real-world patterns** commonly used in applications

Perfect for students learning React Router DOM from beginner to intermediate level!
