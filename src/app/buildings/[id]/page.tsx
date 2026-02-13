"use client";

import { useParams } from "next/navigation";
import { buildings, Room } from "@/libs/data";
import { useEffect, useState } from "react";
import RoomModal from "../../components/RoomModal/RoomModal";
import "../../page.css";

export default function RoomsPage() {
  const params = useParams();
  const buildingId = String(params.id);

  const building = buildings.find((b) => b.id === buildingId);
  const [rooms, setRooms] = useState(building?.rooms || []);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  if (!building) return <p>Building not found</p>;

  // Auto power-off effect
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setRooms((prevRooms) =>
        prevRooms.map((room) => {
          if (room.is_active && room.end_time && new Date(room.end_time) < now) {
            return {
              ...room,
              is_active: false,
              client_id: null,
              plug_id: null,
              start_time: null,
              end_time: null,
            };
          }
          return room;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h2>{building.name} – Rooms</h2>

      <h3 className="section-title active-title">Active Rooms</h3>
      <div className="rooms-container">
        {rooms
          .filter((room) => room.is_active)
          .map((room) => (
            <div
              key={room.room_number}
              className="room active"
              onClick={() => setSelectedRoom(room)}
            >
              {room.room_number}
            </div>
          ))}
      </div>

      <h3 className="section-title inactive-title">Inactive Rooms</h3>
      <div className="rooms-container">
        {rooms
          .filter((room) => !room.is_active)
          .map((room) => (
            <div
              key={room.room_number}
              className="room inactive"
              onClick={() => setSelectedRoom(room)}
            >
              {room.room_number}
            </div>
          ))}
      </div>

      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onActivate={(updatedRoom) => {
            setRooms((prev) =>
              prev.map((r) =>
                r.room_number === updatedRoom.room_number ? updatedRoom : r
              )
            );
            setSelectedRoom(null);
          }}
        />
      )}
    </div>
  );
}
