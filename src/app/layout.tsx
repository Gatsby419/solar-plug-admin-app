import "./globals.css";
import Link from "next/link";
import "./page.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-layout">
          <header className="navbar">
            <Link href="/" className="nav-brand">
              <span className="brand-icon">⚡</span>
              <div className="brand-text">
                <span className="brand-title">SolarPlug</span>
                <span className="brand-subtitle">Enterprise Admin</span>
              </div>
            </Link>
            <div className="nav-actions">
              <div className="system-status-badge">
                <span className="status-dot"></span>
                <span>Grid Operational</span>
              </div>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}

