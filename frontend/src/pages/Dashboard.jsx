import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAnalytics } from "../services/api";
import TicketChart from "../components/TicketChart";

function Dashboard() {
  const [analytics, setAnalytics] = useState({
    total: 0,
    open: 0,
    resolved: 0,
    high_priority: 0,
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error("Error loading analytics:", error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Ticket Analytics Dashboard</h1>

      {/* Navigation */}
      <div style={{ marginBottom: "20px" }}>
        <Link to="/">Dashboard</Link>{" | "}
        <Link to="/tickets">Tickets</Link>{" | "}
        <Link to="/classify">Classify Ticket</Link>{" | "}
        <Link to="/create">Create Ticket</Link>
      </div>

      {/* Analytics Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            minWidth: "180px",
            borderRadius: "10px",
          }}
        >
          <h3>Total Tickets</h3>
          <h2>{analytics.total}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            minWidth: "180px",
            borderRadius: "10px",
          }}
        >
          <h3>Open Tickets</h3>
          <h2>{analytics.open}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            minWidth: "180px",
            borderRadius: "10px",
          }}
        >
          <h3>Resolved Tickets</h3>
          <h2>{analytics.resolved}</h2>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            minWidth: "180px",
            borderRadius: "10px",
          }}
        >
          <h3>High Priority</h3>
          <h2>{analytics.high_priority}</h2>
        </div>
      </div>

      {/* Chart */}
      <div style={{ marginTop: "50px" }}>
        <h2>Ticket Status Distribution</h2>
        <TicketChart analytics={analytics} />
      </div>
    </div>
  );
}

export default Dashboard;