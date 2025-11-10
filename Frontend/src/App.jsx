import "./App.css";
import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Home from "./pages/home/Home";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  // Check auth status on mount and when localStorage changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("current_user");
    setIsAuthenticated(!!token && !!user);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("current_user");
    setIsAuthenticated(false);
    navigate("/login");
  };

  // Protected Route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  // Guest Route wrapper (for login/register - redirect to home if authenticated)
  const GuestRoute = ({ children }) => {
    if (isAuthenticated) {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <>
      <header>
        <nav style={{ padding: "1rem", marginBottom: "2rem" }}>
          {!isAuthenticated ? (
            <>
              <Link to="/login" style={{ marginRight: "1rem" }}>
                Login
              </Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <Link to="/" style={{ marginRight: "1rem" }}>
                Home
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  background: "none",
                  border: "none",
                  color: "#2563eb",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
