import { useEffect, useState } from "react";
import "./Dashboard.css";
import { jwtDecode } from "jwt-decode";

export default function Dashboard() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("TOKEN:", token);

    if (!token) return;

    const decoded = jwtDecode(token);
    console.log("DECODED:", decoded);

    setUsername(decoded.username || "");
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Welcome{username ? `, ${username}` : ""} 👋</h1>
        <p>You’re successfully signed in.</p>
      </header>

      <section className="dashboard-cards">
        <div className="card">
          <h3>Profile</h3>
          <p>View and manage your account details.</p>
        </div>
        <div className="card">
          <h3>Activity</h3>
          <p>Check your recent activity and logins.</p>
        </div>
        <div className="card">
          <h3>Settings</h3>
          <p>Update your preferences and security.</p>
        </div>
      </section>

      <div className="dashboard-actions">
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
}
