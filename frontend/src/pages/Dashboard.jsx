import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const tickets = [
    { id: 101, issue: "Laptop Issue", priority: "High", status: "Open" },
    { id: 102, issue: "VPN Access", priority: "Medium", status: "Resolved" },
    { id: 103, issue: "Email Not Working", priority: "High", status: "Open" },
    { id: 104, issue: "Software Install", priority: "Low", status: "Resolved" },
  ];

  const ticketData = [
    { name: "Open", count: 320 },
    { name: "Resolved", count: 930 },
  ];

  const priorityData = [
    { name: "High", value: 40 },
    { name: "Medium", value: 35 },
    { name: "Low", value: 25 },
  ];

  const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        AI Ticket Analytics Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">Total Tickets</h2>
          <p className="text-3xl font-bold text-blue-600">1250</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">Open Tickets</h2>
          <p className="text-3xl font-bold text-red-600">320</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">Resolved</h2>
          <p className="text-3xl font-bold text-green-600">930</p>
        </div>
      </div>

      {/* Ticket Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">Recent Tickets</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Issue</th>
              <th className="p-3 border">Priority</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td className="p-3 border">{ticket.id}</td>
                <td className="p-3 border">{ticket.issue}</td>
                <td className="p-3 border">{ticket.priority}</td>
                <td className="p-3 border">{ticket.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">
            Ticket Status
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ticketData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">
            Priority Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {priorityData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;