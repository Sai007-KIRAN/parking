import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    email: "user@example.com",
    phone: "9999999999",
    password: "123456",
  });

  const [parkingSlots, setParkingSlots] = useState([
    { id: 1, place: "Office WorkSpace", status: "available" },
    { id: 2, place: "Shopping Mall", status: "available" },
    { id: 3, place: "Community Apartments", status: "available" },
    { id: 4, place: "Shopping Mall", status: "available" },
  ]);

  const [bookedSlot, setBookedSlot] = useState(null);

  const [history, setHistory] = useState([]);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        parkingSlots,
        setParkingSlots,
        bookedSlot,
        setBookedSlot,
        history,
        setHistory,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
