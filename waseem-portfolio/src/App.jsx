import { Routes, Route, Navigate } from "react-router-dom";
import RegisterPage  from "./pages/RegisterPage.jsx";
import LoginPage     from "./pages/LoginPage.jsx";
import HomePage      from "./pages/HomePage.jsx";
import AboutPage     from "./pages/AboutPage.jsx";
import SkillsPage    from "./pages/SkillsPage.jsx";
import ProjectsPage  from "./pages/ProjectsPage.jsx";
import ContactPage   from "./pages/ContactPage.jsx";
import { useAuth }   from "./context/AuthContext.jsx";

/* ── Loading spinner shown while JWT is verified on mount ── */
function Spinner() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm">Verifying session…</p>
      </div>
    </div>
  );
}

/* ── Guest-only: logged-in users skip to /home ── */
function GuestRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <Spinner />;
  return token ? <Navigate to="/home" replace /> : children;
}

/* ── Protected: guests are redirected to /register ── */
function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <Spinner />;
  return token ? children : <Navigate to="/register" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* ── Root → Register (first page visitors see) ── */}
      <Route index element={<Navigate to="/register" replace />} />

      {/* ── Public auth pages ── */}
      <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
      <Route path="/login"    element={<GuestRoute><LoginPage    /></GuestRoute>} />

      {/* ── Protected portfolio pages ── */}
      <Route path="/home"     element={<ProtectedRoute><HomePage     /></ProtectedRoute>} />
      <Route path="/about"    element={<ProtectedRoute><AboutPage    /></ProtectedRoute>} />
      <Route path="/skills"   element={<ProtectedRoute><SkillsPage   /></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
      <Route path="/contact"  element={<ProtectedRoute><ContactPage  /></ProtectedRoute>} />

      {/* ── Any unknown URL → register ── */}
      <Route path="*" element={<Navigate to="/register" replace />} />
    </Routes>
  );
}
