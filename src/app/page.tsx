"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchBuildings } from "@/libs/api";
import { Building } from "@/libs/data";
import "./page.css";

export default function HomePage() {
  const [buildings, setBuildings] = useState<Building[]>([]);

  useEffect(() => {
    fetchBuildings()
      .then((data: Building[]) => setBuildings(data))
      .catch((err) => console.error("Error fetching buildings:", err));
  }, []);

  const totalRooms = buildings.reduce((acc, b) => acc + (b.rooms?.length || 0), 0);
  const activeRooms = buildings.reduce(
    (acc, b) => acc + (b.rooms?.filter((r) => r.is_active).length || 0),
    0
  );
  const activePercentage = totalRooms > 0 ? Math.round((activeRooms / totalRooms) * 100) : 0;

  return (
    <main className="container">
      <div className="hero-section">
        <div className="hero-content">
          <div className="badge-pill">
            <span>⚡ Solar Energy Grid Management</span>
          </div>
          <h1 className="heading">Smart Infrastructure Control</h1>
          <p className="sub-heading">
            Monitor real-time energy distribution, manage socket activations, and track active rooms across all residential blocks.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Blocks</span>
            <span className="stat-value">{buildings.length}</span>
            <span className="stat-sub">Fully Connected</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Power Rooms</span>
            <span className="stat-value text-emerald">{activeRooms}</span>
            <span className="stat-sub">Out of {totalRooms} total rooms</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Grid Load Capacity</span>
            <span className="stat-value text-amber">{activePercentage}%</span>
            <span className="stat-sub">Operational efficiency</span>
          </div>
        </div>
      </div>

      <div className="section-header">
        <h2>Managed Building Blocks</h2>
        <span className="block-count">{buildings.length} Blocks Registered</span>
      </div>

      <div className="building-grid">
        {buildings.map((b) => {
          const bTotalRooms = b.rooms?.length ?? 0;
          const bActiveRooms = b.rooms?.filter((r) => r.is_active).length ?? 0;
          const pct = bTotalRooms > 0 ? Math.round((bActiveRooms / bTotalRooms) * 100) : 0;
          
          return (
            <Link
              key={b.id}
              href={`/buildings/${b.id}`}
              className="building-card"
            >
              <div className="card-top">
                <div className="card-icon-wrapper">
                  🏢
                </div>
                <div className="card-status-pill ${bActiveRooms > 0 ? 'active' : 'idle'}">
                  <span className={`dot ${bActiveRooms > 0 ? 'active' : ''}`}></span>
                  {bActiveRooms > 0 ? `${bActiveRooms} Active` : 'All Idle'}
                </div>
              </div>

              <div className="card-body">
                <h2>{b.name}</h2>
                <div className="room-stats-row">
                  <span>{bTotalRooms} rooms total</span>
                  <span className="highlight-emerald">{bActiveRooms} powered</span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
              </div>

              <div className="card-footer">
                <span>Manage Rooms & Power</span>
                <span className="arrow-icon">→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}



