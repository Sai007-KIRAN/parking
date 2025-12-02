import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function HomePage() {
  const { bookedSlot, setBookedSlot, setParkingSlots } =
    useContext(UserContext);

  const handleDelete = () => {
    if (!bookedSlot) return;

    setParkingSlots((prev) =>
      prev.map((slot) =>
        slot.id === bookedSlot.id
          ? { ...slot, status: "available" }
          : slot
      )
    );

    setBookedSlot(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Home Page</h2>
      {bookedSlot ? (
        <div>
          <h3>Your Booked Slot</h3>
          <p>Place: {bookedSlot.place}</p>
          <p>Slot ID: {bookedSlot.id}</p>
          <button onClick={handleDelete}>Delete Booking</button>
        </div>
      ) : (
        <h3>No Parking Slot Booked</h3>
      )}
    </div>
  );
}
