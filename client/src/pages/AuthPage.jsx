import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await apiRequest(`/auth/${isRegister ? "register" : "login"}`, { method: "POST", body: form });
      login(data);
      navigate("/");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand-mark">✦</div>
        <p className="eyebrow">SMART STUDY PLANNER</p>
        <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
        <p className="muted">{isRegister ? "Organise your study time, one session at a time." : "Log in to continue your learning plan."}</p>
        <form onSubmit={submit} className="auth-form">
          {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required /></label>}
          <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 6 characters" minLength="6" required /></label>
          {error && <p className="error">{error}</p>}
          <button className="primary full" disabled={busy}>{busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}</button>
        </form>
        <p className="auth-switch">{isRegister ? "Already have an account?" : "New to the planner?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Register"}</Link></p>
      </section>
    </main>
  );
}
