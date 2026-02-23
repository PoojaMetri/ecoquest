import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <Navbar />
      <h2>Welcome, {user.name}</h2>
      <p>Points: {user.points}</p>
      <p>Badges: {user.badges.join(", ") || "None"}</p>

      <div>
        <Link to="/lessons">Lessons</Link>
        <Link to="/challenges">Challenges</Link>
      </div>
    </div>
  );
};

export default Dashboard;