import express from "express";
import StudySession from "../models/StudySession.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
router.use(protect);

function validSession(body) {
  const { subject, topic, studyDate, duration, reminderTime } = body;
  return Boolean(
    subject?.trim() && topic?.trim() &&
    /^\d{4}-\d{2}-\d{2}$/.test(studyDate || "") &&
    Number(duration) > 0 &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(reminderTime || "")
  );
}

router.get("/", async (req, res) => {
  try {
    const sessions = await StudySession.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 });
    res.json(sessions);
  } catch {
    res.status(500).json({ message: "Could not load study sessions." });
  }
});

router.post("/", async (req, res) => {
  try {
    if (!validSession(req.body)) {
      return res.status(400).json({ message: "Enter all fields correctly. Duration must be greater than zero." });
    }
    const session = await StudySession.create({
      subject: req.body.subject,
      topic: req.body.topic,
      studyDate: req.body.studyDate,
      duration: Number(req.body.duration),
      reminderTime: req.body.reminderTime,
      user: req.userId
    });
    res.status(201).json(session);
  } catch {
    res.status(500).json({ message: "Could not create the session." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (!validSession(req.body)) {
      return res.status(400).json({ message: "Enter all fields correctly. Duration must be greater than zero." });
    }
    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      {
        subject: req.body.subject,
        topic: req.body.topic,
        studyDate: req.body.studyDate,
        duration: Number(req.body.duration),
        reminderTime: req.body.reminderTime,
        status: req.body.status === "Completed" ? "Completed" : "Pending"
      },
      { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found." });
    res.json(session);
  } catch {
    res.status(400).json({ message: "Could not update the session." });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    const status = req.body.status === "Completed" ? "Completed" : "Pending";
    const session = await StudySession.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { status },
      { new: true, runValidators: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found." });
    res.json(session);
  } catch {
    res.status(400).json({ message: "Could not change session status." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const session = await StudySession.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!session) return res.status(404).json({ message: "Session not found." });
    res.json({ message: "Session deleted." });
  } catch {
    res.status(400).json({ message: "Could not delete the session." });
  }
});

export default router;
