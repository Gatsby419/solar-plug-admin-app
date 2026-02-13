export type Room = {
  room_number: string;
  client_id: string | null;
  plug_id: string | null;
  start_time: string | null;
  end_time: string | null;
  is_active: boolean;
};

export type Socket = {
  socket_id: string;
  is_active: boolean;
  connected_room?: string;
};

export type Building = {
  id: string;
  name: string;
  rooms: Room[];
  sockets: Socket[];
};

export const buildings: Building[] = [
  {
    id: "building-1",
    name: "Alpha Block",
    rooms: [
      { room_number: "A1", client_id: "client-101", plug_id: "plug-001", start_time: "2026-02-10T06:00:00Z", end_time: "2026-02-10T18:00:00Z", is_active: true },
      { room_number: "A2", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
      { room_number: "A3", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
  {
    id: "building-2",
    name: "Beta Block",
    rooms: [
      { room_number: "B1", client_id: "client-201", plug_id: "plug-002", start_time: "2026-02-10T07:00:00Z", end_time: "2026-02-10T19:00:00Z", is_active: true },
      { room_number: "B2", client_id: "client-202", plug_id: "plug-003", start_time: "2026-02-10T08:00:00Z", end_time: "2026-02-10T20:00:00Z", is_active: true },
      { room_number: "B3", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
  {
    id: "building-3",
    name: "Gamma Block",
    rooms: [
      { room_number: "C1", client_id: "client-301", plug_id: "plug-004", start_time: "2026-02-10T05:00:00Z", end_time: "2026-02-10T17:00:00Z", is_active: true },
      { room_number: "C2", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
      { room_number: "C3", client_id: "client-302", plug_id: "plug-005", start_time: "2026-02-10T09:00:00Z", end_time: "2026-02-10T21:00:00Z", is_active: true },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
  {
    id: "building-4",
    name: "Delta Block",
    rooms: [
      { room_number: "D1", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
      { room_number: "D2", client_id: "client-401", plug_id: "plug-006", start_time: "2026-02-10T06:30:00Z", end_time: "2026-02-10T18:30:00Z", is_active: true },
      { room_number: "D3", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
  {
    id: "building-5",
    name: "Epsilon Block",
    rooms: [
      { room_number: "E1", client_id: "client-501", plug_id: "plug-007", start_time: "2026-02-10T07:30:00Z", end_time: "2026-02-10T19:30:00Z", is_active: true },
      { room_number: "E2", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
      { room_number: "E3", client_id: "client-502", plug_id: "plug-008", start_time: "2026-02-10T10:00:00Z", end_time: "2026-02-10T22:00:00Z", is_active: true },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
  {
    id: "building-6",
    name: "Zeta Block",
    rooms: [
      { room_number: "F1", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
      { room_number: "F2", client_id: "client-601", plug_id: "plug-009", start_time: "2026-02-10T06:00:00Z", end_time: "2026-02-10T18:00:00Z", is_active: true },
      { room_number: "F3", client_id: null, plug_id: null, start_time: null, end_time: null, is_active: false },
    ],
    sockets: [
      { socket_id: "S1", is_active: false },
      { socket_id: "S2", is_active: false },
      { socket_id: "S3", is_active: false },
      { socket_id: "S4", is_active: false },
    ],
  },
];
