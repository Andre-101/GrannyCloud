// web/src/App.jsx
import { Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import { isAuthenticated, logout, getUser } from "./services/auth.js";
import Login from "./routes/Login.jsx";
import Register from "./routes/Register.jsx";
import Home from "./routes/Home.jsx";
import WorkshopDetail from "./routes/WorkshopDetail.jsx";
import Notifications from "./routes/Notifications.jsx";
import SideDrawer from "./components/SideDrawer.jsx";
import Profile from "./routes/Profile.jsx";
import Settings from "./routes/Settings.jsx";
import Calls from "./routes/Calls.jsx";
import Voice from "./routes/Voice.jsx";
import ToastHub from "./components/Toast.jsx";


function ProtectedRoute({ children }) {
  const authed = isAuthenticated();
  return authed ? children : <Navigate to="/login" replace />;
}

function AlreadyAuthedRoute({ children }) {
  // Evita que un usuario logueado vea /login o /register
  const authed = isAuthenticated();
  return authed ? <Navigate to="/" replace /> : children;
}

export default function App() {
  // Si quieres que abrir la raíz te obligue al login, lo maneja ProtectedRoute
  // También cubrimos rutas desconocidas con Navigate
  const location = useLocation();
  return (
    <>
      <Routes location={location}>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <AlreadyAuthedRoute>
              <Login />
            </AlreadyAuthedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AlreadyAuthedRoute>
              <Register />
            </AlreadyAuthedRoute>
          }
        />
        <Route
          path="/workshops/:id"
          element={
            <ProtectedRoute>
              <WorkshopDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calls"
          element={
            <ProtectedRoute>
              <Calls />
            </ProtectedRoute>
          }
        />
        <Route
          path="/voice"
          element={
            <ProtectedRoute>
              <Voice />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isAuthenticated() ? "/" : "/login"} replace />}/>
      </Routes>
      <SideDrawer />
      <ToastHub />
    </>
  );
}
