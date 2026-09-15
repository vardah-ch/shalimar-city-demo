import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LockKeyhole } from "lucide-react";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) navigate("/admin/dashboard");
    else setError(result.message);
  };

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="bg-cream-50 rounded-2xl shadow-card p-8 w-full max-w-sm">
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="p-3 rounded-full bg-gold-100 text-gold-700"><LockKeyhole size={22} /></div>
          <h1 className="font-display text-2xl text-ink-900">Admin Login</h1>
          <p className="text-xs text-ink-700/60 text-center">
            This is a frontend-only demo panel. Not connected to a real backend or authentication system.
          </p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="admin@demo.local"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-ink-900/15 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-ink-900/15 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="rounded-full px-6 py-3 bg-gold-500 text-ink-950 font-semibold hover:bg-gold-600 transition-colors">
            Log In
          </button>
        </form>
        <p className="text-xs text-ink-700/50 text-center mt-5">
          Demo credentials: <code className="bg-ink-900/5 px-1 rounded">admin@demo.local</code> / <code className="bg-ink-900/5 px-1 rounded">demo1234</code>
        </p>
      </div>
    </div>
  );
}
