import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={{ padding: 20, background: "#ddd" }}>
      <Link to="/home">Home</Link> | 
      <Link to="/booking">Booking</Link> | 
      <Link to="/history">History</Link> | 
      <Link to="/profile">Profile</Link> | 
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
