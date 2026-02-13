import { useState } from "react";
import { Room } from "@/libs/data";
import "../../page.css";

type Props = {
  room: Room;
  onClose: () => void;
  onActivate: (room: Room) => void;
};

export default function RoomModal({ room, onClose, onActivate }: Props) {
  const [roomNumber, setRoomNumber] = useState(room.room_number);
  const [amount, setAmount] = useState("");

  const handleActivate = () => {
    const hours = Math.floor(Number(amount) / 500); // ₦500 per hour
    if (hours <= 0) {
      alert("Amount too low for at least 1 hour");
      return;
    }

    const startTime = new Date();
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + hours);

    onActivate({
      ...room,
      room_number: roomNumber,
      is_active: true,
      client_id: `client-${Date.now()}`,
      plug_id: `plug-${Date.now()}`,
      start_time: startTime.toISOString(),
      end_time: endTime.toISOString(),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Room {room.room_number}</h3>

        {room.is_active ? (
          <>
            <p><strong>Client ID:</strong> {room.client_id}</p>
            <p><strong>Plug ID:</strong> {room.plug_id}</p>
            <p><strong>Status:</strong> Active</p>
            <p><strong>Start:</strong> {room.start_time}</p>
            <p><strong>End:</strong> {room.end_time}</p>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Room Number"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
            />
            <input
              type="number"
              placeholder="Amount Paid (₦500 per hour)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button className="activate-btn" onClick={handleActivate}>
              Activate Plug
            </button>
          </>
        )}

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
