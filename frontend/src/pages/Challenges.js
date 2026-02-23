import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const Challenges = () => {
  const [challenges, setChallenges] = useState([]);
  const [proof, setProof] = useState("");
  const [selected, setSelected] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchChallenges = async () => {
      const res = await API.get("/challenges");
      setChallenges(res.data);
    };
    fetchChallenges();
  }, []);

  const handleSubmit = async () => {
    if (!selected || !proof) return alert("Select challenge and add proof");
    const res = await API.post("/challenges/submit", { userId: user._id, challengeId: selected, proof });
    alert(res.data.msg);
    localStorage.setItem("user", JSON.stringify({ ...user, points: res.data.points }));
    setProof("");
  };

  return (
    <div>
      <Navbar />
      <h2>Challenges</h2>
      <ul>
        {challenges.map((c) => (
          <li key={c._id}>
            <input type="radio" name="challenge" value={c._id} onChange={() => setSelected(c._id)} />
            <strong>{c.title}</strong>: {c.description}
          </li>
        ))}
      </ul>
      <input type="text" placeholder="Proof (link or description)" value={proof} onChange={(e)=>setProof(e.target.value)} />
      <button onClick={handleSubmit}>Submit Challenge</button>
    </div>
  );
};

export default Challenges;