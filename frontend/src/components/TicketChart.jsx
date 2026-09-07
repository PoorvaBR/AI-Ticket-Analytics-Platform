import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function TicketChart({ analytics }) {
  const data = [
    {
      name: "Tickets",
      Open: analytics.open,
      Resolved: analytics.resolved,
      HighPriority: analytics.high_priority,
    },
  ];

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #ddd",
      }}
    >
      <h2>Ticket Analytics Chart</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="Open" />
          <Bar dataKey="Resolved" />
          <Bar dataKey="HighPriority" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TicketChart;