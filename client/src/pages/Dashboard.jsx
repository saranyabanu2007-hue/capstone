import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import SessionCard from "../components/SessionCard.jsx";
import SessionForm from "../components/SessionForm.jsx";

export default function Dashboard() {
  const { auth, logout } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadSessions() {
    setLoading(true);
    try {
      const data = await apiRequest("/sessions", { token: auth.token });
      setSessions(data);
      setError("");
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadSessions(); }, []);

  const today = new Date().toLocaleDateString("en-CA");
  const todaysSessions = sessions.filter(s => s.studyDate === today);
  const completed = todaysSessions.filter(s => s.status === "Completed");
  const completedMinutes = completed.reduce((sum, s) => sum + s.duration, 0);
  const percent = todaysSessions.length ? Math.round(completed.length / todaysSessions.length * 100) : 0;

  const orderedSessions = useMemo(() => [...sessions].sort((a, b) =>
    a.studyDate.localeCompare(b.studyDate) || a.reminderTime.localeCompare(b.reminderTime)
  ), [sessions]);

  async function saveSession(data) {
    const result = editing
      ? await apiRequest(`/sessions/${editing._id}`, { method: "PUT", body: data, token: auth.token })
      : await apiRequest("/sessions", { method: "POST", body: data, token: auth.token });
    setSessions(current => editing ? current.map(s => s._id === result._id ? result : s) : [...current, result]);
    setEditing(null);
    setShowForm(false);
  }

  async function deleteSession(id) {
    if (!window.confirm("Delete this study session?")) return;
    try {
      await apiRequest(`/sessions/${id}`, { method: "DELETE", token: auth.token });
      setSessions(current => current.filter(s => s._id !== id));
    } catch (err) { setError(err.message); }
  }

  async function toggleStatus(session) {
    const status = session.status === "Completed" ? "Pending" : "Completed";
    try {
      const updated = await apiRequest(`/sessions/${session._id}/status`, {
        method: "PATCH", body: { status }, token: auth.token
      });
      setSessions(current => current.map(s => s._id === updated._id ? updated : s));
    } catch (err) { setError(err.message); }
  }

  function editSession(session) {
    setEditing(session);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">✦ StudySpace</a>
        <div className="topbar-right"><span>Hi, {auth.user.name}</span><button className="secondary" onClick={logout}>Log out</button></div>
      </header>
      <main className="dashboard">
        <section className="welcome-row">
          <div><p className="eyebrow">YOUR LEARNING SPACE</p><h1>Good day, {auth.user.name.split(" ")[0]}!</h1><p className="muted">Small steps every day make big progress.</p></div>
          <button className="primary" onClick={() => { setEditing(null); setShowForm(v => !v); }}>{showForm ? "Close form" : "+ Add study session"}</button>
        </section>

        {error && <p className="error notice">{error}</p>}

        {showForm && <section className="panel form-panel"><div className="section-heading"><h2>{editing ? "Edit study session" : "New study session"}</h2></div><SessionForm initial={editing || undefined} onSave={saveSession} onCancel={() => { setShowForm(false); setEditing(null); }} /></section>}

        <section className="stats-grid">
          <div className="stat-card"><span className="stat-icon">📚</span><p>Today's sessions</p><strong>{todaysSessions.length}</strong></div>
          <div className="stat-card"><span className="stat-icon">✓</span><p>Completed</p><strong>{completed.length}</strong></div>
          <div className="stat-card"><span className="stat-icon">◷</span><p>Pending</p><strong>{todaysSessions.length - completed.length}</strong></div>
          <div className="stat-card"><span className="stat-icon">⏱</span><p>Minutes studied</p><strong>{completedMinutes}</strong></div>
        </section>

        <section className="panel progress-panel">
          <div className="section-heading"><div><p className="eyebrow">DAILY SUMMARY</p><h2>Today's progress</h2></div><strong>{percent}%</strong></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${percent}%` }} /></div>
          <p className="muted">{completed.length} of {todaysSessions.length} sessions completed · {completedMinutes} minutes studied</p>
        </section>

        <section className="panel">
          <div className="section-heading"><div><p className="eyebrow">YOUR SCHEDULE</p><h2>All study sessions</h2></div><span className="count-pill">{sessions.length} total</span></div>
          {loading ? <p className="muted">Loading your sessions...</p> :
            orderedSessions.length === 0 ? <div className="empty-state"><span>📖</span><h3>No study sessions yet</h3><p>Add your first session to start planning your learning.</p><button className="primary" onClick={() => setShowForm(true)}>Add first session</button></div> :
            <div className="session-list">{orderedSessions.map(session =>
              <SessionCard key={session._id} session={session} onEdit={editSession} onDelete={deleteSession} onToggle={toggleStatus} />
            )}</div>
          }
        </section>
        <p className="footer-note">Your study sessions are private to your account.</p>
      </main>
    </div>
  );
}
