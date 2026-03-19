import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem("ws_token") || null);
  const [loading, setLoading] = useState(true);

  // Empty string = same-origin in production (port 3000)
  // Vite proxy forwards /api to port 3000 in dev mode
  const API = import.meta.env.VITE_API_URL || "";

  /* ── Verify token on mount ── */
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    fetch(`${API}/api/user/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => { if (data.success) setUser(data.user); else logout(); })
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, []);                                           // eslint-disable-line

  /* ── Save token + user after register/login ── */
  const login = (tok, userData) => {
    localStorage.setItem("ws_token", tok);
    setToken(tok);
    setUser(userData);
  };

  /* ── Clear session ── */
  const logout = () => {
    localStorage.removeItem("ws_token");
    setToken(null);
    setUser(null);
  };

  /* ── GET /api/user/:id — fetch any user by id ── */
  const getUserById = useCallback(async (id) => {
    const res  = await fetch(`${API}/api/user/${id}`);
    const data = await res.json();
    return data;
  }, [API]);

  /* ── GET /api/user/all — fetch all users (dev) ── */
  const getAllUsers = useCallback(async () => {
    const res  = await fetch(`${API}/api/user/all`);
    const data = await res.json();
    return data;
  }, [API]);

  return (
    <AuthContext.Provider value={{ user, token, loading, API, login, logout, getUserById, getAllUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
