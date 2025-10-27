import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import UserProfile from "./pages/UserProfile";
import ProductDetail from "./pages/ProductDetail";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import LazyPage from "./pages/LazyPage";
import Examples from "./pages/Examples";
import PracticeQuestions from "./pages/PracticeQuestions";

function App() {
  return (
    <Router>
      <div className="container">
        <Navigation />
        <Routes>
          {/* Basic Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Dynamic Routes with URL Parameters */}
          <Route path="/user/:userId" element={<UserProfile />} />
          <Route path="/product/:productId" element={<ProductDetail />} />

          {/* Nested Routes with Layout */}
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route
              path="settings"
              element={
                <div className="page">
                  <h1>Dashboard Settings</h1>
                  <p>This is a nested route inside the dashboard layout.</p>
                </div>
              }
            />
            <Route
              path="profile"
              element={
                <div className="page">
                  <h1>Dashboard Profile</h1>
                  <p>Another nested route with the same layout.</p>
                </div>
              }
            />
          </Route>

          {/* Protected Routes */}
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <div className="page">
                  <h1>Admin Panel</h1>
                  <p>This is a protected route that requires authentication.</p>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Lazy Loading Route */}
          <Route path="/lazy" element={<LazyPage />} />

          {/* Examples and Practice */}
          <Route path="/examples" element={<Examples />} />
          <Route path="/practice" element={<PracticeQuestions />} />

          {/* Redirect Route */}
          <Route
            path="/old-home"
            element={<Navigate to="/" replace />}
          />

          {/* 404 Route - Must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
