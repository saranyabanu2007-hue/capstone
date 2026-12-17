import { useEffect, useState } from "react";

const emptyForm = {
  subject: "", topic: "", studyDate: new Date().toLocaleDateString("en-CA"),
  duration: "", reminderTime: "18:00", status: "Pending"
};

export default function SessionForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);
  const [error, setError] = useState("");

  useEffect(() => { setForm(initial || emptyForm); }, [initial]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!form.subject.trim() || !form.topic.trim() || !form.studyDate || !form.reminderTime || Number(form.duration) <= 0) {
      setError("Please complete every field. Duration must be greater than zero.");
      return;
    }
    try { await onSave({ ...form, duration: Number(form.duration) }); }
    catch (err) { setError(err.message); }
  }

  return (
    <form className="session-form" onSubmit={submit}>
      <label>Subject<input name="subject" value={form.subject} onChange={change} placeholder="Example: Java" required /></label>
      <label>Topic<input name="topic" value={form.topic} onChange={change} placeholder="Example: Inheritance" required /></label>
      <label>Study date<input type="date" name="studyDate" value={form.studyDate} onChange={change} required /></label>
      <label>Duration (minutes)<input type="number" min="1" name="duration" value={form.duration} onChange={change} placeholder="60" required /></label>
      <label>Reminder time<input type="time" name="reminderTime" value={form.reminderTime} onChange={change} required /></label>
      {initial && <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>Completed</option></select></label>}
      {error && <p className="error">{error}</p>}
      <div className="form-actions">
        <button className="primary" type="submit">{initial ? "Save changes" : "Add session"}</button>
        {onCancel && <button className="secondary" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
