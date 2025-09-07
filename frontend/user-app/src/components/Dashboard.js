import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h2>Welcome to Dashboard 🎉</h2>
      <p>This is a protected route. You must be logged in to see this page.</p>
    </div>
  );
}

export default Dashboard;
