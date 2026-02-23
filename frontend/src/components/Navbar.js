import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link> | 
      <Link to="/lessons">Lessons</Link> | 
      <Link to="/challenges">Challenges</Link> | 
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default Navbar;