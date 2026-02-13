import Link from "next/link";
import { buildings } from "@/libs/data";
import "./page.css";

export default function Home() {
  return (
    <main className="container">
      <h1 className="heading"> Fortune Solar Energy</h1>

      <div className="building-grid">
        {buildings.map((building) => (
          <Link
            key={building.id}
            href={`/buildings/${building.id}`}
            className="building-card"
          >
            <h2>{building.name}</h2>
            <p>{building.rooms.length} Rooms</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
