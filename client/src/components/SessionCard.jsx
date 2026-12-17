function getReminderLabel(session) {
  if (session.status === "Completed") return "Completed";
  const now = new Date();
  const today = now.toLocaleDateString("en-CA");
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  if (session.studyDate < today) return "Overdue";
  if (session.studyDate === today && session.reminderTime <= currentTime) return "Due Now";
  return "Pending";
}

export default function SessionCard({ session, onEdit, onDelete, onToggle }) {
  const label = getReminderLabel(session);
  return (
    <article className="session-card">
      <div className="session-card-top">
        <div><h3>{session.subject}</h3><p>{session.topic}</p></div>
        <span className={`status ${label.toLowerCase().replace(" ", "-")}`}>{label}</span>
      </div>
      <div className="session-meta">
        <span>📅 {session.studyDate}</span>
        <span>⏰ {session.reminderTime}</span>
        <span>⏱ {session.duration} min</span>
      </div>
      <div className="card-actions">
        <button className="small-button" onClick={() => onToggle(session)}>{session.status === "Completed" ? "Mark pending" : "Mark completed"}</button>
        <button className="small-button" onClick={() => onEdit(session)}>Edit</button>
        <button className="small-button danger-text" onClick={() => onDelete(session._id)}>Delete</button>
      </div>
    </article>
  );
}
