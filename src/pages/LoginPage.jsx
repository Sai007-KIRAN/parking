import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <h2>User Login</h2>
      <input
        placeholder="Enter Email"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
