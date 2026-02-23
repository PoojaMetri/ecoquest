import React, { useEffect, useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Lessons = () => {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    const fetchLessons = async () => {
      const res = await API.get("/lessons");
      setLessons(res.data);
    };
    fetchLessons();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Lessons</h2>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson._id}>
            <h3>{lesson.title}</h3>
            <p>{lesson.category}</p>
            <Link to={`/quiz/${lesson._id}`}>Take Quiz</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Lessons;