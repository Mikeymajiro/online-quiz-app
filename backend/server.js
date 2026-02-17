const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample quiz questions (in-memory)
const questions = [
  { id: 1, question: "What is 2 + 2?", options: ["2", "3", "4", "5"], answer: "4" },
  { id: 2, question: "What is the capital of India?", options: ["Delhi", "Mumbai", "Kolkata", "Chennai"], answer: "Delhi" },
];

// Get all questions
app.get("/questions", (req, res) => {
  // Send only question text and options, not the answer
  const quizQuestions = questions.map(q => ({ id: q.id, question: q.question, options: q.options }));
  res.json(quizQuestions);
});

// Check answers
app.post("/check-answer", (req, res) => {
  const { id, answer } = req.body;
  const question = questions.find(q => q.id === id);
  if (!question) return res.status(404).json({ message: "Question not found" });
  
  const isCorrect = question.answer === answer;
  res.json({ correct: isCorrect });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
