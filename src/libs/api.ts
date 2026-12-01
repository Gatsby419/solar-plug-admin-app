import { Building, buildings as fallbackBuildings, Room } from "./data";

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Example helper functions
export async function fetchBuildings(): Promise<Building[]> {
  if (!BASE_URL) {
    return fallbackBuildings;
  }

  try {
    const res = await fetch(`${BASE_URL}/buildings`, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Server returned status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.warn("Backend API unreachable, falling back to mock data for buildings:", err);
    return fallbackBuildings;
  }
}

export async function activateRoom(
  buildingId: string,
  roomNumber: string,
  amount: number
): Promise<Room> {
  if (!BASE_URL) {
    const building = fallbackBuildings.find((b) => b.id === buildingId);
    const room = building?.rooms.find((r) => r.room_number === roomNumber);
    if (room) {
      return {
        ...room,
        is_active: true,
        client_id: `client-${Math.floor(Math.random() * 900 + 100)}`,
        plug_id: `plug-${Math.floor(Math.random() * 900 + 100)}`,
        start_time: new Date().toISOString(),
        end_time: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      };
    }
    throw new Error("Room not found in local mock data");
  }

  try {
    const res = await fetch(`${BASE_URL}/rooms/activate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buildingId, roomNumber, amount }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Activation failed");
    }

    return await res.json();
  } catch (err) {
    console.warn("Backend API unreachable for activation, simulating local activation:", err);
    const building = fallbackBuildings.find((b) => b.id === buildingId);
    const room = building?.rooms.find((r) => r.room_number === roomNumber);
    if (room) {
      return {
        ...room,
        is_active: true,
        client_id: `client-${Math.floor(Math.random() * 900 + 100)}`,
        plug_id: `plug-${Math.floor(Math.random() * 900 + 100)}`,
        start_time: new Date().toISOString(),
        end_time: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
      };
    }
    throw new Error("Room not found in local mock data");
  }
}

