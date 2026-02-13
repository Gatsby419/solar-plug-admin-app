"use client";

import { useParams } from "next/navigation";
import { buildings, Socket } from "@/libs/data";
import { useState } from "react";
import "../../page.css";

export default function Dashboard() {
  const params = useParams();
  const buildingId = String(params.id);
  const building = buildings.find((b) => b.id === buildingId);
  const [sockets, setSockets] = useState(building?.sockets || []);

  if (!building) return <p>Building not found</p>;

  const sendLight = (socket: Socket) => {
    if (socket.is_active) return;
    const roomNumber = prompt("Enter room number to connect:");
    if (!roomNumber) return;

    setSockets((prev) =>
      prev.map((s) =>
        s.socket_id === socket.socket_id
          ? { ...s, is_active: true, connected_room: roomNumber }
          : s
      )
    );
  };

  return (
    <div className="container">
      <h2>{building.name} – Dashboard (Sockets)</h2>
      <div className="rooms-container">
        {sockets.map((socket) => (
          <div
            key={socket.socket_id}
            className={`room ${socket.is_active ? "active" : "inactive"}`}
            onClick={() => sendLight(socket)}
          >
            <strong>{socket.socket_id}</strong>
            <br />
            {socket.connected_room && <span>Room: {socket.connected_room}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
