"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import RoomModal from "@/app/components/RoomModal/RoomModal";
import "../../page.css";
import { Building, buildings, Room } from "@/libs/data";
import { BASE_URL } from "@/libs/api";

export default function RoomsPage() {
  const params = useParams();
  const id = params.id as string;
  const [building, setBuilding] = useState<Building | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "active" | "inactive">("all");

  useEffect(() => {
    if (!id) return;
    fetch(`${BASE_URL}/buildings/${id}`)
      .then((res) => { if (!res.ok) throw new Error("Failed"); return res.json(); })
      .then((data) => setBuilding(data))
      .catch((err) => {
        console.warn("Fallback to mock data:", err);
        const lb = buildings.find((b) => b.id === id);
        if (lb) setBuilding(lb);
      });
  }, [id]);

  if (!building) {
    return <div className="container" style={{ textAlign: "center", padding: "4rem" }}><p style={{ color: "#94a3b8" }}>Loading building details...</p></div>;
  }

  const filteredRooms = building.rooms.filter((r) => {
    const matchesSearch = r.room_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (r.client_id && r.client_id.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (r.plug_id && r.plug_id.toLowerCase().includes(searchQuery.toLowerCase()));
    if (filterTab === "active") return matchesSearch && r.is_active;
    if (filterTab === "inactive") return matchesSearch && !r.is_active;
    return matchesSearch;
  });

  const activeRooms = filteredRooms.filter((r) => r.is_active);
  const inactiveRooms = filteredRooms.filter((r) => !r.is_active);

  return (
    <div className="container">
      <Link href="/" className="back-link">← Back to Buildings Dashboard</Link>
      <div className="hero-section" style={{ marginBottom: "2rem" }}>
        <div className="badge-pill"><span>🏢 {building.name}</span></div>
        <h1 className="heading">Room & Socket Control</h1>
        <p className="sub-heading">Select any room to inspect active client credentials, plug assignment, or top up power supply.</p>
      </div>

      <div className="search-filter-bar">
        <div className="search-input-wrapper">
          <span className="search-icon-prefix">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search room number, client ID, plug ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-chips">
          <button className={`filter-chip ${filterTab === "all" ? "active" : ""}`} onClick={() => setFilterTab("all")}>All ({building.rooms.length})</button>
          <button className={`filter-chip ${filterTab === "active" ? "active" : ""}`} onClick={() => setFilterTab("active")}>⚡ Active</button>
          <button className={`filter-chip ${filterTab === "inactive" ? "active" : ""}`} onClick={() => setFilterTab("inactive")}>🔌 Standby</button>
        </div>
      </div>

      {(filterTab === "all" || filterTab === "active") && (
        <>
          <h3 className="section-title"><span>⚡ Active Powered Rooms</span><span className="block-count">{activeRooms.length} Active</span></h3>
          {activeRooms.length === 0 ? <p style={{ color: "#64748b", marginBottom: "2rem" }}>No active rooms match filter.</p> : (
            <div className="rooms-container" style={{ marginBottom: "2.5rem" }}>
              {activeRooms.map((room) => (
                <div key={room.room_number} className="room active" onClick={() => setSelectedRoom(room)}>
                  <div className="room-number-text">{room.room_number}</div>
                  <span className="room-status-badge">⚡ Powered</span>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {(filterTab === "all" || filterTab === "inactive") && (
        <>
          <h3 className="section-title"><span>🔌 Inactive / Standby Rooms</span><span className="block-count">{inactiveRooms.length} Standby</span></h3>
          {inactiveRooms.length === 0 ? <p style={{ color: "#64748b" }}>No inactive rooms match filter.</p> : (
            <div className="rooms-container">
              {inactiveRooms.map((room) => (
                <div key={room.room_number} className="room inactive" onClick={() => setSelectedRoom(room)}>
                  <div className="room-number-text">{room.room_number}</div>
                  <span className="room-status-badge">Standby</span>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          buildingId={building.id}
          onClose={() => setSelectedRoom(null)}
          onSuccess={(updatedRoom: Room) => {
            setBuilding((prev) => {
              if (!prev) return prev;
              return { ...prev, rooms: prev.rooms.map((r) => r.room_number === updatedRoom.room_number ? updatedRoom : r) };
            });
            setSelectedRoom(null);
          }}
        />
      )}
    </div>
  );
}
