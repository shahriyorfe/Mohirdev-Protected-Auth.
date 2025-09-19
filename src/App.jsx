import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import RouteLayout from "./pages/RouteLayout/RouteLayout";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import ProtectedRoute from "./pages/ProtectedRoute";
import Login from "./pages/Login/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RouteLayout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* Login sahifa */}
          <Route path="login" element={<Login />} />

          {/* Himoyalangan sahifalar */}
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />
          <Route
            path="contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
