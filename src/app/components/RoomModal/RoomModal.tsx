import { useState } from "react";
import { activateRoom } from "@/libs/api";
import { Room } from "@/libs/data";
import "./RoomModal.css";

interface RoomModalProps {
  room: Room;
  buildingId: string;
  onClose: () => void;
  onSuccess: (updatedRoom: Room) => void;
}

export default function RoomModal({
  room,
  buildingId,
  onClose,
  onSuccess,
}: RoomModalProps) {
  const [amount, setAmount] = useState<number>(5000);
  const [loading, setLoading] = useState(false);
  const isActive = room.is_active;

  async function handleActivate() {
    try {
      setLoading(true);
      const updatedRoom = await activateRoom(
        buildingId,
        room.room_number,
        amount
      );
      onSuccess(updatedRoom);
    } catch (err) {
      console.error("Failed to activate room:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <div>
            <h3>Room {room.room_number}</h3>
            <span className={`modal-status-badge ${isActive ? 'active' : 'inactive'}`}>
              {isActive ? '⚡ Powered & Active' : '🔌 Standby / Inactive'}
            </span>
          </div>
          <button className="modal-x-btn" onClick={onClose}>×</button>
        </div>

        {isActive ? (
          <div className="modal-details-box">
            <div className="detail-row">
              <span className="detail-label">Client ID</span>
              <span className="detail-val">{room.client_id || "N/A"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Assigned Plug</span>
              <span className="detail-val">{room.plug_id || "N/A"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Expires At</span>
              <span className="detail-val text-emerald">
                {room.end_time ? new Date(room.end_time).toLocaleString() : "N/A"}
              </span>
            </div>
          </div>
        ) : (
          <div className="modal-form">
            <label>Top Up Amount (₦)</label>
            <input
              type="number"
              placeholder="e.g. 5000"
              value={amount || ""}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
            <div className="preset-amounts">
              {[1000, 3000, 5000, 10000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-btn ${amount === preset ? 'selected' : ''}`}
                  onClick={() => setAmount(preset)}
                >
                  ₦{preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="modal-actions">
          {!isActive && (
            <button 
              className="activate-btn" 
              onClick={handleActivate}
              disabled={loading}
            >
              {loading ? "Activating Power..." : "⚡ Activate Power Supply"}
            </button>
          )}
          <button className="close-btn" onClick={onClose}>
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}



