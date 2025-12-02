import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function ProfilePage() {
  const { user, setUser } = useContext(UserContext);
  const [details, setDetails] = useState(user);

  const updateDetails = () => {
    setUser(details);
    alert("Profile Updated!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Profile Page</h2>

      <label>Email:</label>
      <input
        value={details.email}
        onChange={(e) => setDetails({ ...details, email: e.target.value })}
      />
      <br /><br />

      <label>Password:</label>
      <input
        value={details.password}
        onChange={(e) => setDetails({ ...details, password: e.target.value })}
      />
      <br /><br />

      <label>Phone:</label>
      <input
        value={details.phone}
        onChange={(e) => setDetails({ ...details, phone: e.target.value })}
      />
      <br /><br />

      <button onClick={updateDetails}>Update</button>
    </div>
  );
}
