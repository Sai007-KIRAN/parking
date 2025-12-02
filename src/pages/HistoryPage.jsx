import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function HistoryPage() {
  const { history, bookedSlot } = useContext(UserContext);

  return (
    <div style={{ padding: 20 }}>
      <h2>Booking History</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Place</th>
            <th>Time Booked</th>
            <th>Slot Number</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h, index) => (
            <tr key={index}>
              <td>{h.place}</td>
              <td>{h.time}</td>
              <td>{h.id}</td>
            </tr>
          ))}

          {bookedSlot && (
            <tr style={{ background: "yellow" }}>
              <td>{bookedSlot.place} (Current)</td>
              <td>{new Date().toLocaleString()}</td>
              <td>{bookedSlot.id}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
