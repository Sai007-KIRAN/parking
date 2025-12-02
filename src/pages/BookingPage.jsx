import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function BookingPage() {
  const {
    parkingSlots,
    setParkingSlots,
    setBookedSlot,
    history,
    setHistory,
  } = useContext(UserContext);

  const [place, setPlace] = useState("");

  const handleBook = (slot) => {
    setParkingSlots((prev) =>
      prev.map((s) =>
        s.id === slot.id ? { ...s, status: "booked" } : s
      )
    );

    setBookedSlot(slot);

    setHistory([
      ...history,
      {
        id: slot.id,
        place: slot.place,
        time: new Date().toLocaleString(),
      },
    ]);

    alert("Slot booked!");
  };

  const filteredSlots = parkingSlots.filter((slot) =>
    place ? slot.place === place : true
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Parking Booking</h2>

      <select value={place} onChange={(e) => setPlace(e.target.value)}>
        <option value="">Select Place</option>
        <option value="Office WorkSpace">Office WorkSpace</option>
        <option value="Shopping Mall">Shopping Mall</option>
        <option value="Community Apartments">Community Apartments</option>
      </select>

      <h3>Entry ➜ | Parking Slots | ➜ Exit</h3>

      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        {filteredSlots.map((slot) => (
          <div
            key={slot.id}
            onClick={() =>
              slot.status === "available" ? handleBook(slot) : null
            }
            style={{
              width: 80,
              height: 80,
              background: slot.status === "booked" ? "red" : "lightgreen",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: slot.status === "available" ? "pointer" : "not-allowed",
              borderRadius: 8,
            }}
          >
            {slot.id}
          </div>
        ))}
      </div>
    </div>
  );
}
