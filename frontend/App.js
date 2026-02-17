import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = () => {
    const currentQuestion = questions[currentIndex];
    axios.post("http://localhost:5000/check-answer", {
      id: currentQuestion.id,
      answer: selectedOption
    })
    .then(res => {
      if(res.data.correct) setScore(score + 1);
      setSelectedOption("");
      setCurrentIndex(currentIndex + 1);
    })
    .catch(err => console.log(err));
  };

  if (currentIndex >= questions.length) {
    return <h2>Quiz Finished! Your score: {score}/{questions.length}</h2>;
  }

  if (questions.length === 0) return <p>Loading...</p>;

  const currentQuestion = questions[currentIndex];

  return (
    <div style={{ padding: "20px" }}>
      <h2>{currentQuestion.question}</h2>
      {currentQuestion.options.map(option => (
        <div key={option}>
          <input 
            type="radio" 
            name="option" 
            value={option} 
            checked={selectedOption === option}
            onChange={(e) => setSelectedOption(e.target.value)} 
          />
          {option}
        </div>
      ))}
      <button onClick={handleSubmit} disabled={!selectedOption}>Submit</button>
      <p>Score: {score}</p>
    </div>
  );
}

export default App;
