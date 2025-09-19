import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { BlogProvider } from './contexts/BlogContext';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import BlogDetail from './components/BlogDetail';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AddBlog from './pages/AddBlog';
import About from './pages/About';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BlogProvider>
          <Router>
          <div className="min-h-screen bg-gradient-dark dark:bg-gradient-dark bg-gradient-light transition-all duration-500">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/about" element={<About />} />
              {/* Public routes - redirect authenticated users away */}
              <Route 
                path="/login" 
                element={
                  <ProtectedRoute requireAuth={false}>
                    <Login />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/signup" 
                element={
                  <ProtectedRoute requireAuth={false}>
                    <Signup />
                  </ProtectedRoute>
                } 
              />
              {/* Protected routes - require authentication */}
              <Route 
                path="/add-blog" 
                element={
                  <ProtectedRoute requireAuth={true}>
                    <AddBlog />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </div>
          </Router>
        </BlogProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;