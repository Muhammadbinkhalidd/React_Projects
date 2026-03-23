import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

// --- DATA ---
const questions = [
  { q: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], ans: 2 },
  { q: "Which library is used for UI in React?", options: ["Bootstrap", "React", "Express", "Vite"], ans: 1 },
  { q: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON Xylophone", "Just Some X-ray"], ans: 0 },
  { q: "Who developed React?", options: ["Google", "Apple", "Meta", "Microsoft"], ans: 2 },
  { q: "Which hook is used for state?", options: ["useEffect", "useContext", "useState", "useReducer"], ans: 2 },
];

// --- COMPONENTS ---

const Quiz = ({ score, setScore }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const navigate = useNavigate();

  const handleAnswer = (selectedIdx) => {
    // Check if correct
    if (selectedIdx === questions[currentIdx].ans) {
      setScore(score + 1);
    }

    // Move to next question or Finish
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      navigate('/result'); // Go to results page
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Question {currentIdx + 1} of {questions.length}</h2>
      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '10px', background: '#f9f9f9' }}>
        <h3>{questions[currentIdx].q}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {questions[currentIdx].options.map((option, i) => (
            <button key={i} onClick={() => handleAnswer(i)} style={{ padding: '10px', cursor: 'pointer' }}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <p style={{ marginTop: '20px' }}>Current Score: {score}</p>
    </div>
  );
};

const Result = ({ score, setScore }) => {
  const navigate = useNavigate();
  
  const restart = () => {
    setScore(0);
    navigate('/');
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Quiz Finished!</h1>
      <h2 style={{ color: 'green' }}>Your Final Score: {score} / {questions.length}</h2>
      <button onClick={restart} style={{ padding: '10px 20px', fontSize: '16px' }}>Restart Quiz</button>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Quiz score={score} setScore={setScore} />} />
        <Route path="/result" element={<Result score={score} setScore={setScore} />} />
      </Routes>
    </Router>
  );
}