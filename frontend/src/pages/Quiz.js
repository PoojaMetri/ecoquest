import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import Navbar from "../components/Navbar";

const Quiz = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const fetchQuiz = async () => {
      const res = await API.get(`/quiz/${lessonId}`);
      setQuiz(res.data);
      setAnswers(new Array(res.data.questions.length).fill(null));
    };
    fetchQuiz();
  }, [lessonId]);

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const res = await API.post("/quiz/submit", { userId: user._id, answers, quizId: quiz._id });
    alert(`You scored ${res.data.score} points!`);
    localStorage.setItem("user", JSON.stringify({ ...user, points: res.data.points, badges: res.data.badges }));
    navigate("/dashboard");
  };

  if (!quiz) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />
      <h2>Quiz: {quiz.lessonId}</h2>
      {quiz.questions.map((q, idx) => (
        <div key={idx}>
          <p>{q.question}</p>
          {q.options.map((opt, i) => (
            <label key={i}>
              <input
                type="radio"
                name={`question-${idx}`}
                value={i}
                checked={answers[idx] === i}
                onChange={() => handleChange(idx, i)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit Quiz</button>
    </div>
  );
};

export default Quiz;